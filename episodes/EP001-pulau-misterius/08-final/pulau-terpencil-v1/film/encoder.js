import {frame} from './director.js'
import {resize} from './render.js'
window.movie=async (width,fps,start,end)=>{
 resize(width)
 const canvas=document.querySelector('canvas')
 const config={codec:'avc1.640028',width,height:width*9/16,bitrate:width>=1920?9000000:width>=1280?5600000:3400000,framerate:fps,avc:{format:'annexb'},latencyMode:'realtime'}
 const supported=await VideoEncoder.isConfigSupported(config)
 if(!supported.supported)throw new Error(JSON.stringify(supported))
 let problem=null,buffers=[],time=performance.now(),last=time,bytes=0
 const encoder=new VideoEncoder({output(chunk){let b=new Uint8Array(chunk.byteLength);chunk.copyTo(b);buffers.push(b);bytes+=b.byteLength},error(e){problem=e}})
 encoder.configure(config)
 async function flush(i){
  await encoder.flush()
  if(problem)throw problem
  let reader=new FileReader()
  let data=await new Promise((r,j)=>{reader.onload=()=>r(reader.result.split(',')[1]);reader.onerror=j;reader.readAsDataURL(new Blob(buffers))})
  buffers=[];await window.save(data)
  console.log(i+' / '+end+' • '+Math.round((performance.now()-last))+' ms • '+Math.round((performance.now()-time)/1000)+' s • '+Math.round(bytes/1e6)+' MB');last=performance.now()
 }
 for(let i=start;i<end;i++){
  frame(i/fps)
  let image=new VideoFrame(canvas,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)})
  encoder.encode(image,{keyFrame:(i-start)%(fps*2)===0});image.close()
  if(problem)throw problem
  if(encoder.encodeQueueSize>5)await new Promise(r=>encoder.addEventListener('dequeue',r,{once:true}))
  if((i-start+1)%(fps*4)===0)await flush(i+1)
 }
 if(buffers.length||encoder.encodeQueueSize||((end-start)%(fps*4)))await flush(end)
 encoder.close()
}
