import {useState,useRef,useEffect} from 'react';
import * as THREE from 'three';
const rad=Math.PI/180;
const wrap=(v:number)=>((v+180)%360+360)%360-180;
const clamp=(v:number)=>Math.max(-90,Math.min(90,v));
export default function CubeModel({n,layers}:{n:number;layers:number}){
 const host=useRef<HTMLDivElement>(null),drag=useRef<{x:number;y:number}|null>(null);
 const [yaw,setYaw]=useState(35),[pitch,setPitch]=useState(35),[failed,setFailed]=useState(false);
 const angles=useRef({yaw,pitch});angles.current={yaw,pitch};
 const previous=useRef({n,layers});
 useEffect(()=>{
 const el=host.current;if(!el)return;
 let renderer:THREE.WebGLRenderer;
 try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});}catch{setFailed(true);return}
 setFailed(false);renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));el.appendChild(renderer.domElement);
 const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,100);
 scene.add(new THREE.AmbientLight(0xffffff,2));const light=new THREE.DirectionalLight(0xffffff,2);light.position.set(4,8,5);scene.add(light);
 const geo=new THREE.BoxGeometry(.98,.98,.98),edges=new THREE.EdgesGeometry(geo);
 const mats=[new THREE.MeshLambertMaterial({color:0xa9cce3}),new THREE.MeshLambertMaterial({color:0xb8d5b0})],line=new THREE.LineBasicMaterial({color:0x526778});
 const top=new THREE.Group();scene.add(top);
 for(let z=0;z<layers;z++)for(let x=0;x<n;x++)for(let y=0;y<n;y++){
 const mesh=new THREE.Mesh(geo,mats[z%2]);mesh.position.set(x-(n-1)/2,z-(layers-1)/2,y-(n-1)/2);mesh.add(new THREE.LineSegments(edges,line));(z===layers-1?top:scene).add(mesh);
 }
 const old=previous.current;previous.current={n,layers};const animate=old.n===n&&layers>old.layers&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 const start=performance.now();let frame=0;const resize=()=>{const w=el.clientWidth||320,h=el.clientHeight||280;renderer.setSize(w,h);const aspect=w/h;const extent=Math.sqrt(2*n*n+layers*layers)/2+1.1;camera.left=-extent*Math.max(1,aspect);camera.right=-camera.left;camera.top=extent*Math.max(1,1/aspect);camera.bottom=-camera.top;camera.updateProjectionMatrix()};const observer=new ResizeObserver(resize);observer.observe(el);resize();
 const tick=(t:number)=>{const a=angles.current.yaw*rad,b=angles.current.pitch*rad;camera.position.set(20*Math.sin(a)*Math.cos(b),20*Math.sin(b),20*Math.cos(a)*Math.cos(b));camera.up.set(-Math.sin(a)*Math.sin(b),Math.cos(b),-Math.cos(a)*Math.sin(b));camera.lookAt(0,0,0);top.position.y=animate?1.8*Math.max(0,1-(t-start)/800)**2:0;renderer.render(scene,camera);frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick);
 return()=>{cancelAnimationFrame(frame);observer.disconnect();geo.dispose();edges.dispose();mats.forEach(m=>m.dispose());line.dispose();renderer.dispose();renderer.domElement.remove()};
 },[n,layers]);
 return <div><div ref={host} role="img" aria-label={layers+' warstw po '+n*n+' klocków'} style={{width:'100%',maxWidth:540,height:'clamp(220px, 55vw, 340px)',margin:'auto',touchAction:'none',cursor:'grab'}} onPointerDown={e=>{drag.current={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{if(!drag.current)return;const dx=e.clientX-drag.current.x,dy=e.clientY-drag.current.y;drag.current={x:e.clientX,y:e.clientY};setYaw(a=>wrap(a-dx*.65));setPitch(a=>clamp(a+dy*.65))}} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null} onLostPointerCapture={()=>drag.current=null}/>{failed&&<p>Widok 3D jest niedostępny na tym urządzeniu. Model ma {layers} warstw po {n*n} klocków.</p>}<div style={{maxWidth:420,margin:'auto',display:'grid',gap:8}}><label>Obrót poziomy: {Math.round(yaw)}°<input style={{display:'block',width:'100%'}} type="range" min={-180} max={180} step={1} value={Math.round(yaw)} onChange={e=>setYaw(Number(e.target.value))}/></label><label>Obrót pionowy: {Math.round(pitch)}°<input style={{display:'block',width:'100%'}} type="range" min={-90} max={90} step={1} value={Math.round(pitch)} onChange={e=>setPitch(Number(e.target.value))}/></label><button onClick={()=>{setYaw(35);setPitch(35)}}>Widok początkowy</button></div></div>
}
