def render(frames,w=864):
 import ctypes as ct
 lib=ct.CDLL(os.path.abspath('paint.so'));h=w*9//16
 lib.paint.restype=None
 cache={};buf=np.zeros((h,w,3),np.uint8)
 ptr=lambda a:ct.c_void_p(a.ctypes.data)
 for k in frames:
  t=time.time();s.frame_set(k);cam=s.camera;M=cam.matrix_world;cp=np.array([M.translation,M.col[0].xyz,M.col[1].xyz,-M.col[2].xyz],np.float32)
  if k==frames[0]:
   Vs=[];Ts=[];off=0
   for o in obs:
    if o.hide_render:continue
    m=o.data
    if m not in cache:
     m.calc_loop_triangles();p=np.empty((len(m.vertices),3),np.float32);m.vertices.foreach_get('co',p.ravel());nn=p.copy();m.vertices.foreach_get('normal',nn.ravel())
     T=np.empty((len(m.loop_triangles),3),np.int32);m.loop_triangles.foreach_get('vertices',T.ravel())
     rgb=np.array(m.materials[0].diffuse_color[:3])**(1/2.2)
     tt=np.empty((len(T),6),np.float32);tt[:,3:]=rgb
     # split flat faces
     if m.polygons[0].use_smooth or m.name.startswith('Sculpt'):
      pass
     else:
      N=np.empty_like(T,dtype=np.float32);m.loop_triangles.foreach_get('normal',N.ravel())
      flag=np.empty(len(T),np.bool_);m.loop_triangles.foreach_get('use_smooth',flag)
      nn=nn[T.ravel()];p=p[T.ravel()];nn[~flag.repeat(3)]=N[~flag].repeat(3,axis=0);T=np.arange(len(p),dtype=np.int32).reshape(-1,3)
     cache[m]=(p,nn,T,tt)
    p,nn,T,tt=cache[m];A=np.array(o.matrix_world,np.float32);Q=A[:3,:3]
 
    vs=np.empty((len(p),6),np.float32)
    vs[:,:3]=p;vs[:,3:]=nn
    t2=tt.copy();t2[:,:3].view('i')[:]=T+off;off+=len(vs);Vs.append(vs);Ts.append(t2)
   v=np.concatenate(Vs);tr=np.concatenate(Ts)
   sizes=np.array([len(q) for q in Vs],np.int32);master=v.copy()
  mats=np.array([o.matrix_world for o in obs],np.float32)[:,:3,:].copy()
  lib.animate(len(obs),ptr(mats),ptr(sizes),ptr(master),ptr(v))
  lib.paint(w,h,len(v),ptr(v),len(tr),ptr(tr),ptr(cp),ct.c_float(w*cam.data.lens/36),ct.c_float(k/30),ct.c_float(cam.data.dof.focus_distance),ct.c_float(cam.get('grade',0)),ct.c_float(cam.get('blur',2)),ptr(buf))
  with open('frames/%04d.ppm'%k,'wb') as fp:fp.write(('P6\n%d %d\n255\n'%(w,h)).encode());fp.write(buf.tobytes())
  if True:print('FRAME',k,len(v),len(tr),round(time.time()-t,3),flush=True)
