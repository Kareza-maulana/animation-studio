// Export Three.js render commands and shared assets for headless OpenGL.
import {setup} from './scene.js'
import * as fs from 'node:fs'
fs.mkdirSync('cache',{recursive:true})
const read=f=>fs.readFileSync(f),save=(f,data)=>fs.writeFileSync('cache/'+f,data)
const {scene,camera,reflected,lamp,frame,U,bg,post,surface,zmat}=setup(JSON.parse(read('scene.json')),read('mesh.bin').buffer,read('anim.bin').buffer,1280,720,2048)
for(let name of ['tex','wood','water','cloth'])save(name,U[name].value.image.data)
let batches=[]
for(const [i,obj] of [...scene.children,bg].entries()){
 const g=obj.geometry
 const attrs={}
 for(const [name,attr] of Object.entries(g.attributes)){
  save(i+name,attr.array);attrs[name]=attr.itemSize
 }
 if(obj.isInstancedMesh){
  save(i+'instanceMatrix',obj.instanceMatrix.array);save(i+'instanceColor',obj.instanceColor.array)
  attrs.instanceMatrix=16;attrs.instanceColor=3
 }
 save(i+'index',g.index?new Uint32Array(g.index.array):Uint32Array.from({length:g.attributes.position.count},(_,k)=>k))
 batches.push({attrs,count:obj.isInstancedMesh?obj.count:1,name:obj.name})
}
save('mesh.json',JSON.stringify(batches))
for(let [name,mat] of Object.entries({surface,zmat,bg:bg.material,post:post.material})){
 save(name+'.vert',mat.vertexShader);save(name+'.frag',mat.fragmentShader)
}
let list=[]
const matrices=c=>[c.projectionMatrix.elements,c.matrixWorldInverse.elements,c.matrixWorld.elements]
for(let k=1;k<=660;k++){
 const mirror=frame(k)
 list.push({mirror,main:matrices(camera),lightCam:matrices(lamp),mirrorCam:matrices(reflected),env:{light:U.light.value.elements,sun:U.sun.value.toArray(),boat:U.boat.value.toArray(),time:U.time.value,grade:U.grade.value,focus:U.focus.value,blur:U.blur.value,fl:U.fl.value}})
 list[k-1]=JSON.stringify(list[k-1])
}
save('timeline.json','['+list.join(',')+']')
