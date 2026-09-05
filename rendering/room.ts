import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {TABLE} from '../simulation/world';
import {ELEMENTS,elementCell} from '../data/periodic';
import type {Lang} from '../chemistry/types';
export function canvasTexture(w:number,h:number,paint:(c:CanvasRenderingContext2D)=>void){const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const c=canvas.getContext('2d')!;paint(c);const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;return tex;}
export function createRoom(scene:T.Scene,lang:Lang){
 const root=new T.Group();scene.add(root);
 const wood=canvasTexture(512,512,c=>{c.fillStyle='#b49a75';c.fillRect(0,0,512,512);let seed=37;for(let i=0;i<350;i++){seed=(seed*16807)%2147483647;const y=seed%512;c.strokeStyle=`rgba(67,44,25,${.03+seed%15/100})`;c.lineWidth=.5+(seed%5)/2;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(150,y+4,290,y-6,512,y+3);c.stroke();}});wood.wrapS=wood.wrapT=T.RepeatWrapping;wood.repeat.set(4,2);
 const laminate=new T.MeshStandardMaterial({map:wood,bumpMap:wood,bumpScale:.022,roughnessMap:wood,roughness:.83}),wall=new T.MeshStandardMaterial({color:'#e6e1d2',roughness:1}),green=new T.MeshStandardMaterial({color:'#9baaa0',roughness:.9}),metal=new T.MeshStandardMaterial({color:'#8e9995',metalness:.92,roughness:.26}),darkwood=new T.MeshStandardMaterial({color:'#786344',map:wood,bumpMap:wood,bumpScale:.018,roughness:.7});
 function box(w:number,h:number,d:number,x:number,y:number,z:number,mat:T.Material){const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),mat);mesh.position.set(x,y,z);mesh.receiveShadow=true;mesh.castShadow=true;root.add(mesh);return mesh;}
 box(34,.12,30,0,-.2,0,new T.MeshStandardMaterial({color:'#a39883',roughness:.95}));
 for(let i=-16;i<18;i+=2)box(.018,.008,28,i,-.13,0,new T.MeshBasicMaterial({color:'#877e6d'}));
 box(34,13,.2,0,6.4,-7.9,wall);box(.2,13,26,-17,6.4,2,wall);box(.2,13,26,17,6.4,2,wall);
 box(34,3,.03,0,1.45,-7.76,green);box(.03,3,26,-16.86,1.45,2,green);box(.03,3,26,16.86,1.45,2,green);
 box(22,.22,8.8,0,TABLE-.11,1,laminate);box(22,.12,.12,0,TABLE-.21,5.35,darkwood);
 for(const x of[-10.2,10.2])for(const z of[-2.7,4.7])box(.2,TABLE-.3,.2,x,(TABLE-.3)/2,z,metal);
 box(20,.14,.15,0,.5,-2.6,metal);
 // Three open reagent shelves directly behind the working surface.
 for(const y of[TABLE+1.17,TABLE+3.82,TABLE+6.47])box(19,.12,1.25,0,y,-4.1,darkwood);
 for(const x of[-9.6,9.6])box(.18,7.8,1.35,x,TABLE+3.8,-4.1,darkwood);
 // Genuine 118-element layout, kept readable by camera zoom.
 const periodic=canvasTexture(1800,1060,c=>{c.fillStyle='#f3f0df';c.fillRect(0,0,1800,1060);c.fillStyle='#243d39';c.textAlign='center';c.font='bold 45px Arial';c.fillText(lang==='hy'?'ՔԻՄԻԱԿԱՆ ՏԱՐՐԵՐԻ ՊԱՐԲԵՐԱԿԱՆ ՀԱՄԱԿԱՐԳ':'ПЕРИОДИЧЕСКАЯ СИСТЕМА ЭЛЕМЕНТОВ',900,65);ELEMENTS.forEach((s,i)=>{const [col,row]=elementCell(i+1),x=20+col*98,y=115+row*96;c.fillStyle=col<2?'#e7c887':col>12?'#b7d1c7':'#c1ccdb';if(row>6)c.fillStyle='#d7c3cc';c.fillRect(x,y,93,89);c.strokeStyle='#71817b';c.strokeRect(x,y,93,89);c.textAlign='left';c.fillStyle='#293f3b';c.font='19px Arial';c.fillText(String(i+1),x+7,y+23);c.textAlign='center';c.font='bold 32px Arial';c.fillText(s,x+46,y+63);});});
 const chart=new T.Mesh(new T.PlaneGeometry(7.2,4.24),new T.MeshBasicMaterial({map:periodic}));chart.position.set(9.6,8.6,-7.63);root.add(chart);
 box(10,.14,.26,-4,5.18,-7.52,darkwood);box(10,4.55,.1,-4,7.5,-7.68,new T.MeshStandardMaterial({color:'#254b40',roughness:1}));
 const chalk=canvasTexture(1400,640,c=>{c.fillStyle='#294d42';c.fillRect(0,0,1400,640);c.fillStyle='#e6e5d2';c.font='42px Arial';c.fillText(lang==='hy'?'ՔԻՄԻԱ · ԳՈՐԾՆԱԿԱՆ ԱՇԽԱՏԱՆՔ':'ХИМИЯ · ПРАКТИЧЕСКАЯ РАБОТА',70,90);c.font='42px Georgia';c.fillText('CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄',65,230);c.font='34px Arial';c.fillText(lang==='hy'?'Դիտարկիր · համեմատիր · բացատրիր':'Наблюдай · сравнивай · объясняй',70,370);c.font='30px Arial';c.fillText(lang==='hy'?'Աշխատանքը՝ միայն վիրտուալ միջավայրում':'Опыты выполняются в виртуальной среде',70,520);});
 const board=new T.Mesh(new T.PlaneGeometry(9.7,4.43),new T.MeshBasicMaterial({map:chalk}));board.position.set(-4,7.5,-7.6);root.add(board);
 // Tall side cabinets with glass doors and visible empty glassware silhouettes.
 for(const x of[-14.2,14.3]){box(3.4,7.5,1.5,x,3.75,-5.7,darkwood);box(3.1,6.9,.05,x,4,-4.92,new T.MeshStandardMaterial({color:'#c3d0c3',roughness:.85}));for(let j=0;j<4;j++){const y=1.2+j*1.65;box(3.1,.07,1.1,x,y,-5.2,laminate);for(let k=0;k<5;k++){const glass=new T.Mesh(new T.CylinderGeometry(.13,.2,.6,12,1,true),new T.MeshPhysicalMaterial({color:'#dde9e4',transparent:true,opacity:.26,roughness:.18,metalness:.1,side:T.DoubleSide}));glass.position.set(x-1.2+k*.6,y+.33,-4.85);root.add(glass);}}for(const dx of[-.81,.81]){box(1.5,6.8,.04,x+dx,4,-4.63,new T.MeshPhysicalMaterial({color:'#d5ded9',transparent:true,opacity:.12,roughness:.12}));box(.08,.46,.1,x+dx+(dx<0?.61:-.61),4,-4.54,metal);}}
 // Windows in the left wall, simple painted school frames.
 for(const z of[-1.5,5.5]){box(.03,5.4,5.1,-16.85,7,z,new T.MeshBasicMaterial({color:'#dceaf0'}));for(const dy of[-2.8,0,2.8])box(.15,.13,5.4,-16.74,7+dy,z,wall);for(const dz of[-2.7,0,2.7])box(.15,5.6,.13,-16.74,7,z+dz,wall);}
 // Functional waste sink and heater; their meshes can be selected by raycast.
 const ceramic=new T.MeshStandardMaterial({color:'#e4e8e1',roughness:.28});
 const sink=new T.Group();sink.position.set(9.1,TABLE, -1);root.add(sink);sink.userData.action='sink';
 const sinkBase=new T.Mesh(new T.BoxGeometry(2.4,.18,1.5),ceramic);sinkBase.position.y=-.05;sink.add(sinkBase);
 const basin=new T.Mesh(new T.BoxGeometry(1.85,.05,1.05),new T.MeshStandardMaterial({color:'#647a78',roughness:.2}));basin.position.y=.07;sink.add(basin);
 const faucet=new T.Mesh(new T.TorusGeometry(.36,.055,8,20,Math.PI),metal);faucet.rotation.y=Math.PI/2;faucet.position.set(.7,.73,-.48);sink.add(faucet);const stem=new T.Mesh(new T.CylinderGeometry(.055,.055,.65,10),metal);stem.position.set(.7,.35,-.84);sink.add(stem);
 const heater=new T.Group();heater.position.set(7.7,TABLE,2.2);heater.userData.action='heater';root.add(heater);const base=new T.Mesh(new T.BoxGeometry(2.1,.28,1.8),new T.MeshStandardMaterial({color:'#d8d7c9',roughness:.55}));base.position.y=.12;heater.add(base);const plate=new T.Mesh(new T.CylinderGeometry(.83,.83,.04,32),metal);plate.position.y=.29;heater.add(plate);const knob=new T.Mesh(new T.CylinderGeometry(.15,.15,.16,16),new T.MeshStandardMaterial({color:'#282c29'}));knob.rotation.x=Math.PI/2;knob.position.set(.5,.13,.95);heater.add(knob);
 const heatLabel=new T.Mesh(new T.PlaneGeometry(.7,.21),new T.MeshBasicMaterial({map:canvasTexture(256,80,c=>{c.fillStyle='#273831';c.fillRect(0,0,256,80);c.fillStyle='#c5e4ca';c.font='35px monospace';c.fillText('22–90 °C',14,54);})}));heatLabel.position.set(-.43,.16,.911);heater.add(heatLabel);
 // Test tube rack, rods and stand on the right edge.
 box(2.1,.12,.8,5.8,TABLE+.48,4.15,darkwood);box(2.1,.12,.8,5.8,TABLE+.05,4.15,darkwood);for(const x of[4.85,6.75])box(.08,.48,.08,x,TABLE+.25,4.15,metal);
 const stand=new T.Mesh(new T.CylinderGeometry(.045,.045,3.3,12),metal);stand.position.set(-8.3,TABLE+1.65,2);root.add(stand);box(1.4,.12,.9,-8.3,TABLE+.06,2,metal);box(1.2,.07,.07,-7.8,TABLE+2.7,2,metal);
 // Batch fixed furniture by material; interactive sink/heater remain separate.
 root.updateMatrixWorld(true);const batches=new Map<string,{material:T.Material;geometries:T.BufferGeometry[];meshes:T.Mesh[]}>();
 for(const child of [...root.children]){if(!(child instanceof T.Mesh)||Array.isArray(child.material))continue;const m=child.material as T.MeshStandardMaterial;const key=[m.type,m.color?.getHex(),m.map?.uuid,m.roughness,m.metalness,m.opacity,m.side].join('|');let batch=batches.get(key);if(!batch){batch={material:m,geometries:[],meshes:[]};batches.set(key,batch);}batch.geometries.push(child.geometry.clone().applyMatrix4(child.matrix));batch.meshes.push(child);}
 for(const batch of batches.values()){if(batch.meshes.length<2){batch.geometries.forEach(g=>g.dispose());continue;}const geometry=mergeGeometries(batch.geometries);batch.geometries.forEach(g=>g.dispose());if(!geometry)continue;const merged=new T.Mesh(geometry,batch.material);merged.castShadow=batch.meshes.some(m=>m.castShadow);merged.receiveShadow=true;root.add(merged);for(const mesh of batch.meshes){mesh.removeFromParent();mesh.geometry.dispose();if(mesh.material!==batch.material)(mesh.material as T.Material).dispose();}}
 return {root,sink,heater,dispose(){root.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();const mats=Array.isArray(o.material)?o.material:[o.material];for(const m of mats)m.dispose();}});wood.dispose();periodic.dispose();chalk.dispose();root.removeFromParent();}};
}

