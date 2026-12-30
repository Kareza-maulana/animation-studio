"""Verifikasi pemulihan tanpa perlu menyalin video penuh ke disk uji."""
import hashlib
import importlib.util
import json
from pathlib import Path
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
PACKAGE = ROOT/'episodes/EP001-pulau-misterius/08-final/pulau-terpencil-v1'
loader = importlib.util.spec_from_file_location('susun', PACKAGE/'Susun.py')
archive = importlib.util.module_from_spec(loader)
loader.loader.exec_module(archive)


class Archive(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.folder = Path(temp.name)
        self.file = self.folder/archive.TITLE
        self.parts = self.folder/'bagian'
        self.parts.mkdir()
        chunks = [b'abc'*2000, b'xyz'*3200, b'end']
        self.content = b''.join(chunks)
        manifest = dict(size=len(self.content),
                        sha256=hashlib.sha256(self.content).hexdigest(), parts=[])
        for i, data in enumerate(chunks, 1):
            name = archive.TITLE+f'.{i:03d}'
            (self.parts/name).write_bytes(data)
            manifest['parts'].append(dict(file=name, size=len(data),
                                          sha256=hashlib.sha256(data).hexdigest()))
        (self.folder/'bagian.json').write_text(json.dumps(manifest), encoding='utf-8')

    def test_reassemble(self):
        archive.assemble(self.folder, check_only=True)
        self.assertFalse(self.file.exists())
        archive.assemble(self.folder)
        self.assertEqual(self.file.read_bytes(), self.content)
        self.file.write_bytes(b'existing revision')
        with self.assertRaises(ValueError):
            archive.assemble(self.folder)
        self.assertEqual(self.file.read_bytes(), b'existing revision')

    def test_corrupt(self):
        (self.parts/(archive.TITLE+'.003')).write_bytes(b'bad')
        with self.assertRaisesRegex(ValueError, 'Checksum'):
            archive.assemble(self.folder)
        self.assertFalse(self.file.exists())

    def test_missing_lfs(self):
        (self.parts/(archive.TITLE+'.002')).write_bytes(b'version https://git-lfs.github.com/spec/v1')
        with self.assertRaisesRegex(ValueError, 'git lfs pull'):
            archive.assemble(self.folder)
        self.assertFalse(self.file.exists())
