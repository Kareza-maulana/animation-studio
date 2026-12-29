"""Create a double-clickable local preview. All runtime resources are embedded."""
from pathlib import Path
import json,base64,zlib,gzip
text=lambda f:Path(f).read_text()
b64=lambda v:base64.b64encode(v).decode()
javascript={}
for src in ['package/build/three.core.js','package/build/three.module.js','world.js','shaders.js','scene.js','film.js']:
 code=text(src)
 for key in javascript:
  code=code.replace("'./"+key+"'","'"+key+"'").replace("'./"+key.split('/')[-1]+"'","'"+key+"'")
 javascript[src]='data:text/javascript;base64,'+b64(code.encode())
html=text('index.html').replace('src="Pilot_Mix.wav"','src="data:audio/wav;base64,'+b64(Path('Pilot_Mix.wav').read_bytes())+'"')
assets=[b64(gzip.compress(Path(f).read_bytes(),compresslevel=4)) for f in ['scene.json','mesh.bin','anim.bin']]
code='''<script type="importmap">'''+json.dumps({'imports':javascript})+'''</script>
<script type="module">
const unpack=async str=>{
 let gz=Uint8Array.from(atob(str),c=>c.charCodeAt(0));
 return await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}
try {
 globalThis.subtitles='''+json.dumps(text('Pilot.srt'))+''';
 globalThis.embedded=await Promise.all('''+json.dumps(assets)+'''.map(unpack));
 embedded[0]=JSON.parse(new TextDecoder().decode(embedded[0]));
 await import("film.js")
} catch(err) {
 document.querySelector('#info').textContent='Tidak bisa memuat pratinjau. Gunakan Chrome atau Edge dengan WebGL 2 aktif.';
 console.error(err)
}
</script>'''
Path('Putar.html').write_text(html.replace('<script type="module" src="film.js"></script>',code))
