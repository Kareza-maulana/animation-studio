"""Pulihkan data episode asli dari arsip GitHub tanpa menimpa revisi lokal."""
from pathlib import Path
import gzip,hashlib,json,io
def restore(folder):
 manifest=folder/'media.json'
 if not manifest.exists():return
 spec=json.loads(manifest.read_text(encoding='utf-8'))
 for key,entry in spec.items():
  target=folder/key
  if target.parent.resolve() not in [(folder/'07-pilot').resolve(),(folder/'06-produksi/threejs').resolve()] or target.name not in ('anim.bin','blender.mp4','threejs.mp4') or not target.resolve().is_relative_to(folder.resolve()):
   raise ValueError('Tujuan media tidak valid '+key)
  if target.exists():continue
  parts=[]
  for name in entry['parts']:
   src=folder/name
   if src.parent.resolve()!=target.parent.resolve() or src.is_symlink() or not src.name.startswith(target.name+'.'):
    raise ValueError('Bagian media di luar jalur '+name)
   parts.append(src.read_bytes())
  data=b''.join(parts)
  if key.endswith('.bin'):
   with gzip.GzipFile(fileobj=io.BytesIO(data)) as f:data=f.read(40*1024*1024)
  if hashlib.sha256(data).hexdigest()!=entry['sha256']:
   raise ValueError('Isi media berbeda '+key)
  with target.open('xb') as fp:fp.write(data)
  print('Dipulihkan dan diverifikasi',key)
if __name__=='__main__':
 restore(Path(__file__).resolve().parents[1]/'episodes/EP001-pulau-misterius')
