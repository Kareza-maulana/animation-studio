"""Perangkat arsip studio. Python 3.10+, tanpa pustaka eksternal."""
from pathlib import Path
import sys,json,hashlib,csv,re,argparse,wave,subprocess,shutil
R=Path(__file__).resolve().parents[1]
FOLDERS='01-cerita 02-naskah 03-aset 04-audio 05-penyutradaraan 06-produksi 07-pilot 08-final 09-review'.split()
TM={'beat.csv':0,'petunjuk.csv':0,'ritme.csv':0,'arah.md':0,'aset.csv':2,'shot.csv':4,'final.md':7,'review.md':8}
def require(test,msg):
 if not test:raise ValueError(msg)
def save(path,obj):path.write_text(json.dumps(obj,indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
def read(path):return json.loads(path.read_text(encoding='utf-8'))
def pathin(root,s):
 p=(root/s).resolve()
 require(not Path(s).is_absolute() and p.is_relative_to(root.resolve()),'Jalur keluar proyek '+str(s))
 return p
def sha(p):
 h=hashlib.sha256()
 with p.open('rb') as f:
  for k in iter(lambda:f.read(1048576),b''):h.update(k)
 return h.hexdigest()
def inventory_sha(p):
 # ZIP dan checkout tanpa LFS mungkin hanya memuat penunjuk. Inventaris
 # merekam OID media yang diharapkan. Pemeriksaan final membutuhkan MP4.
 if (p.suffix in ('.mp4','.flac','.wav','.m4a') or '.mp4.' in p.name) and p.stat().st_size<256:
  pointer=re.fullmatch(rb'version https://git-lfs.github.com/spec/v1\noid sha256:([0-9a-f]{64})\nsize [1-9][0-9]*\n',p.read_bytes())
  if pointer:
   return pointer[1].decode('ascii')
 return sha(p)
def index(folder):
 def ignore(p):
  return p.name in {'__pycache__','cache','out','frames','node_modules'} or (p.parent.name=='film' and p.name.startswith('render-'))
 def entries(d):
  for p in sorted(d.iterdir()):
   if p.is_dir():
    if not p.is_symlink() and not ignore(p):yield from entries(p)
   elif p.is_file() and p.name not in {'inventaris.json','.gitkeep','mix-verifikasi.wav','.DS_Store'} and p.suffix not in {'.so','.pyc','.ppm','.blend1'}:
    yield p
 files={}
 cfg=read(folder/'episode.json').get('final',{}) if (folder/'episode.json').is_file() else {}
 assembled=pathin(folder,cfg['video']) if cfg.get('video') and cfg.get('paket') else None
 # Simpan hash media asli agar inventaris konsisten sebelum dan sesudah git lfs pull.
 pointers=0
 for p in sorted(entries(folder)):
  if p==assembled:
   require(sha(p)==read(pathin(folder,cfg['paket']))['sha256'],'MP4 hasil pemulihan berbeda')
   continue
  h=inventory_sha(p)
  if p.stat().st_size<256 and h!=sha(p):pointers+=1
  files[p.relative_to(folder).as_posix()]=h
 if pointers:print(pointers,'penunjuk Git LFS, hanya OID diperiksa. Jalankan git lfs pull untuk media asli.')
 return files
def style(v):
 require(re.fullmatch(r'v[1-9]\d*',v),'Versi harus v1, v2, dst.')
 s=pathin(R/'series',v)
 require((s/'gaya.md').is_file(),'Versi gaya tidak ada')
 return s
def episode(slug):
 require(re.fullmatch('EP[0-9]{3,}-[a-z0-9]+(-[a-z0-9]+)*',slug),'Contoh ID yang valid EP002-judul-kerja')
 return pathin(R/'episodes',slug)
def new(slug,title,v):
 s=style(v);e=episode(slug)
 require(title.strip(),'Judul kosong')
 require(not list(e.parent.glob(slug.split('-')[0]+'-*')),'Nomor episode sudah dipakai')
 e.mkdir(parents=True)
 for n in FOLDERS:
  (e/n).mkdir()
  (e/n/'.gitkeep').touch()
 for t,i in TM.items():shutil.copyfile(R/'templates'/t,e/FOLDERS[i]/t)
 save(e/'episode.json',dict(id=slug,judul=title,gaya=v,status='pengembangan',fps=30,pilot={},final={}))
 save(e/'acuan.json',index(s))
 return e
def rows(p):
 with p.open(encoding='utf-8-sig',newline='') as f:
  reader=csv.DictReader(f)
  with (R/'templates'/p.name).open(encoding='utf-8') as t:require(reader.fieldnames==next(csv.reader(t)),f'Kolom salah {p.name}')
  result=list(reader)
  for i,row in enumerate(result,2):require(None not in row and None not in row.values(),f'CSV rusak {p.name} baris {i}')
  return result
def present(root,s):
 p=pathin(root,s)
 require(p.is_file() and p.stat().st_size>0,'Berkas hilang '+str(s))
 return p
def thumbnail_dimensions(p):
 # Baca header PNG/JPEG tanpa dependensi eksternal; ini bukan tes decode penuh.
 b=p.read_bytes()
 if b.startswith(b'\x89PNG\r\n\x1a\n') and len(b)>=24 and b[12:16]==b'IHDR':
  return 'png',int.from_bytes(b[16:20],'big'),int.from_bytes(b[20:24],'big')
 if b.startswith(b'\xff\xd8'):
  i=2
  sof={0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf}
  while i<len(b) and b[i]==0xff:
   while i<len(b) and b[i]==0xff:i+=1
   if i>=len(b):break
   marker=b[i];i+=1
   if marker in {0xda,0xd9}:break
   if marker in {0x01,*range(0xd0,0xd8)}:continue
   if i+2>len(b):break
   n=int.from_bytes(b[i:i+2],'big')
   if n<2 or i+n>len(b):break
   if marker in sof and n>=7:
    return 'jpg',int.from_bytes(b[i+5:i+7],'big'),int.from_bytes(b[i+3:i+5],'big')
   i+=n
 raise ValueError('Header thumbnail PNG/JPG tidak valid '+str(p))
def check_thumbnail(e,cfg=None,required=False):
 if cfg is None:cfg=read(e/'episode.json')
 t=cfg.get('thumbnail')
 if t is None:
  require(not required,'Belum ada metadata thumbnail')
  return None
 require(isinstance(t,dict),'Metadata thumbnail bukan objek')
 require(t.get('status') in ('kandidat','disetujui'),'Status thumbnail salah')
 require(re.fullmatch(r'v[1-9]\d*',str(t.get('versi',''))),'Versi thumbnail salah')
 require(isinstance(t.get('caption'),str),'Caption thumbnail harus teks (boleh kosong)')
 p=present(e,t['file']);brief=present(e,t['brief'])
 folder=(e/'10-thumbnail').resolve()
 require(p.is_relative_to(folder) and brief.is_relative_to(folder),'Thumbnail dan brief harus di 10-thumbnail')
 require(brief.suffix.lower()=='.md','Brief thumbnail harus Markdown')
 require(p.stat().st_size<=2_000_000,'Ukuran thumbnail melampaui target 2 MB studio')
 fmt,w,h=thumbnail_dimensions(p)
 require(p.suffix.lower() in ({'.jpg','.jpeg'} if fmt=='jpg' else {'.png'}),'Ekstensi thumbnail berbeda dari header')
 require(w>=1280 and h>=720 and w*9==h*16,'Thumbnail harus rasio 16:9, minimal 1280x720')
 require((w,h)==(t.get('lebar'),t.get('tinggi')),'Dimensi thumbnail berbeda dari metadata')
 return p
def check(e,final=False,skip_index=False):
 from pulihkan import restore
 restore(e)
 cfg=read(e/'episode.json')
 require(cfg['id']==e.name and cfg['fps']>0,'Metadata salah')
 check_thumbnail(e,cfg)
 for n in FOLDERS:require((e/n).is_dir(),'Folder hilang '+n)
 require(read(e/'acuan.json')==index(style(cfg['gaya'])),'Acuan seri berubah. Periksa versi dan gambar sebelum melanjutkan.')
 beats=rows(e/FOLDERS[0]/'beat.csv')
 ids={b['id'] for b in beats}
 require(len(ids)==len(beats) and '' not in ids,'ID beat kosong atau ganda')
 for row in rows(e/FOLDERS[0]/'ritme.csv'):
  require(row['beat'] in ids and int(row['tensi_1_5']) in range(1,6),'Beat atau intensitas ritme salah')
 for row in rows(e/FOLDERS[0]/'petunjuk.csv'):
  require(all(row[k] in ids for k in ['tanam','bayar']),'Petunjuk tidak terhubung ke beat')
 aset=rows(e/FOLDERS[2]/'aset.csv')
 keys={a['id'] for a in aset}
 require(len(keys)==len(aset) and '' not in keys,'ID aset kosong atau ganda')
 for row in aset:
  if row['sumber']:present(R,row['sumber'])
  else:require(row['status']=='rencana','Sumber aset kosong '+row['id'])
 shots=rows(e/FOLDERS[4]/'shot.csv')
 end=0;seen=set()
 for row in shots:
  tag=row['id'];a,b=int(row['awal']),int(row['akhir'])
  require(tag and tag not in seen and a==end+1 and b>=a,'Celah, tumpang tindih, atau duplikat shot '+tag)
  require(row['beat'] in ids,'Beat tidak dikenal '+tag)
  require(set(row['aset'].split('|'))<=keys,'ID aset tidak dikenal '+tag)
  seen.add(tag);end=b
 pilot=cfg['pilot']
 if pilot:
  for k in ('vo','mix','subtitle','naskah'):present(e,pilot[k])
  for k in pilot['video']:present(e,k)
  with wave.open(str(e/pilot['mix'])) as w:duration=w.getnframes()/w.getframerate()
  require(abs(duration-pilot['detik'])<=1/cfg['fps'],'Durasi mix berbeda')
  if cfg.get('lingkup_shot','pilot')=='pilot':require(end==round(cfg['fps']*duration),'Frame pilot tidak cocok')
 f=cfg['final']
 if f.get('proyek') and f.get('adegan'):
  for k in ['proyek','pemutar','vo','mix','efek','storyboard','adegan','sinopsis','review']:present(e,f[k])
  if 'paket' in f:
   path=present(e,f['paket'])
   spec=read(path)
   require(sum(part['size'] for part in spec['parts'])==spec['size']>0,'Ukuran paket tidak cocok')
   for i,part in enumerate(spec['parts'],1):
    require(part['file']==Path(f['video']).name+'.%03d'%i,'Urutan bagian video salah')
    data=present(path.parent,'bagian/'+part['file'])
    if data.stat().st_size<256:
     require(data.read_bytes()==('version https://git-lfs.github.com/spec/v1\noid sha256:'+part['sha256']+'\nsize '+str(part['size'])+'\n').encode(),'Penunjuk LFS tidak sesuai')
    else:require(data.stat().st_size==part['size'] and sha(data)==part['sha256'],'Isi bagian video berbeda')
   if not pathin(e,f['video']).exists():print('Untuk membuat MP4 lengkap, jalankan Susun.py setelah git lfs pull.')
  elif 'video' in f:present(e,f['video'])
  cursor=0
  for i,row in enumerate(rows(e/f['adegan']),1):
   stop=int(row['stop_eksklusif'])
   require(int(row['adegan'])==i and int(row['mulai_0'])==cursor<stop and int(row['jumlah'])==stop-cursor and int(row['awal_1'])==cursor+1 and int(row['akhir_1'])==stop,'Rentang adegan salah '+str(i))
   cursor=stop
  require(cursor==f['frame'] and abs(cursor/f['fps']-f['detik'])<1/f['fps'],'Durasi film berbeda')
  print('Film lengkap',cursor,'frame pada',f['fps'],'fps. Data shot di bawah memakai lingkup',cfg.get('lingkup_shot','pilot'))
 if final or cfg['final'].get('disetujui') or cfg['status']=='final':
  f=cfg['final']
  require(f.get('disetujui') is True,'Master belum disetujui')
  files={k:present(e,f[k]) for k in ['video','naskah','vo','mix','subtitle','review']}
  require(files['video'].is_relative_to((e/'08-final').resolve()),'Master harus di 08-final')
  for key in ['video','mix','vo','subtitle']:
   prior=pilot.get(key,[])
   for existing in ([prior] if isinstance(prior,str) else prior):
    require(sha(files[key])!=sha(e/existing),'Berkas pilot masih dipakai sebagai final '+key)
  require(shutil.which('ffprobe'),'Pasang FFprobe untuk memeriksa master')
  def probe(p):
   return json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries','stream=codec_type:format=duration','-of','json',str(p)]))
  info=probe(files['video'])
  require({'audio','video'}<={s['codec_type'] for s in info['streams']},'Master harus berisi gambar dan audio')
  require(abs(float(info['format']['duration'])-float(probe(files['mix'])['format']['duration']))<.1,'Durasi video dan mix tidak sama')
 if not skip_index and (e/'inventaris.json').exists():
  old=read(e/'inventaris.json');now=index(e)
  diff=[p for p in sorted(set(old)|set(now)) if old.get(p)!=now.get(p)]
  require(not diff,'Inventaris berubah '+', '.join(diff[:10]))
 print('OK',e.name,cfg['status'],len(shots),'shot,',end,'frame.','Master disetujui.' if cfg['final'].get('disetujui') else 'Belum ada master episode yang disetujui.')
def clean(src,dest):
 s=src.read_text(encoding='utf-8')
 blocks=re.findall(r'```text\s*\n(.*?)```',s,re.S)
 require(len(blocks)==1,'Diperlukan satu blok text')
 out=re.sub(r'\[[^\]\n]+\][ \t]*','',blocks[0]).strip()
 out=re.sub(r'\n{3,}','\n\n',out)
 with dest.open('x',encoding='utf-8') as f:f.write(out+'\n')
 print(len(out.split()),'kata')
def main():
 p=argparse.ArgumentParser(description=__doc__);sub=p.add_subparsers(dest='action',required=True)
 for cmd in ('baru','cek','inventaris','teks','cek-thumbnail'):
  q=sub.add_parser(cmd)
  if cmd=='teks':q.add_argument('src',type=Path);q.add_argument('dest',type=Path);continue
  q.add_argument('id')
  if cmd=='baru':q.add_argument('judul');q.add_argument('--gaya',default='v1')
  if cmd=='cek':q.add_argument('--final',action='store_true')
 a=p.parse_args()
 if a.action=='teks':return clean(a.src,a.dest)
 if a.action=='baru':return check(new(a.id,a.judul,a.gaya))
 e=episode(a.id)
 if a.action=='cek-thumbnail':
  path=check_thumbnail(e,required=True);fmt,w,h=thumbnail_dimensions(path)
  print('OK thumbnail',path.name,fmt,w,'x',h,path.stat().st_size,'byte');return
 if a.action=='cek':return check(e,a.final)
 check(e,skip_index=True)
 files=index(e);save(e/'inventaris.json',files);print('SHA-256',len(files),'berkas')
if __name__=='__main__':
 try:main()
 except (ValueError,OSError,KeyError,subprocess.CalledProcessError,wave.Error) as ex:sys.exit('GAGAL — '+str(ex))
