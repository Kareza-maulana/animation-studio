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

class Project(unittest.TestCase):
 def test_arsip(self):
  for e in (s.R/'episodes').glob('EP*/episode.json'):s.check(e.parent)
 def test_skills(self):
  docs=list((s.R/'.agents/skills').glob('*/SKILL.md'))
  self.assertGreaterEqual(len(docs),9)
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
