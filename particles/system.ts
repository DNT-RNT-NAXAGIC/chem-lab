import * as T from 'three';
import {SOLIDS,solidMass} from '../chemistry/engine';
import {radiusAt} from '../liquids/hydrostatics';
import type {VesselView} from '../rendering/vessel';
const hash=(n:number)=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);};
export class VesselParticles{
 solids:T.InstancedMesh;bubbles:T.InstancedMesh;vapor:T.InstancedMesh;bed:T.Mesh;dummy=new T.Object3D();ys=new Float32Array(512);lastTime=0;
 constructor(public view:VesselView){
  this.solids=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({roughness:.9,clippingPlanes:[view.plane]}),512);this.solids.instanceMatrix.setUsage(T.DynamicDrawUsage);this.solids.count=0;this.solids.frustumCulled=false;this.solids.renderOrder=6;view.root.add(this.solids);
  this.bubbles=new T.InstancedMesh(new T.SphereGeometry(1,7,5),new T.MeshPhysicalMaterial({color:'#eaf5f0',transparent:true,opacity:.34,roughness:.12,metalness:.1,clippingPlanes:[view.plane],depthWrite:false}),48);this.bubbles.instanceMatrix.setUsage(T.DynamicDrawUsage);this.bubbles.frustumCulled=false;this.bubbles.count=0;this.bubbles.renderOrder=7;view.root.add(this.bubbles);
  this.vapor=new T.InstancedMesh(new T.SphereGeometry(1,5,4),new T.MeshBasicMaterial({color:'#e7eae4',transparent:true,opacity:.025,depthWrite:false}),16);this.vapor.frustumCulled=false;this.vapor.count=0;this.vapor.renderOrder=14;view.root.add(this.vapor);
  this.bed=new T.Mesh(new T.CylinderGeometry(1,1,1,32),new T.MeshStandardMaterial({color:'#72bddc',roughness:.94,clippingPlanes:[view.plane]}));this.bed.visible=false;this.bed.renderOrder=6;view.root.add(this.bed);
  for(let i=0;i<512;i++)this.ys[i]=.1+hash(i)*.7;
 }
 update(time:number,dt:number){const o=this.view.object,m=o.mixture,total=solidMass(m),h=o.profile.at(-1)![1],wet=m.volume>.01;const level=wet?Math.max(.06,this.view.level/Math.max(.15,Math.cos(o.angle))):Math.min(h*.6,total/o.capacity*h*.8);
  const species=Object.entries(SOLIDS).filter(([id])=>(m.species[id]??0)>1e-10);const count=Math.min(512,Math.ceil(total*4800));this.solids.count=count;
  let cumulative=0;const portions=species.map(([id,data])=>{cumulative+=(m.species[id]??0)*data.mass;return{end:cumulative/Math.max(total,1e-12),data,id};});
  for(let i=0;i<count;i++){const component=portions.find(p=>hash(i+11)<=p.end)??portions.at(-1)!;const seed=hash(i+2),phase=hash(i+7)*Math.PI*2;const sedimentHeight=Math.min(level*.3,.025+total*.11);const suspendY=level*(.13+seed*.77);const settleY=.04+seed*sedimentHeight;const target=wet?suspendY*(1-m.settled)+settleY*m.settled:settleY+seed*.25;this.ys[i]+=(target-this.ys[i])*Math.min(1,dt*(m.agitation>0.2?4:.9));const y=Math.max(.035,Math.min(h-.06,this.ys[i]+Math.sin(time*2.2+phase)*.03*m.agitation));const r=radiusAt(o.profile,y)*(.18+hash(i+33)*.74);const swirl=time*(.02+m.agitation*1.4);this.dummy.position.set(Math.cos(phase+swirl)*r,y,Math.sin(phase+swirl)*r);const size=(component.id==='Iron'?.047:component.id==='Salt'?.033:.004+hash(i+44)*.006)*(1+Math.min(total,1)*.25);this.dummy.scale.setScalar(size);this.dummy.rotation.set(phase,time*.05,seed);this.dummy.updateMatrix();this.solids.setMatrixAt(i,this.dummy.matrix);this.solids.setColorAt(i,new T.Color(component.data.color));}
  this.solids.instanceMatrix.needsUpdate=true;if(this.solids.instanceColor)this.solids.instanceColor.needsUpdate=true;
  this.bed.visible=wet&&total>1e-5&&m.settled>.12;if(this.bed.visible){const depth=Math.min(level*.24,.007+total*.15)*m.settled;const radius=radiusAt(o.profile,.025+depth)*.94;this.bed.position.y=.024+depth/2;this.bed.scale.set(radius,Math.max(.002,depth),radius);const dominant=species.sort((a,b)=>(m.species[b[0]]??0)*b[1].mass-(m.species[a[0]]??0)*a[1].mass)[0];if(dominant)(this.bed.material as T.MeshStandardMaterial).color.set(dominant[1].color);}
  this.bubbles.count=wet?Math.min(48,Math.ceil(m.gas*48)):0;
  for(let i=0;i<this.bubbles.count;i++){const p=(time*(.42+hash(i)*.25)+hash(i+15))%1,y=.04+p*Math.min(level,h);const r=radiusAt(o.profile,y)*.7*Math.sqrt(hash(i+71));const a=i*2.4;this.dummy.position.set(Math.cos(a)*r+Math.sin(time*3+i)*.02,y,Math.sin(a)*r);this.dummy.scale.setScalar(.013+hash(i+30)*.032);this.dummy.updateMatrix();this.bubbles.setMatrixAt(i,this.dummy.matrix);}this.bubbles.instanceMatrix.needsUpdate=true;
  this.vapor.count=wet&&m.temperature>65?Math.floor((m.temperature-65)/25*16):0;for(let i=0;i<this.vapor.count;i++){const p=(time*.22+hash(i+13))%1;this.dummy.position.set(Math.sin(i*2.4+time*.2)*.2,Math.min(h,level)+p*.9,Math.cos(i*2.4)*.2);this.dummy.scale.setScalar(.04+p*.06);this.dummy.updateMatrix();this.vapor.setMatrixAt(i,this.dummy.matrix);}this.vapor.instanceMatrix.needsUpdate=true;
 }
}
