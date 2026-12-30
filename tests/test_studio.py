import unittest,tempfile,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'tools'))
import studio as s
class Studio(unittest.TestCase):
 def setUp(self):
  tmp=tempfile.TemporaryDirectory();self.addCleanup(tmp.cleanup)
  real=s.R;self.addCleanup(setattr,s,'R',real)
  s.R=Path(tmp.name);s.shutil.copytree(real/'templates',s.R/'templates')
  self.g=s.R/'series/v1/gaya.md';self.g.parent.mkdir(parents=True);self.g.write_text('v1')
  self.e=s.new('EP002-uji','Uji','v1')
 def test_baru(self):s.check(self.e)
 def test_nomor(self):self.assertRaises(ValueError,s.new,'EP002-lain','X','v1')
 def test_aman(self):self.assertRaises(ValueError,s.episode,'EP002-../x')
 def test_style(self):
  self.g.write_text('beda');self.assertRaisesRegex(ValueError,'Acuan',s.check,self.e)
 def test_final(self):self.assertRaisesRegex(ValueError,'disetujui',s.check,self.e,True)
 def test_ubah(self):
  s.save(self.e/'inventaris.json',s.index(self.e))
  (self.e/'02-naskah/x.md').write_text('ubah');self.assertRaisesRegex(ValueError,'Inventaris',s.check,self.e)
 def test_shot(self):
  with (self.e/'05-penyutradaraan/shot.csv').open('a') as f:f.write('S01,2,9,B01,x,x,x,x,x,x\n')
  self.assertRaisesRegex(ValueError,'Celah',s.check,self.e)
 def test_narator(self):
  src=self.e/'tes.md';dst=self.e/'vo.txt';src.write_text('```text\n[pelan] "Aku."\n```')
  s.clean(src,dst);self.assertEqual(dst.read_text().strip(),'"Aku."');self.assertRaises(FileExistsError,s.clean,src,dst)

 def buat_thumbnail(self,w=1280,h=720):
  import struct,zlib
  p=self.e/'10-thumbnail';p.mkdir()
  def chunk(kind,data):
   return struct.pack('>I',len(data))+kind+data+struct.pack('>I',zlib.crc32(kind+data)&0xffffffff)
  png=b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',w,h,8,0,0,0,0))+chunk(b'IDAT',zlib.compress((b'\0'*(w+1))*h))+chunk(b'IEND',b'')
  (p/'thumbnail-final-v1.png').write_bytes(png)
  (p/'brief-v1.md').write_text('brief')
  cfg=s.read(self.e/'episode.json')
  cfg['thumbnail']=dict(status='disetujui',versi='v1',file='10-thumbnail/thumbnail-final-v1.png',brief='10-thumbnail/brief-v1.md',lebar=w,tinggi=h,caption='')
  s.save(self.e/'episode.json',cfg)
  return cfg,p
 def test_thumbnail_opsional(self):
  self.assertIsNone(s.check_thumbnail(self.e));self.assertRaisesRegex(ValueError,'Belum ada',s.check_thumbnail,self.e,required=True)
 def test_thumbnail_disetujui(self):
  cfg,p=self.buat_thumbnail()
  self.assertEqual(s.check_thumbnail(self.e),p/'thumbnail-final-v1.png');s.check(self.e)
  # Persetujuan thumbnail bukan persetujuan video.
  self.assertRaisesRegex(ValueError,'Master belum',s.check,self.e,True)
 def test_thumbnail_aspek(self):
  self.buat_thumbnail(1280,800);self.assertRaisesRegex(ValueError,'rasio',s.check_thumbnail,self.e)
 def test_thumbnail_header_dan_status(self):
  cfg,p=self.buat_thumbnail()
  cfg['thumbnail']['status']='final';self.assertRaisesRegex(ValueError,'Status',s.check_thumbnail,self.e,cfg)
  (p/'thumbnail-final-v1.png').write_bytes(b'rusak');self.assertRaisesRegex(ValueError,'Header',s.check_thumbnail,self.e)
 def test_thumbnail_metadata(self):
  cfg,p=self.buat_thumbnail();cfg['thumbnail']['lebar']=1920
  self.assertRaisesRegex(ValueError,'metadata',s.check_thumbnail,self.e,cfg)

class Project(unittest.TestCase):
 def test_arsip(self):
  for e in (s.R/'episodes').glob('EP*/episode.json'):s.check(e.parent)
 def test_skills(self):
  docs=list((s.R/'.agents/skills').glob('*/SKILL.md'))
  names={p.parent.name for p in docs}
  expected={'produksi-film-threejs','arsip-episode','sutradara-naratif','karakter-seri',
            'ritme-cerita','bangun-plot','naskah-narator','produksi-thumbnail'}
  self.assertTrue(expected<=names,expected-names)
  self.assertTrue(names.isdisjoint({'sutradara-visual','arahan-suara','aset-animasi'}))
  for p in docs:
   _,fm,body=p.read_text(encoding='utf-8').split('---',2)
   meta=dict(t.split(': ',1) for t in fm.strip().splitlines())
   self.assertEqual(meta['name'],p.parent.name)
   self.assertTrue(s.json.loads(meta['description']).strip())
   self.assertIn('$'+p.parent.name,(p.parent/'agents/openai.yaml').read_text(encoding='utf-8'))
   self.assertIn('AGENTS.md',body)
 def test_links(self):
  for p in s.R.rglob('*.md'):
   if '.git' in p.parts:continue
   for url in s.re.findall(r'\]\(([^)]+)\)',p.read_text(encoding='utf-8')):
    if '://' not in url:self.assertTrue((p.parent/url.split('#')[0]).exists(),url)
