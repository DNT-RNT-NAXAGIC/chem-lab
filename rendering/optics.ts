import * as T from 'three';
import type {VesselView} from './vessel';

/** Screen-space refraction: capture liquid + room before drawing glass walls. */
export class GlassOptics {
 target=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:true});
 resolution={value:new T.Vector2(1,1)};
 background={value:this.target.texture};
 size=new T.Vector2();
 configure(view:VesselView){
  if(!['clear','amber','dropper'].includes(view.object.material))return;
  const material=view.shell.material as T.MeshPhysicalMaterial;
  material.opacity=view.object.material==='amber'?.8:.82;material.metalness=0;material.roughness=.075;
  material.onBeforeCompile=shader=>{
   shader.uniforms.uLabBackground=this.background;shader.uniforms.uLabResolution=this.resolution;
   shader.fragmentShader='uniform sampler2D uLabBackground; uniform vec2 uLabResolution;\n'+shader.fragmentShader;
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec2 uvLab=gl_FragCoord.xy/uLabResolution;
    vec2 bend=normal.xy * 0.007 * (0.3+abs(normal.z));
    vec3 refracted=texture2D(uLabBackground,clamp(uvLab+bend,vec2(0.001),vec2(0.999))).rgb;
    float fresnelLab=0.06+0.82*pow(1.0-abs(dot(normal,normalize(vViewPosition))),4.0);
    outgoingLight=mix(refracted*diffuseColor.rgb,outgoingLight,fresnelLab);
    #include <opaque_fragment>`);
  };
  material.customProgramCacheKey=()=> 'lab-screen-glass-v1';material.needsUpdate=true;
 }
 capture(renderer:T.WebGLRenderer,scene:T.Scene,camera:T.Camera,views:VesselView[]){
  renderer.getDrawingBufferSize(this.size);this.resolution.value.copy(this.size);
  const w=Math.max(1,Math.floor(this.size.x*.6)),h=Math.max(1,Math.floor(this.size.y*.6));if(this.target.width!==w||this.target.height!==h)this.target.setSize(w,h);
  const shells=views.filter(v=>v.root.visible&&['clear','amber','dropper'].includes(v.object.material)).map(v=>v.shell);
  shells.forEach(s=>s.visible=false);renderer.setRenderTarget(this.target);renderer.render(scene,camera);renderer.setRenderTarget(null);shells.forEach(s=>s.visible=true);
 }
 dispose(){this.target.dispose();}
}
