"""Siapkan envelope mulut dan campuran uji dari VO serta cue WAV siap edit."""
import argparse
import csv
import json
import math
import sys
import wave
from array import array
from contextlib import ExitStack
from pathlib import Path

RATE = 48000
BLOCK = RATE // 50


def audio(stack, path, writing=False):
    stream = stack.enter_context(wave.open(str(path), 'wb' if writing else 'rb'))
    if writing:
        stream.setparams((2, 2, RATE, 0, 'NONE', 'PCM'))
    elif (stream.getsampwidth() != 2 or stream.getframerate() != RATE or
          stream.getnchannels() not in (1, 2) or stream.getcomptype() != 'NONE'):
        raise ValueError(f'{path} memerlukan PCM 16 bit, 48 kHz, mono atau stereo')
    return stream


def samples(stream, count):
    pcm = array('h')
    pcm.frombytes(stream.readframes(count))
    if sys.byteorder == 'big':
        pcm.byteswap()
    if len(pcm) != count * stream.getnchannels():
        raise ValueError('WAV terpotong')
    if stream.getnchannels() == 1:
        return [x for value in pcm for x in (value, value)]
    return pcm


def write(stream, data):
    pcm = array('h', (max(-32768, min(32767, round(x))) for x in data))
    if sys.byteorder == 'big':
        pcm.byteswap()
    stream.writeframesraw(pcm.tobytes())


def cues(stack, path, length):
    sources = {}
    events = []
    with path.open(encoding='utf-8-sig', newline='') as sheet:
        reader = csv.DictReader(sheet)
        if reader.fieldnames != 'file,aksi_s,transien_s,durasi_s,gain_db,pan'.split(','):
            raise ValueError('Kolom CSV tidak sesuai contoh')
        for row in reader:
            src = (path.parent / row['file']).resolve()
            if not src.is_relative_to(path.parent.resolve()):
                raise ValueError('Gunakan aset dalam folder cue')
            if src not in sources:
                sources[src] = audio(stack, src)
            track = sources[src]
            contact, transient, duration = [round(float(row[k])*RATE)
                for k in ('aksi_s', 'transien_s', 'durasi_s')]
            start = contact - transient
            pan = float(row['pan'])
            db = float(row['gain_db'])
            if not (0 <= transient < duration <= track.getnframes() and
                    0 <= start < start+duration <= length and -1 <= pan <= 1
                    and math.isfinite(db)):
                raise ValueError(f'Periksa rentang cue baris {reader.line_num}')
            gain = 10 ** (db / 20)
            events.append((start, start+duration, track, gain*min(1, 1-pan),
                           gain*min(1, 1+pan)))
    return sorted(events, key=lambda e: e[0], reverse=True)


def render(vo, sheet, out):
    with ExitStack() as stack:
        voice = audio(stack, vo)
        length = voice.getnframes()
        if not length:
            raise ValueError('VO kosong')
        upcoming = cues(stack, sheet, length) if sheet else []
        out.mkdir(parents=True, exist_ok=False)
        if sheet:
            stem = audio(stack, out/'efek.wav', True)
            mix = audio(stack, out/'mix-uji.wav', True)
        active = []
        levels = []
        duck = 1.0
        peak = 0
        for pos in range(0, length, BLOCK):
            n = min(BLOCK, length-pos)
            dry = samples(voice, n)
            rms = math.sqrt(sum(x*x for x in dry) / (2*n)) / 32768
            db = 20 * math.log10(max(1e-7, rms))
            levels.append(round(9 * min(1, max(0, (db+48)/30))))
            if not sheet:
                continue
            while upcoming and upcoming[-1][0] < pos+n:
                active.append(upcoming.pop())
            active = [e for e in active if e[1] > pos]
            fx = [0.] * (2*n)
            for start, stop, track, left, right in active:
                lo, hi = max(start,pos), min(stop,pos+n)
                track.setpos(lo-start)
                buf = samples(track, hi-lo)
                for i in range(hi-lo):
                    edge = min(1, (lo+i-start)/96, (stop-lo-i-1)/240)
                    j = 2*(lo-pos+i)
                    fx[j] += buf[2*i]*left*edge
                    fx[j+1] += buf[2*i+1]*right*edge
            target = 1 - .42*min(1, max(0, (db+44)/21))
            next_duck = duck + (target-duck)*(.56 if target < duck else .085)
            for i in range(n):
                factor = duck + (next_duck-duck)*(i+1)/n
                fx[2*i] *= factor
                fx[2*i+1] *= factor
            duck = next_duck
            summed = [a+b for a,b in zip(dry,fx)]
            peak = max(peak, max(map(abs, fx)), max(map(abs, summed)))
            write(stem, fx)
            write(mix, summed)
        (out/'volume.json').write_text(json.dumps(levels)+'\n', encoding='utf-8')
        if peak >= 32767.5:
            raise ValueError('Ada clipping. Turunkan gain dan buat versi baru sebelum memakai mix.')
        print(len(levels), 'nilai envelope pada 50 Hz')
        if sheet:
            print('Puncak sampel stem atau campuran', round(peak/32768, 4))


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('vo', type=Path)
    p.add_argument('output', type=Path)
    p.add_argument('--cue', type=Path)
    args = p.parse_args()
    try:
        render(args.vo, args.cue, args.output)
    except (OSError, ValueError, wave.Error, OverflowError, KeyError, TypeError) as exc:
        sys.exit(f'Gagal membuat audio. {exc}')
