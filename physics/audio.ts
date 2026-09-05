export class LabAudio{
 ctx:AudioContext|null=null;enabled=false;flow:AudioBufferSourceNode|null=null;gain:GainNode|null=null;
 activate(){if(!this.ctx)this.ctx=new AudioContext();if(this.ctx.state==='suspended')void this.ctx.resume();}
 clink(){if(!this.enabled)return;this.activate();const c=this.ctx!;for(const freq of[1430,2420,3710]){const osc=c.createOscillator(),g=c.createGain();osc.frequency.value=freq;g.gain.setValueAtTime(.015,c.currentTime);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.18);osc.connect(g).connect(c.destination);osc.start();osc.stop(c.currentTime+.2);}}
 pouring(active:boolean){if(!this.enabled||!active){if(this.gain&&this.ctx)this.gain.gain.setTargetAtTime(0,this.ctx.currentTime,.08);return;}this.activate();const c=this.ctx!;if(!this.flow){const buffer=c.createBuffer(1,c.sampleRate*2,c.sampleRate),data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(.35+.65*Math.sin(i/900)**2);this.flow=c.createBufferSource();this.flow.buffer=buffer;this.flow.loop=true;const filter=c.createBiquadFilter();filter.type='bandpass';filter.frequency.value=1250;filter.Q.value=.7;this.gain=c.createGain();this.gain.gain.value=0;this.flow.connect(filter).connect(this.gain).connect(c.destination);this.flow.start();}this.gain!.gain.setTargetAtTime(.035,c.currentTime,.09);}
 dispose(){this.flow?.stop();void this.ctx?.close();}
}
