import {REAGENTS} from '../reagents/catalog';
import {EQUIPMENT,bottleProfile,type Kind} from '../equipment/catalog';
import {emptyMixture,react,transfer,solidMass} from '../chemistry/engine';
import {type Mixture,type Lang,type Localized} from '../chemistry/types';
import {pourRate,fillPlane,type Profile} from '../liquids/hydrostatics';
export const TABLE=2.6;
export type LabObject={id:string;kind:Kind;name:Localized;formula:string;concentration:string;capacity:number;profile:Profile;graduation:number;material:string;dry:boolean;mixture:Mixture;position:{x:number;y:number;z:number};home:{x:number;y:number;z:number};angle:number;open:boolean;reagent:boolean;revision:number};
export type PourEvent={source:string;target:string|null;amount:number;dry:boolean;tip?:boolean};
export class LabWorld{
 objects:LabObject[]=[];waste=emptyMixture();selected:string|null=null;held:string|null=null;lang:Lang='ru';heat=22;spilled=0;pouring:PourEvent[]=[];aspirating=false;dispensing=false;stirEnergy=0;elapsed=0;
 constructor(){this.reset();}
 reset(){this.objects=[];this.waste=emptyMixture();this.selected=null;this.held=null;this.spilled=0;this.heat=22;
  REAGENTS.forEach((r,i)=>{const front=i<4;const j=i-4;const x=front?-3.3+i*1.35:-8.3+(j%13)*1.37;const row=Math.floor(j/13);const pos={x,y:front?TABLE:TABLE+1.2+row*2.65,z:front?-1.1:-4.15};const mixture=emptyMixture();if(r.dry){for(const [id,n] of Object.entries(r.species))mixture.species[id]=n*r.capacity;}else{mixture.volume=r.capacity;for(const[id,n]of Object.entries(r.species))mixture.species[id]=n*r.capacity/1000;}this.objects.push({id:r.id,kind:'bottle',name:r.name,formula:r.formula,concentration:r.concentration,capacity:r.capacity,profile:bottleProfile(r.capacity),graduation:0,material:r.material,dry:!!r.dry,mixture,position:{...pos},home:{...pos},angle:0,open:false,reagent:true,revision:0});});
  EQUIPMENT.forEach((e,i)=>{const pos={x:i<7?-4.8+i*1.6:-4.8+(i-7)*1.45,y:TABLE,z:i<7?1.7:4.45};this.objects.push({id:e.id,kind:e.kind,name:e.name,formula:'',concentration:'',capacity:e.capacity,profile:e.profile,graduation:e.graduation,material:e.kind==='dish'?'porcelain':'clear',dry:false,mixture:emptyMixture(),position:{...pos},home:{...pos},angle:0,open:true,reagent:false,revision:0});});
 }
 get(id:string|null){return this.objects.find(o=>o.id===id);}
 mouth(o:LabObject){const h=o.profile.at(-1)![1];return {x:o.position.x-h*Math.sin(o.angle),y:o.position.y+h*Math.cos(o.angle),z:o.position.z};}
 setAngle(o:LabObject,angle:number){const p=this.mouth(o);o.mixture.agitation=Math.max(o.mixture.agitation,Math.min(1,Math.abs(angle-o.angle)*2));o.angle=Math.max(-2.55,Math.min(2.55,angle));const h=o.profile.at(-1)![1];o.position.x=p.x+h*Math.sin(o.angle);o.position.y=p.y-h*Math.cos(o.angle);}
 targetAt(x:number,z:number,belowY:number,exclude:string){let result:LabObject|undefined;for(const o of this.objects){if(o.id===exclude||!o.open||o.dry||o.kind==='rod'||o.capacity===0)continue;const p=this.mouth(o),r=o.profile.at(-1)![0];if(p.y<belowY+.05&&Math.hypot(p.x-x,p.z-z)<r*.95&&Math.abs(o.angle)<.1&&(!result||p.y>this.mouth(result).y))result=o;}return result;}
 step(delta:number){const dt=Math.min(.05,Math.max(0,delta));this.elapsed+=dt;this.pouring=[];
  for(const o of this.objects){const m=o.mixture;if(m.volume>0){react(m,dt);const onHeater=Math.hypot(o.position.x-7.7,o.position.z-2.2)<1&&o.position.y<TABLE+.5;const target=onHeater?this.heat:22;m.temperature+=(target-m.temperature)*(1-Math.exp(-dt*(onHeater?.1:.002)));}if(!o.open||Math.abs(o.angle)<.1)continue;
   const available=o.dry?solidMass(m):m.volume;const rate=o.dry?(Math.abs(o.angle)>1.7?.55*(Math.abs(o.angle)-1.5):0):pourRate(o.profile,m.volume/o.capacity,o.angle,o.material==='dropper'||o.kind==='dropper'||o.kind==='pipette');
   if(rate<=0||available<=1e-9)continue;const mouth=this.mouth(o);const lip={x:mouth.x-Math.sign(o.angle)*o.profile.at(-1)![0]*Math.cos(o.angle),y:mouth.y-o.profile.at(-1)![0]*Math.abs(Math.sin(o.angle)),z:mouth.z};
   let target=this.targetAt(lip.x,lip.z,lip.y,o.id);
   // A funnel receives only while physically seated above another open vessel.
   const funnel=this.objects.find(f=>f.kind==='funnel'&&f.id!==o.id&&Math.hypot(f.position.x-lip.x,f.position.z-lip.z)<.45&&f.position.y<lip.y&&Math.abs(f.angle)<.1);
   if(funnel)target=this.targetAt(funnel.position.x,funnel.position.z,funnel.position.y+.1,o.id)??target;
   const requested=Math.min(rate*dt,available);const got=target?transfer(m,target.mixture,requested,target.capacity,o.dry):0;const remainder=requested-got;
   if(remainder>1e-9){transfer(m,this.waste,remainder,1e9,o.dry);this.spilled+=remainder;}
   if(requested>1e-9){o.revision++;if(target)target.revision++;this.pouring.push({source:o.id,target:target?.id??null,amount:requested,dry:o.dry});}
  }
  const held=this.get(this.held);this.stirEnergy*=Math.exp(-dt*5);if(held&&(held.kind==='rod'||this.aspirating)){const p=held.position;const target=this.objects.find(o=>o.id!==held.id&&o.open&&o.mixture.volume>0&&Math.hypot(o.position.x-p.x,o.position.z-p.z)<o.profile.at(-1)![0]);
   if(target&&p.y>target.position.y&&p.y<target.position.y+fillPlane(target.profile,target.mixture.volume/target.capacity*.88,0)){if(held.kind==='rod'){target.mixture.agitation=Math.max(target.mixture.agitation,this.stirEnergy);target.mixture.settled=Math.max(0,target.mixture.settled-dt*this.stirEnergy);}
    else if(held.kind==='pipette'||held.kind==='dropper'){const amount=transfer(target.mixture,held.mixture,dt*(held.kind==='pipette'?2:.2),held.capacity);if(amount){target.revision++;held.revision++;}}}
  }
  if(held&&this.dispensing&&(held.kind==='pipette'||held.kind==='dropper')&&held.mixture.volume>0){const p=held.position,target=this.targetAt(p.x,p.z,p.y,held.id);const requested=Math.min(held.mixture.volume,dt*(held.kind==='pipette'?.8:.12));const amount=target?transfer(held.mixture,target.mixture,requested,target.capacity):0;if(amount<requested){transfer(held.mixture,this.waste,requested-amount,1e9);this.spilled+=requested-amount;}this.pouring.push({source:held.id,target:target?.id??null,amount:requested,dry:false,tip:true});}
 }
}

