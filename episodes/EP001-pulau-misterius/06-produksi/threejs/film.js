import * as T from './package/build/three.module.js'
import {maps,build} from './world.js'
import * as shader from './shaders.js'
const canvas=document.querySelector('canvas'),args=new URLSearchParams(location.search)
const W=Number(args.get('w')||1280),H=W*9/16
const renderer=new T.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true,alpha:false})
renderer.setSize(W,H,false)
renderer.autoClear=false
const [data,raw,track]=globalThis.embedded || await Promise.all(['scene.json','mesh.bin','anim.bin'].map(async (f,i)=>{let r=await fetch(f);return i===0?r.json():r.arrayBuffer()}))
import {setup} from './scene.js'
const {scene,camera,reflected,lamp,frame:pose,shadow,refl,pic,U,surface,zmat,bg,post}=setup(data,raw,track,W,H,Number(args.get('s')||2048))
function frame(k){
 pose(k)
 renderer.setRenderTarget(shadow);renderer.clear();scene.overrideMaterial=zmat;renderer.render(scene,lamp);scene.overrideMaterial=null
 renderer.setRenderTarget(refl);renderer.setClearColor(0,0);renderer.clear()
 if(k<197||k>276&&k<555)renderer.render(scene,reflected)
 renderer.setRenderTarget(pic);renderer.clear();scene.overrideMaterial=zmat;renderer.render(scene,camera);scene.overrideMaterial=null;renderer.render(scene,camera);renderer.render(bg,camera)
 renderer.setRenderTarget(null);renderer.clear();renderer.render(post,camera)
}
const el=q=>document.querySelector(q)
const play=el('#play'),seek=el('input[type=range]'),audio=el('audio'),label=el('output'),shots=el('#shot'),cc=el('#cc')
const marks=[[1,'Menuju pulau'],[121,'Resor lama'],[197,'Jendela'],[277,'Ketukan'],[373,'Berkenalan'],[460,'Dermaga'],[506,'Tas terlepas'],[555,'Damar'],[630,'Lega']]
marks.forEach(([n,title],i)=>shots.add(new Option('0'+(i+1)+'   /   '+title,n)))
const srt=globalThis.subtitles||await fetch('Pilot.srt').then(r=>r.text())
const sec=s=>s.split(':').reduce((sum,val)=>sum*60+Number(val.replace(',','.')),0)
const cues=srt.trim().split(/\r?\n\s*\r?\n/).map(block=>{let [i,ts,...line]=block.split(/\r?\n/);return [...ts.split(' --> ').map(sec),line.join(' ')]})
let current=0
function caption(t){el('#caption').textContent=cc.checked?(cues.find(([a,b])=>a<=t&&b>t)?.[2]||''):''}
function show(k){
 if(current===k)return
 current=k;frame(k);seek.value=k
 let t=(k-1)/30
 label.textContent=t.toFixed(1)+' / 22 dtk'
 el('#count').textContent='Frame '+k+' / 660'
 shots.value=marks.filter(([a])=>a<=k).at(-1)[0]
 caption(t)
}
function tick(){show(Math.min(660,1+Math.floor(audio.currentTime*30)));if(!audio.paused)requestAnimationFrame(tick)}
function go(n){let k=Math.max(1,Math.min(660,n));audio.currentTime=(k-1)/30;show(k)}
play.onclick=async()=>{if(audio.paused){if(current===660)go(1);await audio.play();play.textContent='Jeda';tick()}else audio.pause()}
audio.onpause=()=>play.textContent='Putar'
audio.onended=()=>show(660)
seek.oninput=()=>go(+seek.value);shots.onchange=()=>go(+shots.value)
cc.onchange=()=>caption((current-1)/30)
el('#quality').value=W
el('#quality').onchange=e=>{
 let w=+e.target.value,h=w*9/16
 renderer.setSize(w,h,false);pic.setSize(w,h);refl.setSize(w/2,h/2);frame(current)
}
window.addEventListener('keydown',e=>{
 if(e.target.tagName==='SELECT'||e.target.tagName==='INPUT')return
 if(e.code==='Space'){e.preventDefault();play.click()}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();audio.pause();go(current+(e.key==='ArrowLeft'?-1:1))}
})
show(1);play.disabled=false;el('#info').remove()
window.renderFrame=frame
