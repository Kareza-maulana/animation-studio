import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
export {T}
export const {sin,cos,PI,abs,min,max,pow}=Math, V=(...a)=>new T.Vector3(...a)
export const mix=(a,b,u)=>a+(b-a)*u, sat=t=>max(0,min(1,t)),S=(a,b,t)=>{let u=sat((t-a)/(b-a));return u*u*(3-2*u)}
let seed=91
export function rand(a=0,b=1){seed=seed*16807%2147483647;return mix(a,b,seed/2147483647)}
export const reset=()=>seed=17
export function add(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
export const group=(p,...v)=>add(p,new T.Group(),...v)
export function bone(p,name,...v){let b=add(p,new T.Bone(),...v);b.name=name;return b}
export function art(w,h,draw){
 let c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h)
 let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
}
const noise=art(512,512,(g,w,h)=>{
 g.fillStyle='#808080';g.fillRect(0,0,w,h)
 for(let size of [4,9,17,35,71,139,256,512]){
 let c=document.createElement('canvas');c.width=c.height=size;let b=c.getContext('2d')
 let img=b.createImageData(size,size)
 for(let i=0;i<img.data.length;i+=4){img.data[i]=rand(0,255);img.data[i+1]=rand(0,255);img.data[i+2]=rand(0,255);img.data[i+3]=255}
 b.putImageData(img,0,0);g.globalAlpha=size===512?.31:.35;g.drawImage(c,0,0,w,h)
 }
})
noise.colorSpace=T.NoColorSpace;noise.wrapS=noise.wrapT=T.RepeatWrapping
const mats=new Map(),geos=new Map()
export const flat=c=>new T.MeshBasicMaterial({color:c})
export function mat(c,k='plain'){
 if(c.isMaterial)return c
 let key=c+'-'+k;if(mats.has(key))return mats.get(key)
 let m=new T.MeshPhongMaterial({color:c,specular:k==='metal'?0x868788:k==='hair'?0x21202a:k==='skin'?0x191512:0x0d0d0d,shininess:k==='metal'?48:k==='hair'?14:8})
 m.userData.type=k
 m.onBeforeCompile=s=>{
 s.uniforms.nmap={value:noise}
 s.vertexShader='varying vec3 pos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n pos=position;')
 s.fragmentShader='uniform sampler2D nmap; varying vec3 pos;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 coord=pos.xy+pos.z*vec2(0.471,0.84);
 vec3 n=texture2D(nmap,coord*0.37).rgb-0.5;
 float grit=texture2D(nmap,coord*2.3).x-0.5;
 ${({
 plaster:'diffuseColor.rgb*=max(.14,1.+n.x*1.55+grit*.72-min(.72,max(.0,n.y-.045)*4.3)-.47*exp(-abs(pos.y)*2.));diffuseColor.rgb+=vec3(.03,.021,.01)*smoothstep(.06,.17,n.y);',
 wood:'float line=texture2D(nmap,coord*vec2(.27,4.1)+n.xx*.1).x;diffuseColor.rgb*=max(.2,.43+line*1.1+grit*.56+n.z*1.1);',
 cloth:'diffuseColor.rgb*=.97+grit*.72+n.x*.29+.035*sin(1460.*coord.x)*sin(1175.*coord.y);',
 dirt:'diffuseColor.rgb*=.87+grit*.78+n.y;diffuseColor.rgb+=vec3(.16,.092,.05)*smoothstep(.08,.26,n.x+grit*.42);',
 skin:'diffuseColor.rgb*=1.+grit*.13;',
 hair:'diffuseColor.rgb*=1.+grit*.46;',
 metal:'diffuseColor.rgb*=1.+grit*.33;',
 plain:'diffuseColor.rgb*=1.+grit*.19;'
 })[k]}`)
 }
 m.customProgramCacheKey=()=>k
 mats.set(key,m);return m
}
function geo(key,fn){if(!geos.has(key)){let g=fn();g.userData.keep=true;geos.set(key,g)}return geos.get(key)}
export function mesh(p,g,c,x,y,z,k){let o=add(p,new T.Mesh(g,mat(c,k)),x,y,z);o.castShadow=o.receiveShadow=!o.material.isMeshBasicMaterial;return o}
export function box(p,c,x,y,z,w,h,d,r=0,k){
 const g=r?geo([w,h,d,r].join(),()=>new RoundedBoxGeometry(w,h,d,r>.071?3:1,r)):geo('box',()=>new T.BoxGeometry())
 let o=mesh(p,g,c,x,y,z,k);if(!r)o.scale.set(w,h,d);return o
}
export function ball(p,c,x,y,z,w,h=w,d=w,k){let o=mesh(p,geo('sph',()=>new T.SphereGeometry(1,16,11)),c,x,y,z,k);o.scale.set(w,h,d);return o}
export function cyl(p,c,x,y,z,r,h,k,rt=r,n=20){let o=mesh(p,geo('c'+[rt/r,n],()=>new T.CylinderGeometry(rt/r,1,1,n)),c,x,y,z,k);o.scale.set(r,h,r);return o}
export function ring(p,c,x,y,z,r,d,k){return mesh(p,geo('r'+[r,d],()=>new T.TorusGeometry(r,d,9,40)),c,x,y,z,k)}
export function rod(p,c,a,b,r,k,rt=r,n=10){
 let A=V(...a),B=V(...b),m=A.clone().lerp(B,.5),o=cyl(p,c,...m.toArray(),r,A.distanceTo(B),k,rt,n)
 o.quaternion.setFromUnitVectors(V(0,1,0),B.sub(A).normalize());return o
}
export function tube(p,c,path,r,k){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(path.map(v=>V(...v))),path.length*4,r,8,false),c,0,0,0,k)}
export function picture(p,map,x,y,z,w,h,unlit=false){
 let m=unlit?new T.MeshBasicMaterial({map}):new T.MeshPhongMaterial({map});m.userData.free=true
 let o=mesh(p,geo('quad',()=>new T.PlaneGeometry()),m,x,y,z);o.scale.set(w,h,1);o.castShadow=false;return o
}
// Batch rigid details in the coordinate system of their parent joint.
export function batch(p){
 let bins={}
 for(let o of [...p.children]){
 if(!o.isMesh||!o.material.userData.type||o.userData.dynamic)continue
 let k=o.material.userData.type;(bins[k]??=[]).push(o)
 }
 for(let [k,obs] of Object.entries(bins)){
 if(obs.length<2)continue
 let gs=obs.map(o=>{
 o.updateMatrix()
 let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
 g.applyMatrix4(o.matrix)
 let a=new Float32Array(g.attributes.position.count*3)
 for(let i=0;i<a.length;i+=3)o.material.color.toArray(a,i)
 g.setAttribute('color',new T.BufferAttribute(a,3));p.remove(o);return g
 })
 let m=mat(0xffffff,k).clone();m.onBeforeCompile=mat(0xffffff,k).onBeforeCompile;m.vertexColors=true;m.side=mat(0xffffff,k).side;m.customProgramCacheKey=()=>k;m.userData={free:true}
 mesh(p,mergeGeometries(gs),m,0,0,0)
 }
}
export function dispose(p){p.traverse(o=>{if(o.geometry&&!o.geometry.userData.keep)o.geometry.dispose();let m=o.material;if(m&&!m.userData.type){if(m.userData.free)m.map?.dispose();m.dispose()}});p.removeFromParent()}
const halo=art(128,128,g=>{let grad=g.createRadialGradient(64,64,0,64,64,64);for(let [v,a] of [[0,1],[.14,.65],[.42,.22],[1,0]])grad.addColorStop(v,'rgba(255,255,255,'+a+')');g.fillStyle=grad;g.fillRect(0,0,128,128)})
export function glow(p,c,x,y,z,size,opacity){
 let o=add(p,new T.Sprite(new T.SpriteMaterial({map:halo,color:c,blending:T.AdditiveBlending,depthWrite:false,opacity})),x,y,z);o.scale.setScalar(size);return o
}
export function shade(p,x,y,z,w,h,opacity=.85){
 let o=mesh(p,geo('quad',()=>new T.PlaneGeometry()),new T.MeshBasicMaterial({map:halo,color:0x150d10,transparent:true,depthWrite:false,opacity}),x,y,z)
 o.scale.set(w,h,1);o.rotation.x=-PI/2;return o
}
