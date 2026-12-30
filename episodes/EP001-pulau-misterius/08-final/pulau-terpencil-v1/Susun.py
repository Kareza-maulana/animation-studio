"""Gabungkan paket Git LFS EP001 tanpa enkode ulang. Hanya Python standar."""
import argparse
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
TITLE = 'Pulau-Terpencil-1080p.mp4'


def digest(path):
    val = hashlib.sha256()
    with path.open('rb') as f:
        for block in iter(lambda: f.read(1024*1024), b''):
            val.update(block)
    return val.hexdigest()


def assemble(folder, check_only=False):
    spec = json.loads((folder/'bagian.json').read_text(encoding='utf-8'))
    dest = folder/TITLE
    if not check_only and dest.exists():
        if dest.stat().st_size == spec['size'] and digest(dest) == spec['sha256']:
            print('Film sudah tersedia dan cocok', dest)
            return
        raise ValueError('File tujuan berbeda. Simpan hasil terdahulu di lokasi lain dahulu.')
    inputs = []
    for i, entry in enumerate(spec['parts'], 1):
        name = f'{TITLE}.{i:03d}'
        if entry['file'] != name:
            raise ValueError('Urutan paket salah pada '+name)
        file = folder/'bagian'/name
        if (file.is_symlink() or not file.resolve().is_relative_to(folder.resolve())
                or not file.is_file() or file.stat().st_size != entry['size']):
            raise ValueError('Bagian belum lengkap atau ukuran berbeda. Periksa git lfs pull untuk '+name)
        inputs.append((file, entry['sha256']))
    if not inputs or sum(f.stat().st_size for f, _ in inputs) != spec['size']:
        raise ValueError('Total ukuran paket salah')
    whole = hashlib.sha256()
    out = None
    try:
        if not check_only:
            out = dest.open('xb')
        for file, expected in inputs:
            part = hashlib.sha256()
            with file.open('rb') as src:
                for block in iter(lambda: src.read(1024*1024), b''):
                    part.update(block)
                    whole.update(block)
                    if out is not None:
                        out.write(block)
            if part.hexdigest() != expected:
                raise ValueError('Checksum salah pada '+file.name)
        if whole.hexdigest() != spec['sha256']:
            raise ValueError('Checksum master berbeda')
        if out is not None:
            out.close()
    except BaseException:
        if out is not None:
            try:
                out.close()
            finally:
                dest.unlink(missing_ok=True)
        raise
    print('SHA-256 cocok', whole.hexdigest())
    if not check_only:
        print('Film siap ditonton', dest)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--cek', action='store_true', help='Periksa semua bagian tanpa menulis MP4')
    try:
        assemble(ROOT, parser.parse_args().cek)
    except (ValueError, OSError, KeyError) as e:
        raise SystemExit(str(e)) from e
