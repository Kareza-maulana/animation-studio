"""Offscreen OpenGL driver for the render list exported by Three.js."""
import moderngl as gl, numpy as np,json,os,sys,time
from pathlib import Path
folder=Path('cache')
def read(f):return (folder/f).read_bytes()
w=int(os.getenv('WIDTH','1280'));h=w*9//16
ctx=gl.create_standalone_context(backend='egl')
print(ctx.info['GL_RENDERER'],flush=True)
anim=np.fromfile('anim.bin','f').reshape(660,-1)
timeline=json.loads(read('timeline.json'));meshes=json.loads(read('mesh.json'))
tex={}
for key in ('tex','water','wood','cloth'):
 t=ctx.texture((512,512),4,read(key));t.build_mipmaps();t.filter=(gl.LINEAR_MIPMAP_LINEAR,gl.LINEAR);tex[key]=t
tex['poses']=ctx.texture((4,(anim.shape[1]-20)//16),4,dtype='f4')
tex['poses'].filter=(gl.NEAREST,gl.NEAREST)
def depth(sz):
 t=ctx.depth_texture(sz);t.compare_func='';t.filter=(gl.NEAREST,gl.NEAREST);t.repeat_x=t.repeat_y=False;return t
def color(sz):
 t=ctx.texture(sz,4);t.repeat_x=t.repeat_y=False;return t
tex['shad']=depth((2048,2048));tex['depth']=depth((w,h));tex['pic']=color((w,h));tex['refl']=color((w//2,h//2))
shadow=ctx.framebuffer([],tex['shad']);mirror=ctx.framebuffer([tex['refl']],ctx.depth_renderbuffer(tex['refl'].size))
main=ctx.framebuffer([tex['pic']],tex['depth']);final=ctx.framebuffer([color((w,h))])
def program(name,inst):
 common='#version 330\n#define texture2D texture\n'
 v=common+'#define varying out\n#define attribute in\nin vec3 position,normal;in vec2 uv;uniform mat4 projectionMatrix,viewMatrix;\n'
 if inst:v+='#define USE_INSTANCING\nin mat4 instanceMatrix;in vec3 instanceColor;\n'
 f=common+'#define varying in\nout vec4 result;\n#define gl_FragColor result\nuniform vec3 cameraPosition;\n'
 return ctx.program(vertex_shader=v+read(name+'.vert').decode(),fragment_shader=f+read(name+'.frag').decode())
draw={}
for name in ['surface','zmat','bg','post']:
 draw[name]=[]
 for inst in ([False] if name in ['bg','post'] else [False,True]):
  prog=program(name,inst);items=[]
  for i,obj in enumerate(meshes):
   if (i==len(meshes)-1)!=(name in ['bg','post']) or (obj['count']>1)!=inst:continue
   attrs=[(ctx.buffer(read(str(i)+key)),str(size)+'f'+(' /i' if key.startswith('instance') else ''),key) for key,size in obj['attrs'].items() if key in prog]
   vao=ctx.vertex_array(prog,attrs,ctx.buffer(read(str(i)+'index')))
   items.append((vao,obj['count']))
  draw[name].append((prog,items))
def issue(name,cam):
 proj,view,world=f[cam]
 env=dict(f['env'],projectionMatrix=proj,viewMatrix=view,cam=world,cameraPosition=world[12:15])
 for prog,items in draw[name]:
  for key,value in env.items():
   if key in prog:prog[key].value=value
  for i,(key,t) in enumerate(tex.items()):
   if key in prog:t.use(i);prog[key].value=i
  for vao,count in items:vao.render(instances=count)
os.makedirs('out',exist_ok=True)
ctx.depth_func='<='
for arg in sys.argv[1:]:
 for k in (range(int(arg.split('-')[0]),int(arg.split('-')[1])+1) if '-' in arg else [int(arg)]):
  t0=time.time();f=timeline[k-1];tex['poses'].write(anim[k-1,20:].tobytes())
  ctx.enable(gl.DEPTH_TEST)
  shadow.use();shadow.clear();issue('zmat','lightCam')
  mirror.use();mirror.clear()
  if f['mirror']:issue('surface','mirrorCam')
  main.use();main.clear();issue('zmat','main');issue('surface','main');issue('bg','main')
  ctx.disable(gl.DEPTH_TEST)
  final.use();issue('post','main')
  raw=np.frombuffer(final.read(),np.uint8).reshape(h,w,3)[::-1]
  with open('out/%04d.ppm'%k,'wb') as of:
   of.write(('P6\n%d %d\n255\n'%(w,h)).encode());of.write(raw.copy().tobytes())
  print(k,round(time.time()-t0,3),flush=True)
