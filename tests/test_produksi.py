"""Uji dengan VO dan foley sintetis yang tidak masuk arsip episode."""
import importlib.util
import json
import struct
import tempfile
import unittest
import wave
from fractions import Fraction
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parents[1]/'.agents/skills/produksi-film-threejs/scripts'


def load(name):
    spec = importlib.util.spec_from_file_location(name, SCRIPTS/(name+'.py'))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


clock = load('periksa')
sound = load('tata_suara')


def wav(path, length, hit):
    x = bytearray(length*2)
    struct.pack_into('<h', x, hit*2, 16000)
    with wave.open(str(path), 'wb') as fp:
        fp.setparams((1, 2, 48000, length, 'NONE', 'PCM'))
        fp.writeframes(x)


class Production(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.d = Path(tmp.name)

    def test_cut(self):
        p = self.d/'cuts.json'
        p.write_text('[0, 473.52, 508.26, 805.81]')
        self.assertEqual(clock.timeline(p, Fraction(24)), [0,11365,12199,19340])
        p.write_text('[0, 0.1, 0.101]')
        with self.assertRaises(ValueError):
            clock.timeline(p, Fraction(24))

    def test_audio(self):
        wav(self.d/'clear.wav', 9601, 4000)
        wav(self.d/'step.wav', 4800, 2400)
        cue = self.d/'cue.csv'
        header = 'file,aksi_s,transien_s,durasi_s,gain_db,pan\n'
        cue.write_text(header+'step.wav,0.075,0.05,0.1,0,-1\n')
        out = self.d/'out'
        sound.render(self.d/'clear.wav', cue, out)
        with wave.open(str(out/'efek.wav')) as fp:
            self.assertEqual(fp.getnframes(), 9601)
            fp.setpos(3599)
            samples = struct.unpack('<6h', fp.readframes(3))
            self.assertEqual(samples, (0,0,16000,0,0,0))
        with wave.open(str(out/'mix-uji.wav')) as fp:
            fp.setpos(4000)
            self.assertEqual(struct.unpack('<2h',fp.readframes(1)),(16000,16000))
        vol = json.loads((out/'volume.json').read_text())
        self.assertEqual(len(vol), 11)
        self.assertEqual(vol[0], 0)
        self.assertGreater(vol[4], 0)
        with self.assertRaises(FileExistsError):
            sound.render(self.d/'clear.wav', None, out)
        cue.write_text(header+'step.wav,0.001,0.05,0.1,0,0\n')
        with self.assertRaises(ValueError):
            sound.render(self.d/'clear.wav', cue, self.d/'invalid')
