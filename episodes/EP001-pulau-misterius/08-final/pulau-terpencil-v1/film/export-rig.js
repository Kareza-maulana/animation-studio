import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js'
import {cast} from './cast.js'

// Convert rigid joint attachments to one skin for import into other 3D tools.
export async function exportRig(id){
 const scene=new T.Scene(),a=cast(scene,id===7?2:id,id===7)
 a.ropes.visible=false
 const bones=[],parts=[],hide=[],nodes=[]
 a.root.traverseVisible(o=>{if(o.isBone){o.name=o.name.replace('-1','_L').replace('1','_R');bones.push(o)}
 if(o.isMesh&&!o.material.transparent)nodes.push(o)})
 for(let o of nodes){
 if(!o.userData.dynamic)continue
 const b=new T.Bone();b.name='Expression_'+bones.length;b.position.copy(o.position);o.parent.add(b);b.add(o);o.position.set(0,0,0)
 bones.push(b);hide.push([o,b])
 }
 const update=()=>{for(let [o,b] of hide){
 b.position.copy(o.position);b.quaternion.copy(o.quaternion);b.scale.copy(o.scale)
 if(!o.visible)b.scale.setScalar(.0001)
 }}
 // Build geometry in its neutral bind pose, preserving the source material colours.
 a.root.updateMatrixWorld(true)
 for(let o of nodes){
 let b=o.parent
 while(!b.isBone)b=b.parent
 const idx=bones.indexOf(b)
 let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
 g.applyMatrix4(o.matrixWorld)
 let count=g.attributes.position.count
 let joints=new Uint16Array(count*4),weights=new Float32Array(count*4)
 let col=new Float32Array(count*3)
 for(let i=0;i<count;i++){
 joints[4*i]=idx;weights[4*i]=1
 let c=o.material.color.clone()
 if(g.attributes.color)c.multiply(new T.Color().fromBufferAttribute(g.attributes.color,i))
 c.toArray(col,i*3)
 }
 g.setAttribute('color',new T.BufferAttribute(col,3))
 g.setAttribute('skinIndex',new T.BufferAttribute(joints,4));g.setAttribute('skinWeight',new T.BufferAttribute(weights,4))
 parts.push(g)
 }
 for(let [o,b] of hide)o.position.copy(b.position);let skin=new T.SkinnedMesh(mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,roughness:.79}))
 skin.name='Body'
 const out=new T.Group();out.name='Character';out.add(skin);skin.add(bones[0])
 for(let o of nodes)o.removeFromParent()
 a.ropes.removeFromParent()
 out.updateMatrixWorld(true);skin.bind(new T.Skeleton(bones))
 let animations=[]
 for(let [name,dur,opts] of [['Napas',4,{}],['Jalan',1,{walk:1}],['Lari',.6666666667,{walk:1,run:1}],['Bicara',3,{gesture:1,talk:1,smile:.32}],['Melambai',3,{wave:1,smile:.74}],['Takut',3,{fear:1,strain:.3}],['Duduk',3,{sit:1}]]){
 let count=Math.round(24*dur),times=[],tracks=[],samples=bones.map(()=>({position:[],quaternion:[],scale:[]}))
 for(let i=0;i<=count;i++){
 let t=i/24
 a.act(t,{...opts,phase:2*Math.PI*i/count})
 update();times.push(t)
 bones.forEach((b,j)=>{for(let attr of ['position','quaternion','scale'])samples[j][attr].push(b[attr].clone())})
 }
 bones.forEach((b,j)=>{for(let attr of ['position','quaternion','scale']){
 let quats=attr==='quaternion',vals=samples[j][attr]
 let blend=Math.min(6,Math.round(count*.21))
 for(let k=1;k<=blend;k++){let v=vals[count-blend+k];if(quats)v.slerp(vals[0],k/blend);else v.lerp(vals[0],k/blend)}
 let Track=quats?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack
 tracks.push(new Track(b.name+'.'+attr,times,vals.flatMap(v=>v.toArray())))
 }})
 animations.push(new T.AnimationClip(name,-1,tracks))
 }
 out.updateMatrixWorld(true)
 const data=await new GLTFExporter().parseAsync(out,{binary:true,animations,onlyVisible:false})
 const url=await new Promise(r=>{let reader=new FileReader();reader.onload=()=>r(reader.result);reader.readAsDataURL(new Blob([data]))})
 return url.split(',')[1]
}
window.exportRig=exportRig
