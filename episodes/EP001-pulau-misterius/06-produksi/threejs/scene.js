import * as T from './package/build/three.module.js'
import {maps,build} from './world.js'
import * as shader from './shaders.js'
export function setup(data,raw,track,W,H,S){
const scene=new T.Scene(),camera=new T.PerspectiveCamera(50,16/9,.08,160), reflected=camera.clone(),lamp=new T.OrthographicCamera(-20,20,20,-20,.2,108)
const anim=new Float32Array(track),stride=20+16*data.moving
const poses=new T.DataTexture(new Float32Array(16*data.moving),4,data.moving,T.RGBAFormat,T.FloatType)
const [tex,wood,water,cloth]=maps()
function target(w,h,d=true){
 let rt=new T.WebGLRenderTarget(w,h)
 if(d)rt.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType)
 return rt
}

const shadow=target(S,S),refl=target(W/2,H/2,false),pic=target(W,H)
const U={}
for(const [k,value] of Object.entries({tex,wood,water,cloth,poses,shad:shadow.depthTexture,light:new T.Matrix4(),sun:new T.Vector3(.23,.96,.125).normalize(),refl:refl.texture,cam:camera.matrixWorld,fl:1,boat:new T.Vector2(),time:0,grade:0,focus:1,blur:1,pic:pic.texture,depth:pic.depthTexture,mirror:0}))U[k]={value}
const mat=(vert,frag,options={})=>new T.ShaderMaterial({uniforms:U,vertexShader:vert,fragmentShader:frag,side:T.DoubleSide,...options})
const surface=mat(shader.vertex,shader.surface)
const zmat=mat(shader.vertex,'void main(){gl_FragColor=vec4(1.);}',{colorWrite:false})
build(scene,surface,data,raw)
const quad=(fragment,depthTest)=>{let m=new T.Mesh(new T.PlaneGeometry(2,2),mat(shader.quad,fragment,{depthWrite:false,depthTest}));m.frustumCulled=false;return m}
const bg=quad(shader.sea,true),post=quad(shader.post,false)
const reflect=new T.Matrix4().makeScale(1,1,-1)
function frame(k){
 let off=(k-1)*stride
 camera.matrixAutoUpdate=reflected.matrixAutoUpdate=false
 camera.matrix.fromArray(anim,off);camera.updateMatrixWorld(true)
 if(k>=121&&k<=276){
  const wt=T.MathUtils.smoothstep(k,126,212),p=new T.Vector3().setFromMatrixPosition(camera.matrix),goal=new T.Matrix4().lookAt(p,new T.Vector3(17.65,11.43,4.34),new T.Vector3(0,0,1))
  let q=new T.Quaternion().setFromRotationMatrix(camera.matrix).slerp(new T.Quaternion().setFromRotationMatrix(goal),wt)
  camera.matrix.makeRotationFromQuaternion(q).setPosition(p);camera.updateMatrixWorld(true)
 }
 reflected.matrix.multiplyMatrices(reflect,camera.matrix);reflected.updateMatrixWorld(true)
 U.fl.value=anim[off+16]/36*(1.+(k<277?.42*T.MathUtils.smoothstep(k,153,268):0))
 camera.fov=2*Math.atan(.28125/U.fl.value)*180/Math.PI
 camera.updateProjectionMatrix();reflected.projectionMatrix.copy(camera.projectionMatrix)
 U.time.value=(k-1)/30;U.focus.value=anim[off+17];U.grade.value=anim[off+18];U.blur.value=anim[off+19]
 poses.image.data.set(anim.subarray(off+20,off+stride));poses.needsUpdate=true
 U.boat.value.fromArray(poses.image.data,28)
 let center=new T.Vector3(0,0,-U.focus.value).applyMatrix4(camera.matrix)
 let size=k<=120?31:k<277?16:7
 lamp.left=lamp.bottom=-size;lamp.right=lamp.top=size;lamp.updateProjectionMatrix()
 lamp.position.copy(center).addScaledVector(new T.Vector3(.59,.66,.66).normalize(),52);lamp.up.set(0,0,1);lamp.lookAt(center);lamp.updateMatrixWorld(true)
 U.light.value.multiplyMatrices(lamp.projectionMatrix,lamp.matrixWorldInverse)
 return k<197||k>276&&k<555
}
return {scene,camera,reflected,lamp,frame,shadow,refl,pic,U,surface,zmat,bg,post}
}
