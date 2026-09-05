export type Profile=[number,number][];
export function radiusAt(profile:Profile,y:number){if(y<=0)return profile[0][0];for(let i=1;i<profile.length;i++){const [r1,y1]=profile[i-1],[r2,y2]=profile[i];if(y<=y2)return r1+(r2-r1)*(y-y1)/(y2-y1);}return profile.at(-1)![0];}
function segmentFraction(t:number){if(t<=-1)return 0;if(t>=1)return 1;return .5+(Math.asin(t)+t*Math.sqrt(1-t*t))/Math.PI;}
export function fillPlane(profile:Profile,fraction:number,angle:number){
 const h=profile.at(-1)![1],s=Math.sin(angle),c=Math.cos(angle),n=48;let total=0;const samples:{y:number;r:number;w:number}[]=[];
 let bottom=Infinity,top=-Infinity;
 for(let i=0;i<n;i++){const y=(i+.5)*h/n,r=radiusAt(profile,y),w=r*r;total+=w;samples.push({y,r,w});bottom=Math.min(bottom,c*y-Math.abs(s)*r);top=Math.max(top,c*y+Math.abs(s)*r);}
 let lo=bottom-.001,hi=top+.001;for(let k=0;k<22;k++){const mid=(lo+hi)/2;let volume=0;for(const p of samples)volume+=p.w*(Math.abs(s)<1e-7?(c*p.y<=mid?1:0):segmentFraction((mid-c*p.y)/(Math.abs(s)*p.r)));if(volume/total<fraction)lo=mid;else hi=mid;}return (lo+hi)/2;
}
export function pourRate(profile:Profile,fraction:number,angle:number,dropper=false){if(fraction<=0||Math.abs(angle)<.15)return 0;const level=fillPlane(profile,Math.min(.999,fraction*.88),angle);const [r,h]=profile.at(-1)!;const lip=h*Math.cos(angle)-r*Math.abs(Math.sin(angle));const head=level-lip;if(head<=0)return 0;return (dropper?.9:22)*Math.sqrt(Math.min(head,1.8))*Math.min(1,Math.abs(angle)/1.2);}
