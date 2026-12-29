import bpy as b,numpy as np,os,json
s=b.context.scene
s.frame_set(1)
obs=[o for o in s.objects if o.type=='MESH' and o.name!='Ocean' and not o.hide_render]
cache={}; meshes=[]; nodes=[]; moving=[]
def moves(o):
 return bool(o.animation_data) or (o.parent and moves(o.parent))
with open('mesh.bin','wb') as out:
 for o in obs:
  m=o.data
  if m not in cache:
   m.calc_loop_triangles();p=np.empty((len(m.vertices),3),np.float32);m.vertices.foreach_get('co',p.ravel());nn=p.copy();m.vertices.foreach_get('normal',nn.ravel())
   T=np.empty((len(m.loop_triangles),3),np.int32);m.loop_triangles.foreach_get('vertices',T.ravel())
   rgb=np.array(m.materials[0].diffuse_color[:3])**(1/2.2)
   if not (m.polygons[0].use_smooth or m.name.startswith('Sculpt')):
    N=np.empty_like(T,dtype=np.float32);m.loop_triangles.foreach_get('normal',N.ravel())
    flag=np.empty(len(T),np.bool_);m.loop_triangles.foreach_get('use_smooth',flag)
    nn=nn[T.ravel()];p=p[T.ravel()];nn[~flag.repeat(3)]=N[~flag].repeat(3,axis=0);T=np.arange(len(p),dtype=np.int32).reshape(-1,3)
   cache[m]=len(meshes);meshes.append([len(p),len(T),m.materials[0].name,rgb.tolist()])
   for a in [p,nn,T]: a.tofile(out)
  mov=-1
  if moves(o):mov=len(moving);moving.append(o)
  nodes.append([o.name,cache[m],mov,list(np.array(o.matrix_world).T.flatten())])
print('STATS',len(meshes),len(moving),flush=True)
json.dump(dict(meshes=meshes,nodes=nodes,moving=len(moving)),open('scene.json','w'))
with open('anim.bin','wb') as out:
 for k in range(1,661):
  s.frame_set(k);cam=s.camera
  np.array(cam.matrix_world,dtype='f').T.tofile(out)
  np.array([cam.data.lens,cam.data.dof.focus_distance,cam.get('grade',0),cam.get('blur',2)],'f').tofile(out)
  np.array([o.matrix_world for o in moving],dtype='f').transpose(0,2,1).tofile(out)
  if k%60==0: print(k,flush=True)
