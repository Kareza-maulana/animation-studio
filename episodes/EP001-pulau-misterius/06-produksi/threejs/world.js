import * as T from './package/build/three.module.js'
let seed=54864
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const tau=Math.PI*2
export function maps(){
 const n=512, a=new Float32Array(n*n)
 for(let i=0;i<a.length;i++)a[i]=rand()
 function noise(x,y,d){
  x*=d;y*=d;const i=Math.floor(x),j=Math.floor(y);let s=x-i,t=y-j
  s=s*s*(3-2*s);t=t*t*(3-2*t)
  const at=(i,j)=>a[(i&(d-1))+n*(j&(d-1))]
  return (at(i,j)*(1-s)+at(i+1,j)*s)*(1-t)+(at(i,j+1)*(1-s)+at(i+1,j+1)*s)*t
 }
 const tables=[]
 for(let k=0;k<4;k++){
  const h=new Float32Array(n*n),pix=new Uint8ClampedArray(n*n*4)
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   let i=x+y*n,u=x/n,v=y/n,r=a[i],l=noise(u,v,8),b=noise(u,v,32),c=noise(u,v,128)
   let f=.42*l+.29*b+.18*c+.11*r,vv=v+.019*Math.sin(u*tau*2)+.021*noise(u,v,4)+.003*b
   let fibr=noise(.25*u*4,vv*16,16),rings=Math.sin(tau*(vv*36+.8*fibr))
   if(k===0){h[i]=f;pix[4*i+2]=255*f;pix[4*i+3]=r*255}
   if(k===1){h[i]=.31*fibr+.35*f+.13*r+.13*rings+.08*c;pix[4*i+2]=255*h[i];pix[4*i+3]=255*(.85-.55*h[i])}
   if(k===2){h[i]=.15*r+.47*b+.28*l+.1*c;pix[4*i+2]=255*f;pix[4*i+3]=255*b}
   if(k===3){h[i]=.48+.11*Math.sin(tau*96*u)*Math.cos(tau*96*v)+.05*Math.cos(tau*48*(u+v))+.1*(r-.5);pix[4*i+2]=h[i]*255;pix[4*i+3]=255*(.68+.22*f)}
  }
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const i=x+n*y,at=(x,y)=>h[(x&511)+n*(y&511)],gain=[310,226,900,140][k]
   pix[4*i]=128+(at(x-1,y)-at(x+1,y))*gain;pix[4*i+1]=128+(at(x,y-1)-at(x,y+1))*gain
  }
  let m=new T.DataTexture(new Uint8Array(pix.buffer),n,n);m.wrapS=m.wrapT=T.RepeatWrapping;m.magFilter=T.LinearFilter;m.minFilter=T.LinearMipMapLinearFilter;m.generateMipmaps=true;m.needsUpdate=true;tables.push(m)
 }
 return tables
}
const vec=(...v)=>new T.Vector3(...v)
export function build(scene,material,data,raw){
 let offset=0
 const meshes=data.meshes.map(([n,t,id,col])=>{
  let p=new Float32Array(raw,offset,n*3),ns=new Float32Array(raw,offset+n*12,n*3),ix=new Uint32Array(raw,offset+n*24,t*3);offset+=n*24+t*12
  return {p,ns,ix,col,id}
 })
 const batch=()=>({pos:[],norm:[],base:[],tag:[],index:[]}),land=batch(),cast=batch()
 for(const [name,id,key,m] of data.nodes){
  let {p,ns,ix,col,id:hex}=meshes[id]
  if(hex==='fff6de'||name.startsWith('Foam'))continue
  let type=/^(Teak|Deck|Board|Plank|Beam|Baluster|Railing|Frame|Timber|Pier return|Post cap|shaft)/.test(name)?1:
   /^(Wing|Terracotta|Ridge|Reef)/.test(name)?2:name.startsWith('Window')?3:
   /^(Leg|Cargo|Flap|Hood|Torso|LowerX|Sleeve|Tee|Pocket|Canvas|Cap|Pouch|Cuff|Hem)/.test(name)?4:
   /^(Face|Lower|Neck$|Hand|Calf)/.test(name)?5:/^(Leaf)/.test(name)?6:
   /^(detail|Sculpt)/.test(name)?7:/^(Iris|Catchlight|Clip|Badge|Hull|Fender)/.test(name)?8:0
  if((name.startsWith("shaft")||name.startsWith("Leaf"))&&m[12]>16&&m[12]<19&&m[13]<8)m[12]-=1.26
  let b=key<0?land:cast,n=b.pos.length/3,model=new T.Matrix4().fromArray(m),NM=new T.Matrix3().getNormalMatrix(model)
  for(let j=0;j<p.length;j+=3){
   let P=vec().fromArray(p,j),N=vec().fromArray(ns,j)
   if(key<0){P.applyMatrix4(model);N.applyNormalMatrix(NM)}
   b.pos.push(...P);b.norm.push(...N);b.base.push(...col);b.tag.push(key,type)
  }
  for(let v of ix)b.index.push(n+v)
 }
 for(const b of [land,cast]){
  let geo=new T.BufferGeometry()
  for(let [key,list] of [['position',b.pos],['normal',b.norm],['base',b.base],['tag',b.tag]])geo.setAttribute(key,new T.Float32BufferAttribute(list,key==='tag'?2:3))
  geo.setIndex(b.index)
  let mesh=new T.Mesh(geo,material);mesh.frustumCulled=false;mesh.name=b===land?'Resor dan dermaga':'Perahu dan pemeran';scene.add(mesh)
 }
 function inst(name,g,tag,items){
  let count=g.attributes.position.count
  g.setAttribute('base',new T.Float32BufferAttribute(new Float32Array(count*3).fill(1),3))
  g.setAttribute('tag',new T.Float32BufferAttribute(Array.from({length:count},()=>[-2,tag]).flat(),2))
  let ins=new T.InstancedMesh(g,material,items.length);ins.name=name
  for(let [i,[p,s,r,c]] of items.entries()){
   ins.setMatrixAt(i,new T.Matrix4().compose(vec(...p),new T.Quaternion().setFromEuler(new T.Euler(...r)),vec(...s)))
   ins.setColorAt(i,new T.Color().setHex(c,T.LinearSRGBColorSpace))
  }
  scene.add(ins)
 }
 const leaves=[],moss=[],nails=[],tiles=[],trim=[],grass=[]
 let leaf=new T.BufferGeometry()
 leaf.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-.6,-.09,-.44,0,-.25,-.5,.6,-.09,-.44,0,-.17,-1.4],3));leaf.setIndex([0,1,2,2,3,0,1,4,2,2,4,3]);leaf.computeVertexNormals()
 for(let j=-2;j<=2;j++){
  let X=17+3.27*j,Y=14+Math.abs(j)*.84
  for(let i=0;i<20;i++)tiles.push([[X-1.74+i*.183,Y-1.76,5.738],[.064,3.58,.066],[.349,0,0],rand()>.4?0xaa5034:0x9b4128])
  for(let i=0;i<2;i++){
   let x=X+(i-.5)*1.30
   for(let k=0;k<2;k++){
    trim.push([[x,Y-2.54,1.54+1.94*k],[1.22,.18,.07],[0,0,0],0x855539])
    trim.push([[x,Y-2.53,2.75+1.94*k],[1.07,.05,.038],[0,0,0],0x57352a])
   }
   for(let k=0;k<4;k++)nails.push([[X+(i-.5)*3.04,Y-2.955,3.2+k*.49],[.023,.015,.023],[0,0,0],0x342e28])
  }
  for(let k=0;k<16;k++){
   let x=X-1.68+rand()*3.36,y=Y-3.44,z=5.1,len=Math.floor(4+rand()*18)
   if(Math.abs(x-X)<1.13)len=Math.floor(len*.35)
   if(k%3===0){y=Y-3.16;z=4.08;len=5+Math.floor(rand()*12);if(Math.abs(x-X)<1)len=3}
   for(let t=0;t<len;t++){
    x+=.05*(rand()-.5);z-=.058
    moss.push([[x,y,z],[.012,.014,.091],[0,.15*Math.sin(t),0],0x47432a])
    let size=.043+.054*rand()
    leaves.push([[x,y-.015,z],[size,size,size],[rand()*.68-.6,(t%2?1:-1)*(.4+rand()),rand()-.5],[0x486137,0x6c832f,0x315734,0x879845,0x465321][Math.floor(rand()*5)]])
   }
  }
 }
 for(let i=0;i<39;i++)for(let j of [-1,1])nails.push([[-2.9+i*.405,1.75+j*.95,.798],[.024,.024,.01],[0,0,0],0x6c5846])
 for(let i=0;i<360;i++){
  let x=5+rand()*24,y=6+rand()*6
  if(Math.abs(x-12)<1.22 ||Math.hypot((x-18)/16,(y-18)/17)> .97)continue
  let z=Math.max(1.565*Math.sqrt(Math.max(0,1-((x-18)/16.5)**2-((y-18)/18)**2))-.22,1.59*Math.sqrt(Math.max(0,1-((x-17)/15)**2-((y-19)/14.5)**2))-.08)
  for(let j=0;j<9;j++)grass.push([[x,y,z],[.065,.16,.14+rand()*.43],[Math.PI+.48,rand()*1.68-.84,j*2.40],[0x58722e,0x8c9e42,0x395836][j%3]])
 }
 inst('Sirih',leaf,6,leaves);inst('Paku',new T.IcosahedronGeometry(1,0),8,nails)
 inst('Sulur',new T.BoxGeometry(),1,moss);inst('Genteng',new T.BoxGeometry(),2,tiles);inst('Kusen',new T.BoxGeometry(),1,trim);inst('Semak',leaf.clone(),6,grass)
}
