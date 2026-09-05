import {REACTIONS} from '../reactions/database';
import {emptyMixture,type Mixture,type Amounts} from './types';
export const SOLIDS:Record<string,{color:string;mass:number}>={CuOH:{color:'#67bce5',mass:97.56},FeOH3:{color:'#a55528',mass:106.87},FeOH2:{color:'#8f9f7b',mass:89.86},MgOH:{color:'#e9e9e1',mass:58.32},ZnOH:{color:'#eeeeea',mass:99.39},AlOH:{color:'#eaebe4',mass:78},Chalk:{color:'#e9e7dd',mass:100.087},Copper:{color:'#b57043',mass:63.546},Cu2O:{color:'#b74a28',mass:143.09},Salt:{color:'#f2f0e5',mass:58.44},Iron:{color:'#777d80',mass:55.845}};
const EPS=1e-14;
export function addAmounts(target:Amounts,source:Amounts,factor=1){for(const [id,n] of Object.entries(source))target[id]=(target[id]??0)+n*factor;}
export function solidMass(m:Mixture){return Object.entries(SOLIDS).reduce((s,[id,d])=>s+(m.species[id]??0)*d.mass,0);}
export function transfer(source:Mixture,target:Mixture,requested:number,capacity:number,dry=false):number{
 if(!Number.isFinite(requested)||requested<=0||!Number.isFinite(capacity)||capacity<0)return 0;
 const available=dry?solidMass(source):source.volume;
 const amount=Math.max(0,Math.min(requested,available,dry?Math.max(0,capacity-target.volume)/2:Math.max(0,capacity-target.volume)));
 if(amount<EPS||available<EPS)return 0;
 const fraction=amount/available;
 if(!dry){target.temperature=(target.temperature*target.volume+source.temperature*amount)/(target.volume+amount);source.volume-=amount;target.volume+=amount;}
 for(const [id,n] of Object.entries(source.species)){
  if(id==='CO2')continue; // already released gas stays in the vessel's accounting ledger
  const suspended=SOLIDS[id]&&!dry?1-source.settled*.96:1;
  const moved=n*fraction*suspended;source.species[id]=Math.max(0,n-moved);target.species[id]=(target.species[id]??0)+moved;
 }
 target.agitation=Math.min(1,target.agitation+.18);target.settled*=.985;
 return amount;
}
export function react(m:Mixture,delta:number){
 const dt=Math.min(.1,Math.max(0,delta));if(!dt||m.volume<.05)return;
 m.gas*=Math.exp(-dt*1.5);m.heat*=Math.exp(-dt*.15);m.agitation*=Math.exp(-dt*1.2);
 m.settled=Math.min(1,Math.max(0,m.settled+dt*.023*(1-m.agitation)-dt*m.agitation*.65));
 for(const r of REACTIONS){
  if(r.minTemp&&m.temperature<r.minTemp)continue;
  let extent=Infinity;for(const [id,c] of Object.entries(r.reactants))extent=Math.min(extent,(m.species[id]??0)/c);
  if(!Number.isFinite(extent)||extent<EPS)continue;
  if(r.id==='salt-dissolve'){const sat=(m.volume/1000)*360/58.44;extent=Math.min(extent,Math.max(0,sat-Math.min(m.species.Na??0,m.species.Cl??0)));}
  extent*=1-Math.exp(-r.rate*(1+m.agitation*2)*dt);
  if(extent<EPS)continue;
  addAmounts(m.species,r.reactants,-extent);addAmounts(m.species,r.products,extent);
  for(const id of Object.keys(m.species))if(m.species[id]<EPS)delete m.species[id];
  m.events[r.id]=(m.events[r.id]??0)+extent;
  if(r.precipitate)m.settled=Math.max(0,m.settled-extent*20);
  if(r.gas)m.gas=Math.min(1,m.gas+extent*(r.products.CO2??1)*3000);
  if(r.enthalpy){const q=-r.enthalpy*extent;m.temperature=Math.min(95,m.temperature+q/(m.volume*4.18+18));m.heat=Math.min(1,m.heat+q/50);}
 }
 if((m.species.Starch??0)>1e-8&&(m.species.I2??0)>1e-8)m.events['starch-iodine']=Math.max(m.events['starch-iodine']??0,Math.min(m.species.Starch,m.species.I2));
 if(((m.species.Phenolp??0)+(m.species.BTB??0)+(m.species.MO??0))>1e-10&&Object.keys(m.species).length>1)m.events.indicator=1;
}
export function indicatorPH(m:Mixture):number{
 const v=Math.max(m.volume/1000,1e-8),s=m.species;
 if((s.H??0)>1e-9)return Math.max(0,-Math.log10(s.H/v));
 if((s.OH??0)>1e-9)return Math.min(14,14+Math.log10(s.OH/v));
 if((s.Acid??0)>1e-9){const ratio=(s.Acetate??0)/(s.Acid??1);return ratio>.001?4.76+Math.log10(ratio):-.5*Math.log10(1.75e-5*s.Acid/v);}
 if((s.Citric??0)>1e-9||(s.Ascorbic??0)>1e-9)return 3;
 if((s.CO3??0)>1e-9)return 11;
 if((s.HCO3??0)>1e-9)return 8.3;
 return 7;
}
export function liquidColor(m:Mixture):string{
 const v=Math.max(m.volume/1000,.0001),s=m.species;const absorption=[.035,.02,0];
 const dyes:[string,number[]][]=[['Cu',[16,3.4,.15]],['BCu',[16,3.4,.15]],['Fe3',[.8,7,28]],['Fe2',[1.3,.15,1.6]],['I2',[55,250,650]]];
 for(const [id,a] of dyes){const c=(s[id]??0)/v;a.forEach((k,i)=>absorption[i]+=k*c);}
 let rgb=absorption.map(a=>Math.round(255*Math.exp(-a)));
 const ph=indicatorPH(m);
 const tint=(color:number[],amount:number)=>{const alpha=1-Math.exp(-Math.max(0,amount));rgb=rgb.map((x,i)=>Math.round(x*(1-alpha)+color[i]*alpha));};
 if((s.Phenolp??0)>1e-10&&ph>8.3)tint([233,36,143],(s.Phenolp/v)*20000);
 if((s.BTB??0)>1e-11)tint(ph<6?[231,193,26]:ph>7.6?[42,111,190]:[74,150,79],s.BTB/v*20000);
 if((s.MO??0)>1e-11)tint(ph<3.7?[220,65,40]:[237,184,26],s.MO/v*18000);
 if((s.Starch??0)>1e-8&&(s.I2??0)>1e-8)tint([31,29,91],Math.min(s.Starch,s.I2)/v*6000);
 return '#'+rgb.map(x=>Math.max(0,Math.min(255,x)).toString(16).padStart(2,'0')).join('');
}
export function totalSpecies(mixtures:Mixture[]):Amounts{const result:Amounts={};for(const m of mixtures)addAmounts(result,m.species);return result;}
export function concentrationsM(m:Mixture):Amounts{const output:Amounts={};if(m.volume<.00001)return output;for(const [id,n] of Object.entries(m.species))if(!SOLIDS[id]&&id!=='CO2'&&id!=='Water'&&n>1e-12)output[id]=n*1000/m.volume;return output;}
export function opticalOpacity(m:Mixture){const c=concentrationsM(m);return Math.min(.88,.1+(c.Cu??0)*4.5+(c.BCu??0)*4.5+(c.Fe3??0)*3+(c.Fe2??0)*.5+(c.I2??0)*150+((c.Starch??0)>0&&(c.I2??0)>0?.45:0)+((c.Phenolp??0)>0&&indicatorPH(m)>8.3?.38:0)+((c.BTB??0)+(c.MO??0)>0?.32:0));}
export {emptyMixture};
