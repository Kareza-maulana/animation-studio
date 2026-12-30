"""Peta frame dari JSON detik dan audit master dengan Python 3.10+ dan FFmpeg."""
import argparse
import csv
import json
import math
import subprocess
import sys
from fractions import Fraction
from pathlib import Path


def need(ok, message):
    if not ok:
        raise ValueError(message)


def timeline(path, fps):
    values = json.loads(path.read_text(encoding="utf-8-sig"), parse_float=Fraction)
    need(isinstance(values, list) and len(values) >= 2, "Butuh dua batas atau lebih")
    need(all(type(v) in (int, Fraction) for v in values), "Batas harus angka detik")
    need(fps > 0 and values[0] == 0, "FPS harus positif dan film mulai dari nol")
    frames = [math.ceil(t * fps) for t in values]
    for i, (a, b) in enumerate(zip(frames, frames[1:]), 1):
        need(a < b, f"Adegan {i} kosong atau waktunya mundur")
    return frames


def verify(args, frames):
    path = args.video
    data = json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-count_packets", "-show_streams", "-show_chapters",
        "-of", "json", str(path.resolve())]))
    def stream(kind):
        tracks = [s for s in data["streams"] if s["codec_type"] == kind
                  and not s.get("disposition", {}).get("attached_pic")]
        need(tracks, f"Stream {kind} hilang")
        return tracks[0]
    v, a = stream("video"), stream("audio")
    size = f"{v['width']}x{v['height']}"
    need(size == args.ukuran, f"Ukuran aktual {size}")
    need(Fraction(v["avg_frame_rate"]) == args.fps, "FPS berbeda")
    need(int(v["nb_read_packets"]) == frames[-1], "Jumlah paket frame MP4 berbeda")
    target = frames[-1] / args.fps
    for track in (v, a):
        start = Fraction(track.get("start_time", "0"))
        end = start + Fraction(track["duration"])
        need(abs(start) <= 1 / args.fps and abs(end-target) <= 1 / args.fps,
             f"Selisih waktu {track['codec_type']} melampaui satu frame")
    if args.bab is not None:
        need(len(data["chapters"]) == args.bab, "Jumlah bab berbeda")
    if args.decode:
        subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-xerror", "-i",
                        str(path.resolve()), "-map", "0:v:0", "-map", "0:a:0",
                        "-f", "null", "-"], check=True)
    print(size, v["codec_name"], a["codec_name"], a["sample_rate"], "Hz",
          a["channels"], "kanal,", len(data["chapters"]), "bab")


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("cuts", type=Path)
    p.add_argument("--fps", type=Fraction, required=True)
    p.add_argument("--csv", type=Path)
    p.add_argument("--video", type=Path)
    p.add_argument("--ukuran", help="Misalnya 1920x1080")
    p.add_argument("--bab", type=int)
    p.add_argument("--decode", action="store_true")
    args = p.parse_args()
    if args.video and not args.ukuran:
        p.error("Sertakan --ukuran untuk memeriksa video")
    if not args.video and (args.ukuran or args.bab is not None or args.decode):
        p.error("Sertakan --video")
    frames = timeline(args.cuts, args.fps)
    if args.video:
        verify(args, frames)
    if args.csv:
        with args.csv.open("x", encoding="utf-8", newline="") as output:
            w = csv.writer(output, lineterminator="\n")
            w.writerow(["adegan", "mulai_0", "stop_eksklusif", "awal_1", "akhir_1", "jumlah"])
            for i, (a, b) in enumerate(zip(frames, frames[1:]), 1):
                w.writerow([i, a, b, a + 1, b, b - a])
    print(len(frames)-1, "adegan,", frames[-1], "frame,", args.fps, "fps")


if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, KeyError, ZeroDivisionError, subprocess.CalledProcessError) as err:
        sys.exit(f"Gagal memeriksa film. {err}")
