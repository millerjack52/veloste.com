const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/WorkPane-Ce4UtwAa.js","assets/index-Dhzgwp_K.js"])))=>i.map(i=>d[i]);
import{r as p,j as l,f as A}from"./index-Dhzgwp_K.js";import{c as St}from"./decode-DgxywZNb.js";import{t as nt,w as Et,_ as Tt}from"./index-ZICb_X9W.js";import{b as me,u as Z,e as yt,C as Mt}from"./r3f-BxuALtls.js";import{g as O,U as q,S as L,r as Rt,s as Bt,t as _t,u as it,v as G,w as he,x as Ct,C as Q,y as fe,z as J,I as ye,f as at,J as ot,b as Be,O as Ut,K as Pt,X as ae,q as ne,Y as W,Z as Dt,_ as X,$ as T,a0 as lt,a1 as ct,a2 as ut,P as At,a3 as It,j as Nt,a4 as _e,a5 as Ce,H as Ot,N as Lt,a6 as U,A as Ft}from"./three-DfGq3UBx.js";import{u as dt,B as kt,E as zt,L as $}from"./drei-DhlnLcdF.js";var Ht=(()=>{const e=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),t=new Float32Array([0,0,2,0,0,2]),s=new Nt;return s.setAttribute("position",new _e(e,3)),s.setAttribute("uv",new _e(t,2)),s})(),k=class Te{static get fullscreenGeometry(){return Ht}constructor(t="Pass",s=new Be,r=new Ut){this.name=t,this.renderer=null,this.scene=s,this.camera=r,this.screen=null,this.rtt=!0,this.needsSwap=!0,this.needsDepthBlit=!1,this.needsDepthTexture=!1,this.enabled=!0}get renderToScreen(){return!this.rtt}set renderToScreen(t){if(this.rtt===t){const s=this.fullscreenMaterial;s!==null&&(s.needsUpdate=!0),this.rtt=!t}}set mainScene(t){}set mainCamera(t){}setRenderer(t){this.renderer=t}isEnabled(){return this.enabled}setEnabled(t){this.enabled=t}get fullscreenMaterial(){return this.screen!==null?this.screen.material:null}set fullscreenMaterial(t){let s=this.screen;s!==null?s.material=t:(s=new Pt(Te.fullscreenGeometry,t),s.frustumCulled=!1,this.scene===null&&(this.scene=new Be),this.scene.add(s),this.screen=s)}getFullscreenMaterial(){return this.fullscreenMaterial}setFullscreenMaterial(t){this.fullscreenMaterial=t}getDepthTexture(){return null}setDepthTexture(t,s=J){}render(t,s,r,n,a){throw new Error("Render method not implemented!")}setSize(t,s){}initialize(t,s,r){}dispose(){for(const t of Object.keys(this)){const s=this[t];(s instanceof G||s instanceof lt||s instanceof ct||s instanceof Te)&&this[t].dispose()}this.fullscreenMaterial!==null&&this.fullscreenMaterial.dispose()}},Gt=class extends k{constructor(){super("ClearMaskPass",null,null),this.needsSwap=!1}render(e,t,s,r,n){const a=e.state.buffers.stencil;a.setLocked(!1),a.setTest(!1)}},jt=`#ifdef COLOR_WRITE
#include <common>
#include <dithering_pars_fragment>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#endif
#ifdef DEPTH_WRITE
#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}
#endif
#ifdef USE_WEIGHTS
uniform vec4 channelWeights;
#endif
uniform float opacity;varying vec2 vUv;void main(){
#ifdef COLOR_WRITE
vec4 texel=texture2D(inputBuffer,vUv);
#ifdef USE_WEIGHTS
texel*=channelWeights;
#endif
gl_FragColor=opacity*texel;
#ifdef COLOR_SPACE_CONVERSION
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
#else
gl_FragColor=vec4(0.0);
#endif
#ifdef DEPTH_WRITE
gl_FragDepth=readDepth(vUv);
#endif
}`,ht="varying vec2 vUv;void main(){vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,1.0,1.0);}",ft=class extends W{constructor(){super({name:"CopyMaterial",defines:{COLOR_SPACE_CONVERSION:"1",DEPTH_PACKING:"0",COLOR_WRITE:"1"},uniforms:{inputBuffer:new T(null),depthBuffer:new T(null),channelWeights:new T(null),opacity:new T(1)},blending:X,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:jt,vertexShader:ht}),this.depthFunc=It}get inputBuffer(){return this.uniforms.inputBuffer.value}set inputBuffer(e){const t=e!==null;this.colorWrite!==t&&(t?this.defines.COLOR_WRITE=!0:delete this.defines.COLOR_WRITE,this.colorWrite=t,this.needsUpdate=!0),this.uniforms.inputBuffer.value=e}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(e){const t=e!==null;this.depthWrite!==t&&(t?this.defines.DEPTH_WRITE=!0:delete this.defines.DEPTH_WRITE,this.depthTest=t,this.depthWrite=t,this.needsUpdate=!0),this.uniforms.depthBuffer.value=e}set depthPacking(e){this.defines.DEPTH_PACKING=e.toFixed(0),this.needsUpdate=!0}get colorSpaceConversion(){return this.defines.COLOR_SPACE_CONVERSION!==void 0}set colorSpaceConversion(e){this.colorSpaceConversion!==e&&(e?this.defines.COLOR_SPACE_CONVERSION=!0:delete this.defines.COLOR_SPACE_CONVERSION,this.needsUpdate=!0)}get channelWeights(){return this.uniforms.channelWeights.value}set channelWeights(e){e!==null?(this.defines.USE_WEIGHTS="1",this.uniforms.channelWeights.value=e):delete this.defines.USE_WEIGHTS,this.needsUpdate=!0}setInputBuffer(e){this.uniforms.inputBuffer.value=e}getOpacity(e){return this.uniforms.opacity.value}setOpacity(e){this.uniforms.opacity.value=e}},Vt=class extends k{constructor(e,t=!0){super("CopyPass"),this.fullscreenMaterial=new ft,this.needsSwap=!1,this.renderTarget=e,e===void 0&&(this.renderTarget=new G(1,1,{minFilter:he,magFilter:he,stencilBuffer:!1,depthBuffer:!1}),this.renderTarget.texture.name="CopyPass.Target"),this.autoResize=t}get resize(){return this.autoResize}set resize(e){this.autoResize=e}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}setAutoResizeEnabled(e){this.autoResize=e}render(e,t,s,r,n){this.fullscreenMaterial.inputBuffer=t.texture,e.setRenderTarget(this.renderToScreen?null:this.renderTarget),e.render(this.scene,this.camera)}setSize(e,t){this.autoResize&&this.renderTarget.setSize(e,t)}initialize(e,t,s){s!==void 0&&(this.renderTarget.texture.type=s,s!==q?this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1":e!==null&&e.outputColorSpace===L&&(this.renderTarget.texture.colorSpace=L))}},Ue=new Q,pt=class extends k{constructor(e=!0,t=!0,s=!1){super("ClearPass",null,null),this.needsSwap=!1,this.color=e,this.depth=t,this.stencil=s,this.overrideClearColor=null,this.overrideClearAlpha=-1}setClearFlags(e,t,s){this.color=e,this.depth=t,this.stencil=s}getOverrideClearColor(){return this.overrideClearColor}setOverrideClearColor(e){this.overrideClearColor=e}getOverrideClearAlpha(){return this.overrideClearAlpha}setOverrideClearAlpha(e){this.overrideClearAlpha=e}render(e,t,s,r,n){const a=this.overrideClearColor,i=this.overrideClearAlpha,o=e.getClearAlpha(),u=a!==null,c=i>=0;u?(e.getClearColor(Ue),e.setClearColor(a,c?i:o)):c&&e.setClearAlpha(i),e.setRenderTarget(this.renderToScreen?null:t),e.clear(this.color,this.depth,this.stencil),u?e.setClearColor(Ue,o):c&&e.setClearAlpha(o)}},Wt=class extends k{constructor(e,t){super("MaskPass",e,t),this.needsSwap=!1,this.clearPass=new pt(!1,!1,!0),this.inverse=!1}set mainScene(e){this.scene=e}set mainCamera(e){this.camera=e}get inverted(){return this.inverse}set inverted(e){this.inverse=e}get clear(){return this.clearPass.enabled}set clear(e){this.clearPass.enabled=e}getClearPass(){return this.clearPass}isInverted(){return this.inverted}setInverted(e){this.inverted=e}render(e,t,s,r,n){const a=e.getContext(),i=e.state.buffers,o=this.scene,u=this.camera,c=this.clearPass,h=this.inverted?0:1,d=1-h;i.color.setMask(!1),i.depth.setMask(!1),i.color.setLocked(!0),i.depth.setLocked(!0),i.stencil.setTest(!0),i.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),i.stencil.setFunc(a.ALWAYS,h,4294967295),i.stencil.setClear(d),i.stencil.setLocked(!0),this.clearPass.enabled&&(this.renderToScreen?c.render(e,null):(c.render(e,t),c.render(e,s))),this.renderToScreen?(e.setRenderTarget(null),e.render(o,u)):(e.setRenderTarget(t),e.render(o,u),e.setRenderTarget(s),e.render(o,u)),i.color.setLocked(!1),i.depth.setLocked(!1),i.stencil.setLocked(!1),i.stencil.setFunc(a.EQUAL,1,4294967295),i.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),i.stencil.setLocked(!0)}},ge=1/1e3,$t=1e3,Kt=class{constructor(){this.startTime=performance.now(),this.previousTime=0,this.currentTime=0,this._delta=0,this._elapsed=0,this._fixedDelta=1e3/60,this.timescale=1,this.useFixedDelta=!1,this._autoReset=!1}get autoReset(){return this._autoReset}set autoReset(e){typeof document<"u"&&document.hidden!==void 0&&(e?document.addEventListener("visibilitychange",this):document.removeEventListener("visibilitychange",this),this._autoReset=e)}get delta(){return this._delta*ge}get fixedDelta(){return this._fixedDelta*ge}set fixedDelta(e){this._fixedDelta=e*$t}get elapsed(){return this._elapsed*ge}update(e){this.useFixedDelta?this._delta=this.fixedDelta:(this.previousTime=this.currentTime,this.currentTime=(e!==void 0?e:performance.now())-this.startTime,this._delta=this.currentTime-this.previousTime),this._delta*=this.timescale,this._elapsed+=this._delta}reset(){this._delta=0,this._elapsed=0,this.currentTime=performance.now()-this.startTime}getDelta(){return this.delta}getElapsed(){return this.elapsed}handleEvent(e){document.hidden||(this.currentTime=performance.now()-this.startTime)}dispose(){this.autoReset=!1}},qt=class{constructor(e=null,{depthBuffer:t=!0,stencilBuffer:s=!1,multisampling:r=0,frameBufferType:n}={}){this.renderer=null,this.inputBuffer=this.createBuffer(t,s,n,r),this.outputBuffer=this.inputBuffer.clone(),this.copyPass=new Vt,this.depthTexture=null,this.depthRenderTarget=null,this.passes=[],this.timer=new Kt,this.autoRenderToScreen=!0,this.setRenderer(e)}get multisampling(){return this.inputBuffer.samples}set multisampling(e){const t=this.inputBuffer,s=this.multisampling;s>0&&e>0?(this.inputBuffer.samples=e,this.outputBuffer.samples=e,this.inputBuffer.dispose(),this.outputBuffer.dispose()):s!==e&&(this.inputBuffer.dispose(),this.outputBuffer.dispose(),this.inputBuffer=this.createBuffer(t.depthBuffer,t.stencilBuffer,t.texture.type,e),this.outputBuffer=this.inputBuffer.clone())}getTimer(){return this.timer}getRenderer(){return this.renderer}setRenderer(e){if(this.renderer=e,e!==null){const t=e.getSize(new O),s=e.getContext().getContextAttributes().alpha,r=this.inputBuffer.texture.type;r===q&&e.outputColorSpace===L&&(this.inputBuffer.texture.colorSpace=L,this.outputBuffer.texture.colorSpace=L,this.inputBuffer.dispose(),this.outputBuffer.dispose()),e.autoClear=!1,this.setSize(t.width,t.height);for(const n of this.passes)n.initialize(e,s,r)}}replaceRenderer(e,t=!0){const s=this.renderer,r=s.domElement.parentNode;return this.setRenderer(e),t&&r!==null&&(r.removeChild(s.domElement),r.appendChild(e.domElement)),s}createDepthTexture(){const e=this.inputBuffer,t=new Rt;this.depthTexture=t,e.stencilBuffer?(t.format=Bt,t.type=_t):t.type=it;const s=t.clone();return s.name="EffectComposer.StableDepth",this.depthRenderTarget=new G(e.width,e.height,{depthBuffer:!0,stencilBuffer:e.stencilBuffer,depthTexture:s}),s}blitDepthBuffer(e){const t=this.renderer,s=this.depthRenderTarget,r=t.properties,n=t.getContext();t.setRenderTarget(s);const a=r.get(e).__webglFramebuffer,i=r.get(s).__webglFramebuffer,o=e.stencilBuffer?n.DEPTH_BUFFER_BIT|n.STENCIL_BUFFER_BIT:n.DEPTH_BUFFER_BIT;n.bindFramebuffer(n.READ_FRAMEBUFFER,a),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,i),n.blitFramebuffer(0,0,e.width,e.height,0,0,s.width,s.height,o,n.NEAREST),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),t.setRenderTarget(null)}deleteDepthTexture(){if(this.depthTexture!==null){this.depthTexture.dispose(),this.depthTexture=null,this.depthRenderTarget.dispose(),this.depthRenderTarget=null,this.inputBuffer.depthTexture=null,this.outputBuffer.depthTexture=null;for(const e of this.passes)e.setDepthTexture(null)}}createBuffer(e,t,s,r){const n=this.renderer,a=n===null?new O:n.getDrawingBufferSize(new O),i={minFilter:he,magFilter:he,stencilBuffer:t,depthBuffer:e,type:s},o=new G(a.width,a.height,i);return r>0&&(o.samples=r),s===q&&n!==null&&n.outputColorSpace===L&&(o.texture.colorSpace=L),o.texture.name="EffectComposer.Buffer",o.texture.generateMipmaps=!1,o}setMainScene(e){for(const t of this.passes)t.mainScene=e}setMainCamera(e){for(const t of this.passes)t.mainCamera=e}addPass(e,t){const s=this.passes,r=this.renderer,n=r.getDrawingBufferSize(new O),a=r.getContext().getContextAttributes().alpha,i=this.inputBuffer.texture.type;if(e.renderer=r,e.setSize(n.width,n.height),e.initialize(r,a,i),this.autoRenderToScreen&&(s.length>0&&(s[s.length-1].renderToScreen=!1),e.renderToScreen&&(this.autoRenderToScreen=!1)),t!==void 0?s.splice(t,0,e):s.push(e),this.autoRenderToScreen&&(s[s.length-1].renderToScreen=!0),e.needsDepthTexture||this.depthTexture!==null)if(this.depthTexture===null){const o=this.createDepthTexture();for(e of s)e.setDepthTexture(o)}else{const o=this.depthRenderTarget.depthTexture;e.setDepthTexture(o)}}removePass(e){const t=this.passes,s=t.indexOf(e);if(s!==-1&&t.splice(s,1).length>0){if(this.depthTexture!==null){const a=(o,u)=>o||u.needsDepthTexture;if(!t.reduce(a,!1)){const o=this.depthRenderTarget.depthTexture;e.getDepthTexture()===o&&e.setDepthTexture(null),this.deleteDepthTexture()}}this.autoRenderToScreen&&s===t.length&&(e.renderToScreen=!1,t.length>0&&(t[t.length-1].renderToScreen=!0))}}removeAllPasses(){const e=this.passes;this.deleteDepthTexture(),e.length>0&&(this.autoRenderToScreen&&(e[e.length-1].renderToScreen=!1),this.passes=[])}render(e){const t=this.renderer,s=this.copyPass;let r=this.inputBuffer,n=this.outputBuffer,a,i=!1;e===void 0&&(this.timer.update(),e=this.timer.getDelta());for(const o of this.passes)if(o.enabled){if(r.depthTexture=this.depthTexture,n.depthTexture=null,o.render(t,r,n,e,i),o.needsDepthBlit&&this.depthRenderTarget!==null&&this.blitDepthBuffer(r),o.needsSwap){if(i){s.renderToScreen=o.renderToScreen;const u=t.getContext(),c=t.state.buffers.stencil;c.setFunc(u.NOTEQUAL,1,4294967295),s.render(t,r,n,e,i),c.setFunc(u.EQUAL,1,4294967295)}a=r,r=n,n=a}o instanceof Wt?i=!0:o instanceof Gt&&(i=!1)}}setSize(e,t,s){const r=this.renderer,n=r.getSize(new O);(e===void 0||t===void 0)&&(e=n.width,t=n.height),(n.width!==e||n.height!==t)&&r.setSize(e,t,s);const a=r.getDrawingBufferSize(new O);this.inputBuffer.setSize(a.width,a.height),this.outputBuffer.setSize(a.width,a.height),this.depthRenderTarget!==null&&this.depthRenderTarget.setSize(a.width,a.height);for(const i of this.passes)i.setSize(a.width,a.height)}reset(){this.dispose(),this.autoRenderToScreen=!0}dispose(){for(const e of this.passes)e.dispose();this.passes=[],this.inputBuffer!==null&&this.inputBuffer.dispose(),this.outputBuffer!==null&&this.outputBuffer.dispose(),this.deleteDepthTexture(),this.copyPass.dispose(),this.timer.dispose(),k.fullscreenGeometry.dispose()}},K={NONE:0,DEPTH:1,CONVOLUTION:2},R={FRAGMENT_HEAD:"FRAGMENT_HEAD",FRAGMENT_MAIN_UV:"FRAGMENT_MAIN_UV",FRAGMENT_MAIN_IMAGE:"FRAGMENT_MAIN_IMAGE",VERTEX_HEAD:"VERTEX_HEAD",VERTEX_MAIN_SUPPORT:"VERTEX_MAIN_SUPPORT"},Xt=class{constructor(){this.shaderParts=new Map([[R.FRAGMENT_HEAD,null],[R.FRAGMENT_MAIN_UV,null],[R.FRAGMENT_MAIN_IMAGE,null],[R.VERTEX_HEAD,null],[R.VERTEX_MAIN_SUPPORT,null]]),this.defines=new Map,this.uniforms=new Map,this.blendModes=new Map,this.extensions=new Set,this.attributes=K.NONE,this.varyings=new Set,this.uvTransformation=!1,this.readDepth=!1,this.colorSpace=at}},xe=!1,Pe=class{constructor(e=null){this.originalMaterials=new Map,this.material=null,this.materials=null,this.materialsBackSide=null,this.materialsDoubleSide=null,this.materialsFlatShaded=null,this.materialsFlatShadedBackSide=null,this.materialsFlatShadedDoubleSide=null,this.setMaterial(e),this.meshCount=0,this.replaceMaterial=t=>{if(t.isMesh){let s;if(t.material.flatShading)switch(t.material.side){case ne:s=this.materialsFlatShadedDoubleSide;break;case ae:s=this.materialsFlatShadedBackSide;break;default:s=this.materialsFlatShaded;break}else switch(t.material.side){case ne:s=this.materialsDoubleSide;break;case ae:s=this.materialsBackSide;break;default:s=this.materials;break}this.originalMaterials.set(t,t.material),t.isSkinnedMesh?t.material=s[2]:t.isInstancedMesh?t.material=s[1]:t.material=s[0],++this.meshCount}}}cloneMaterial(e){if(!(e instanceof W))return e.clone();const t=e.uniforms,s=new Map;for(const n in t){const a=t[n].value;a.isRenderTargetTexture&&(t[n].value=null,s.set(n,a))}const r=e.clone();for(const n of s)t[n[0]].value=n[1],r.uniforms[n[0]].value=n[1];return r}setMaterial(e){if(this.disposeMaterials(),this.material=e,e!==null){const t=this.materials=[this.cloneMaterial(e),this.cloneMaterial(e),this.cloneMaterial(e)];for(const s of t)s.uniforms=Object.assign({},e.uniforms),s.side=Dt;t[2].skinning=!0,this.materialsBackSide=t.map(s=>{const r=this.cloneMaterial(s);return r.uniforms=Object.assign({},e.uniforms),r.side=ae,r}),this.materialsDoubleSide=t.map(s=>{const r=this.cloneMaterial(s);return r.uniforms=Object.assign({},e.uniforms),r.side=ne,r}),this.materialsFlatShaded=t.map(s=>{const r=this.cloneMaterial(s);return r.uniforms=Object.assign({},e.uniforms),r.flatShading=!0,r}),this.materialsFlatShadedBackSide=t.map(s=>{const r=this.cloneMaterial(s);return r.uniforms=Object.assign({},e.uniforms),r.flatShading=!0,r.side=ae,r}),this.materialsFlatShadedDoubleSide=t.map(s=>{const r=this.cloneMaterial(s);return r.uniforms=Object.assign({},e.uniforms),r.flatShading=!0,r.side=ne,r})}}render(e,t,s){const r=e.shadowMap.enabled;if(e.shadowMap.enabled=!1,xe){const n=this.originalMaterials;this.meshCount=0,t.traverse(this.replaceMaterial),e.render(t,s);for(const a of n)a[0].material=a[1];this.meshCount!==n.size&&n.clear()}else{const n=t.overrideMaterial;t.overrideMaterial=this.material,e.render(t,s),t.overrideMaterial=n}e.shadowMap.enabled=r}disposeMaterials(){if(this.material!==null){const e=this.materials.concat(this.materialsBackSide).concat(this.materialsDoubleSide).concat(this.materialsFlatShaded).concat(this.materialsFlatShadedBackSide).concat(this.materialsFlatShadedDoubleSide);for(const t of e)t.dispose()}}dispose(){this.originalMaterials.clear(),this.disposeMaterials()}static get workaroundEnabled(){return xe}static set workaroundEnabled(e){xe=e}},V=-1,F=class extends ye{constructor(e=null,t=V,s=V,r=1){super(),e!==null&&this.addEventListener("change",()=>e.setSize(this.baseSize.width,this.baseSize.height)),this.baseSize=new O(1,1),this.preferredSize=new O(t,s),this.target=this.preferredSize,this.s=r,this.effectiveSize=new O,this.addEventListener("change",()=>this.updateEffectiveSize()),this.updateEffectiveSize()}updateEffectiveSize(){const e=this.baseSize,t=this.preferredSize,s=this.effectiveSize,r=this.scale;t.width!==V?s.width=t.width:t.height!==V?s.width=Math.round(t.height*(e.width/Math.max(e.height,1))):s.width=Math.round(e.width*r),t.height!==V?s.height=t.height:t.width!==V?s.height=Math.round(t.width/Math.max(e.width/Math.max(e.height,1),1)):s.height=Math.round(e.height*r)}get width(){return this.effectiveSize.width}set width(e){this.preferredWidth=e}get height(){return this.effectiveSize.height}set height(e){this.preferredHeight=e}getWidth(){return this.width}getHeight(){return this.height}get scale(){return this.s}set scale(e){this.s!==e&&(this.s=e,this.preferredSize.setScalar(V),this.dispatchEvent({type:"change"}))}getScale(){return this.scale}setScale(e){this.scale=e}get baseWidth(){return this.baseSize.width}set baseWidth(e){this.baseSize.width!==e&&(this.baseSize.width=e,this.dispatchEvent({type:"change"}))}getBaseWidth(){return this.baseWidth}setBaseWidth(e){this.baseWidth=e}get baseHeight(){return this.baseSize.height}set baseHeight(e){this.baseSize.height!==e&&(this.baseSize.height=e,this.dispatchEvent({type:"change"}))}getBaseHeight(){return this.baseHeight}setBaseHeight(e){this.baseHeight=e}setBaseSize(e,t){(this.baseSize.width!==e||this.baseSize.height!==t)&&(this.baseSize.set(e,t),this.dispatchEvent({type:"change"}))}get preferredWidth(){return this.preferredSize.width}set preferredWidth(e){this.preferredSize.width!==e&&(this.preferredSize.width=e,this.dispatchEvent({type:"change"}))}getPreferredWidth(){return this.preferredWidth}setPreferredWidth(e){this.preferredWidth=e}get preferredHeight(){return this.preferredSize.height}set preferredHeight(e){this.preferredSize.height!==e&&(this.preferredSize.height=e,this.dispatchEvent({type:"change"}))}getPreferredHeight(){return this.preferredHeight}setPreferredHeight(e){this.preferredHeight=e}setPreferredSize(e,t){(this.preferredSize.width!==e||this.preferredSize.height!==t)&&(this.preferredSize.set(e,t),this.dispatchEvent({type:"change"}))}copy(e){this.s=e.scale,this.baseSize.set(e.baseWidth,e.baseHeight),this.preferredSize.set(e.preferredWidth,e.preferredHeight),this.dispatchEvent({type:"change"})}static get AUTO_SIZE(){return V}},E={ADD:0,ALPHA:1,AVERAGE:2,COLOR:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,DIVIDE:8,DST:9,EXCLUSION:10,HARD_LIGHT:11,HARD_MIX:12,HUE:13,INVERT:14,INVERT_RGB:15,LIGHTEN:16,LINEAR_BURN:17,LINEAR_DODGE:18,LINEAR_LIGHT:19,LUMINOSITY:20,MULTIPLY:21,NEGATION:22,NORMAL:23,OVERLAY:24,PIN_LIGHT:25,REFLECT:26,SATURATION:27,SCREEN:28,SOFT_LIGHT:29,SRC:30,SUBTRACT:31,VIVID_LIGHT:32},Yt="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Qt="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}",Zt="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Jt="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",es="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ts="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ss="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",rs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ns="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",is="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",as="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",os="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ls="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",cs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",us="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ds="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",hs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",fs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ps="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ms="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",vs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",gs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",xs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}",bs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ws="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ss="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Es="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ts="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ys="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ms="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}",Rs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Bs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",_s=new Map([[E.ADD,Yt],[E.ALPHA,Qt],[E.AVERAGE,Zt],[E.COLOR,Jt],[E.COLOR_BURN,es],[E.COLOR_DODGE,ts],[E.DARKEN,ss],[E.DIFFERENCE,rs],[E.DIVIDE,ns],[E.DST,null],[E.EXCLUSION,is],[E.HARD_LIGHT,as],[E.HARD_MIX,os],[E.HUE,ls],[E.INVERT,cs],[E.INVERT_RGB,us],[E.LIGHTEN,ds],[E.LINEAR_BURN,hs],[E.LINEAR_DODGE,fs],[E.LINEAR_LIGHT,ps],[E.LUMINOSITY,ms],[E.MULTIPLY,vs],[E.NEGATION,gs],[E.NORMAL,xs],[E.OVERLAY,bs],[E.PIN_LIGHT,ws],[E.REFLECT,Ss],[E.SATURATION,Es],[E.SCREEN,Ts],[E.SOFT_LIGHT,ys],[E.SRC,Ms],[E.SUBTRACT,Rs],[E.VIVID_LIGHT,Bs]]),Cs=class extends ye{constructor(e,t=1){super(),this._blendFunction=e,this.opacity=new T(t)}getOpacity(){return this.opacity.value}setOpacity(e){this.opacity.value=e}get blendFunction(){return this._blendFunction}set blendFunction(e){this._blendFunction=e,this.dispatchEvent({type:"change"})}getBlendFunction(){return this.blendFunction}setBlendFunction(e){this.blendFunction=e}getShaderCode(){return _s.get(this.blendFunction)}},pe=class extends ye{constructor(e,t,{attributes:s=K.NONE,blendFunction:r=E.NORMAL,defines:n=new Map,uniforms:a=new Map,extensions:i=null,vertexShader:o=null}={}){super(),this.name=e,this.renderer=null,this.attributes=s,this.fragmentShader=t,this.vertexShader=o,this.defines=n,this.uniforms=a,this.extensions=i,this.blendMode=new Cs(r),this.blendMode.addEventListener("change",u=>this.setChanged()),this._inputColorSpace=at,this._outputColorSpace=ot}get inputColorSpace(){return this._inputColorSpace}set inputColorSpace(e){this._inputColorSpace=e,this.setChanged()}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e,this.setChanged()}set mainScene(e){}set mainCamera(e){}getName(){return this.name}setRenderer(e){this.renderer=e}getDefines(){return this.defines}getUniforms(){return this.uniforms}getExtensions(){return this.extensions}getBlendMode(){return this.blendMode}getAttributes(){return this.attributes}setAttributes(e){this.attributes=e,this.setChanged()}getFragmentShader(){return this.fragmentShader}setFragmentShader(e){this.fragmentShader=e,this.setChanged()}getVertexShader(){return this.vertexShader}setVertexShader(e){this.vertexShader=e,this.setChanged()}setChanged(){this.dispatchEvent({type:"change"})}setDepthTexture(e,t=J){}update(e,t,s){}setSize(e,t){}initialize(e,t,s){}dispose(){for(const e of Object.keys(this)){const t=this[e];(t instanceof G||t instanceof lt||t instanceof ct||t instanceof k)&&this[e].dispose()}}},Me={MEDIUM:2,LARGE:3},Us=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec4 sum=texture2D(inputBuffer,vUv0);sum+=texture2D(inputBuffer,vUv1);sum+=texture2D(inputBuffer,vUv2);sum+=texture2D(inputBuffer,vUv3);gl_FragColor=sum*0.25;
#include <colorspace_fragment>
}`,Ps="uniform vec4 texelSize;uniform float kernel;uniform float scale;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vec2 dUv=(texelSize.xy*vec2(kernel)+texelSize.zw)*scale;vUv0=vec2(uv.x-dUv.x,uv.y+dUv.y);vUv1=vec2(uv.x+dUv.x,uv.y+dUv.y);vUv2=vec2(uv.x+dUv.x,uv.y-dUv.y);vUv3=vec2(uv.x-dUv.x,uv.y-dUv.y);gl_Position=vec4(position.xy,1.0,1.0);}",Ds=[new Float32Array([0,0]),new Float32Array([0,1,1]),new Float32Array([0,1,1,2]),new Float32Array([0,1,2,2,3]),new Float32Array([0,1,2,3,4,4,5]),new Float32Array([0,1,2,3,4,5,7,8,9,10])],As=class extends W{constructor(e=new Ce){super({name:"KawaseBlurMaterial",uniforms:{inputBuffer:new T(null),texelSize:new T(new Ce),scale:new T(1),kernel:new T(0)},blending:X,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Us,vertexShader:Ps}),this.setTexelSize(e.x,e.y),this.kernelSize=Me.MEDIUM}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setInputBuffer(e){this.inputBuffer=e}get kernelSequence(){return Ds[this.kernelSize]}get scale(){return this.uniforms.scale.value}set scale(e){this.uniforms.scale.value=e}getScale(){return this.uniforms.scale.value}setScale(e){this.uniforms.scale.value=e}getKernel(){return null}get kernel(){return this.uniforms.kernel.value}set kernel(e){this.uniforms.kernel.value=e}setKernel(e){this.kernel=e}setTexelSize(e,t){this.uniforms.texelSize.value.set(e,t,e*.5,t*.5)}setSize(e,t){const s=1/e,r=1/t;this.uniforms.texelSize.value.set(s,r,s*.5,r*.5)}},Is=class extends k{constructor({kernelSize:e=Me.MEDIUM,resolutionScale:t=.5,width:s=F.AUTO_SIZE,height:r=F.AUTO_SIZE,resolutionX:n=s,resolutionY:a=r}={}){super("KawaseBlurPass"),this.renderTargetA=new G(1,1,{depthBuffer:!1}),this.renderTargetA.texture.name="Blur.Target.A",this.renderTargetB=this.renderTargetA.clone(),this.renderTargetB.texture.name="Blur.Target.B";const i=this.resolution=new F(this,n,a,t);i.addEventListener("change",o=>this.setSize(i.baseWidth,i.baseHeight)),this._blurMaterial=new As,this._blurMaterial.kernelSize=e,this.copyMaterial=new ft}getResolution(){return this.resolution}get blurMaterial(){return this._blurMaterial}set blurMaterial(e){this._blurMaterial=e}get dithering(){return this.copyMaterial.dithering}set dithering(e){this.copyMaterial.dithering=e}get kernelSize(){return this.blurMaterial.kernelSize}set kernelSize(e){this.blurMaterial.kernelSize=e}get width(){return this.resolution.width}set width(e){this.resolution.preferredWidth=e}get height(){return this.resolution.height}set height(e){this.resolution.preferredHeight=e}get scale(){return this.blurMaterial.scale}set scale(e){this.blurMaterial.scale=e}getScale(){return this.blurMaterial.scale}setScale(e){this.blurMaterial.scale=e}getKernelSize(){return this.kernelSize}setKernelSize(e){this.kernelSize=e}getResolutionScale(){return this.resolution.scale}setResolutionScale(e){this.resolution.scale=e}render(e,t,s,r,n){const a=this.scene,i=this.camera,o=this.renderTargetA,u=this.renderTargetB,c=this.blurMaterial,h=c.kernelSequence;let d=t;this.fullscreenMaterial=c;for(let m=0,f=h.length;m<f;++m){const v=(m&1)===0?o:u;c.kernel=h[m],c.inputBuffer=d.texture,e.setRenderTarget(v),e.render(a,i),d=v}this.fullscreenMaterial=this.copyMaterial,this.copyMaterial.inputBuffer=d.texture,e.setRenderTarget(this.renderToScreen?null:s),e.render(a,i)}setSize(e,t){const s=this.resolution;s.setBaseSize(e,t);const r=s.width,n=s.height;this.renderTargetA.setSize(r,n),this.renderTargetB.setSize(r,n),this.blurMaterial.setSize(e,t)}initialize(e,t,s){s!==void 0&&(this.renderTargetA.texture.type=s,this.renderTargetB.texture.type=s,s!==q?(this.blurMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1",this.copyMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1"):e!==null&&e.outputColorSpace===L&&(this.renderTargetA.texture.colorSpace=L,this.renderTargetB.texture.colorSpace=L))}static get AUTO_SIZE(){return F.AUTO_SIZE}},Ns=`#include <common>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#ifdef RANGE
uniform vec2 range;
#elif defined(THRESHOLD)
uniform float threshold;uniform float smoothing;
#endif
varying vec2 vUv;void main(){vec4 texel=texture2D(inputBuffer,vUv);float l=luminance(texel.rgb);float mask=1.0;
#ifdef RANGE
float low=step(range.x,l);float high=step(l,range.y);mask=low*high;
#elif defined(THRESHOLD)
mask=smoothstep(threshold,threshold+smoothing,l);
#endif
#ifdef COLOR
gl_FragColor=texel*mask;
#else
gl_FragColor=vec4(l*mask);
#endif
}`,Os=class extends W{constructor(e=!1,t=null){super({name:"LuminanceMaterial",defines:{THREE_REVISION:ut.replace(/\D+/g,"")},uniforms:{inputBuffer:new T(null),threshold:new T(0),smoothing:new T(1),range:new T(null)},blending:X,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Ns,vertexShader:ht}),this.colorOutput=e,this.luminanceRange=t}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setInputBuffer(e){this.uniforms.inputBuffer.value=e}get threshold(){return this.uniforms.threshold.value}set threshold(e){this.smoothing>0||e>0?this.defines.THRESHOLD="1":delete this.defines.THRESHOLD,this.uniforms.threshold.value=e}getThreshold(){return this.threshold}setThreshold(e){this.threshold=e}get smoothing(){return this.uniforms.smoothing.value}set smoothing(e){this.threshold>0||e>0?this.defines.THRESHOLD="1":delete this.defines.THRESHOLD,this.uniforms.smoothing.value=e}getSmoothingFactor(){return this.smoothing}setSmoothingFactor(e){this.smoothing=e}get useThreshold(){return this.threshold>0||this.smoothing>0}set useThreshold(e){}get colorOutput(){return this.defines.COLOR!==void 0}set colorOutput(e){e?this.defines.COLOR="1":delete this.defines.COLOR,this.needsUpdate=!0}isColorOutputEnabled(e){return this.colorOutput}setColorOutputEnabled(e){this.colorOutput=e}get useRange(){return this.luminanceRange!==null}set useRange(e){this.luminanceRange=null}get luminanceRange(){return this.uniforms.range.value}set luminanceRange(e){e!==null?this.defines.RANGE="1":delete this.defines.RANGE,this.uniforms.range.value=e,this.needsUpdate=!0}getLuminanceRange(){return this.luminanceRange}setLuminanceRange(e){this.luminanceRange=e}},Ls=class extends k{constructor({renderTarget:e,luminanceRange:t,colorOutput:s,resolutionScale:r=1,width:n=F.AUTO_SIZE,height:a=F.AUTO_SIZE,resolutionX:i=n,resolutionY:o=a}={}){super("LuminancePass"),this.fullscreenMaterial=new Os(s,t),this.needsSwap=!1,this.renderTarget=e,this.renderTarget===void 0&&(this.renderTarget=new G(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="LuminancePass.Target");const u=this.resolution=new F(this,i,o,r);u.addEventListener("change",c=>this.setSize(u.baseWidth,u.baseHeight))}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}render(e,t,s,r,n){const a=this.fullscreenMaterial;a.inputBuffer=t.texture,e.setRenderTarget(this.renderToScreen?null:this.renderTarget),e.render(this.scene,this.camera)}setSize(e,t){const s=this.resolution;s.setBaseSize(e,t),this.renderTarget.setSize(s.width,s.height)}initialize(e,t,s){s!==void 0&&s!==q&&(this.renderTarget.texture.type=s,this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}},Fs=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#define WEIGHT_INNER 0.125
#define WEIGHT_OUTER 0.05556
varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;float clampToBorder(const in vec2 uv){return float(uv.s>=0.0&&uv.s<=1.0&&uv.t>=0.0&&uv.t<=1.0);}void main(){vec4 c=vec4(0.0);vec4 w=WEIGHT_INNER*vec4(clampToBorder(vUv00),clampToBorder(vUv01),clampToBorder(vUv02),clampToBorder(vUv03));c+=w.x*texture2D(inputBuffer,vUv00);c+=w.y*texture2D(inputBuffer,vUv01);c+=w.z*texture2D(inputBuffer,vUv02);c+=w.w*texture2D(inputBuffer,vUv03);w=WEIGHT_OUTER*vec4(clampToBorder(vUv04),clampToBorder(vUv05),clampToBorder(vUv06),clampToBorder(vUv07));c+=w.x*texture2D(inputBuffer,vUv04);c+=w.y*texture2D(inputBuffer,vUv05);c+=w.z*texture2D(inputBuffer,vUv06);c+=w.w*texture2D(inputBuffer,vUv07);w=WEIGHT_OUTER*vec4(clampToBorder(vUv08),clampToBorder(vUv09),clampToBorder(vUv10),clampToBorder(vUv11));c+=w.x*texture2D(inputBuffer,vUv08);c+=w.y*texture2D(inputBuffer,vUv09);c+=w.z*texture2D(inputBuffer,vUv10);c+=w.w*texture2D(inputBuffer,vUv11);c+=WEIGHT_OUTER*texture2D(inputBuffer,vUv);gl_FragColor=c;
#include <colorspace_fragment>
}`,ks="uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;void main(){vUv=position.xy*0.5+0.5;vUv00=vUv+texelSize*vec2(-1.0,1.0);vUv01=vUv+texelSize*vec2(1.0,1.0);vUv02=vUv+texelSize*vec2(-1.0,-1.0);vUv03=vUv+texelSize*vec2(1.0,-1.0);vUv04=vUv+texelSize*vec2(-2.0,2.0);vUv05=vUv+texelSize*vec2(0.0,2.0);vUv06=vUv+texelSize*vec2(2.0,2.0);vUv07=vUv+texelSize*vec2(-2.0,0.0);vUv08=vUv+texelSize*vec2(2.0,0.0);vUv09=vUv+texelSize*vec2(-2.0,-2.0);vUv10=vUv+texelSize*vec2(0.0,-2.0);vUv11=vUv+texelSize*vec2(2.0,-2.0);gl_Position=vec4(position.xy,1.0,1.0);}",zs=class extends W{constructor(){super({name:"DownsamplingMaterial",uniforms:{inputBuffer:new T(null),texelSize:new T(new O)},blending:X,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Fs,vertexShader:ks})}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setSize(e,t){this.uniforms.texelSize.value.set(1/e,1/t)}},Hs=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;uniform mediump sampler2D supportBuffer;
#else
uniform lowp sampler2D inputBuffer;uniform lowp sampler2D supportBuffer;
#endif
uniform float radius;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vec4 c=vec4(0.0);c+=texture2D(inputBuffer,vUv0)*0.0625;c+=texture2D(inputBuffer,vUv1)*0.125;c+=texture2D(inputBuffer,vUv2)*0.0625;c+=texture2D(inputBuffer,vUv3)*0.125;c+=texture2D(inputBuffer,vUv)*0.25;c+=texture2D(inputBuffer,vUv4)*0.125;c+=texture2D(inputBuffer,vUv5)*0.0625;c+=texture2D(inputBuffer,vUv6)*0.125;c+=texture2D(inputBuffer,vUv7)*0.0625;vec4 baseColor=texture2D(supportBuffer,vUv);gl_FragColor=mix(baseColor,c,radius);
#include <colorspace_fragment>
}`,Gs="uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,1.0);vUv1=vUv+texelSize*vec2(0.0,1.0);vUv2=vUv+texelSize*vec2(1.0,1.0);vUv3=vUv+texelSize*vec2(-1.0,0.0);vUv4=vUv+texelSize*vec2(1.0,0.0);vUv5=vUv+texelSize*vec2(-1.0,-1.0);vUv6=vUv+texelSize*vec2(0.0,-1.0);vUv7=vUv+texelSize*vec2(1.0,-1.0);gl_Position=vec4(position.xy,1.0,1.0);}",js=class extends W{constructor(){super({name:"UpsamplingMaterial",uniforms:{inputBuffer:new T(null),supportBuffer:new T(null),texelSize:new T(new O),radius:new T(.85)},blending:X,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Hs,vertexShader:Gs})}set inputBuffer(e){this.uniforms.inputBuffer.value=e}set supportBuffer(e){this.uniforms.supportBuffer.value=e}get radius(){return this.uniforms.radius.value}set radius(e){this.uniforms.radius.value=e}setSize(e,t){this.uniforms.texelSize.value.set(1/e,1/t)}},Vs=class extends k{constructor(){super("MipmapBlurPass"),this.needsSwap=!1,this.renderTarget=new G(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="Upsampling.Mipmap0",this.downsamplingMipmaps=[],this.upsamplingMipmaps=[],this.downsamplingMaterial=new zs,this.upsamplingMaterial=new js,this.resolution=new O}get texture(){return this.renderTarget.texture}get levels(){return this.downsamplingMipmaps.length}set levels(e){if(this.levels!==e){const t=this.renderTarget;this.dispose(),this.downsamplingMipmaps=[],this.upsamplingMipmaps=[];for(let s=0;s<e;++s){const r=t.clone();r.texture.name="Downsampling.Mipmap"+s,this.downsamplingMipmaps.push(r)}this.upsamplingMipmaps.push(t);for(let s=1,r=e-1;s<r;++s){const n=t.clone();n.texture.name="Upsampling.Mipmap"+s,this.upsamplingMipmaps.push(n)}this.setSize(this.resolution.x,this.resolution.y)}}get radius(){return this.upsamplingMaterial.radius}set radius(e){this.upsamplingMaterial.radius=e}render(e,t,s,r,n){const{scene:a,camera:i}=this,{downsamplingMaterial:o,upsamplingMaterial:u}=this,{downsamplingMipmaps:c,upsamplingMipmaps:h}=this;let d=t;this.fullscreenMaterial=o;for(let m=0,f=c.length;m<f;++m){const v=c[m];o.setSize(d.width,d.height),o.inputBuffer=d.texture,e.setRenderTarget(v),e.render(a,i),d=v}this.fullscreenMaterial=u;for(let m=h.length-1;m>=0;--m){const f=h[m];u.setSize(d.width,d.height),u.inputBuffer=d.texture,u.supportBuffer=c[m].texture,e.setRenderTarget(f),e.render(a,i),d=f}}setSize(e,t){const s=this.resolution;s.set(e,t);let r=s.width,n=s.height;for(let a=0,i=this.downsamplingMipmaps.length;a<i;++a)r=Math.round(r*.5),n=Math.round(n*.5),this.downsamplingMipmaps[a].setSize(r,n),a<this.upsamplingMipmaps.length&&this.upsamplingMipmaps[a].setSize(r,n)}initialize(e,t,s){if(s!==void 0){const r=this.downsamplingMipmaps.concat(this.upsamplingMipmaps);for(const n of r)n.texture.type=s;if(s!==q)this.downsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1",this.upsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1";else if(e!==null&&e.outputColorSpace===L)for(const n of r)n.texture.colorSpace=L}}dispose(){super.dispose();for(const e of this.downsamplingMipmaps.concat(this.upsamplingMipmaps))e.dispose()}},Ws=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D map;
#else
uniform lowp sampler2D map;
#endif
uniform float intensity;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){outputColor=texture2D(map,uv)*intensity;}`,$s=class extends pe{constructor({blendFunction:e=E.SCREEN,luminanceThreshold:t=1,luminanceSmoothing:s=.03,mipmapBlur:r=!0,intensity:n=1,radius:a=.85,levels:i=8,kernelSize:o=Me.LARGE,resolutionScale:u=.5,width:c=F.AUTO_SIZE,height:h=F.AUTO_SIZE,resolutionX:d=c,resolutionY:m=h}={}){super("BloomEffect",Ws,{blendFunction:e,uniforms:new Map([["map",new T(null)],["intensity",new T(n)]])}),this.renderTarget=new G(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="Bloom.Target",this.blurPass=new Is({kernelSize:o}),this.luminancePass=new Ls({colorOutput:!0}),this.luminanceMaterial.threshold=t,this.luminanceMaterial.smoothing=s,this.mipmapBlurPass=new Vs,this.mipmapBlurPass.enabled=r,this.mipmapBlurPass.radius=a,this.mipmapBlurPass.levels=i,this.uniforms.get("map").value=r?this.mipmapBlurPass.texture:this.renderTarget.texture;const f=this.resolution=new F(this,d,m,u);f.addEventListener("change",v=>this.setSize(f.baseWidth,f.baseHeight))}get texture(){return this.mipmapBlurPass.enabled?this.mipmapBlurPass.texture:this.renderTarget.texture}getTexture(){return this.texture}getResolution(){return this.resolution}getBlurPass(){return this.blurPass}getLuminancePass(){return this.luminancePass}get luminanceMaterial(){return this.luminancePass.fullscreenMaterial}getLuminanceMaterial(){return this.luminancePass.fullscreenMaterial}get width(){return this.resolution.width}set width(e){this.resolution.preferredWidth=e}get height(){return this.resolution.height}set height(e){this.resolution.preferredHeight=e}get dithering(){return this.blurPass.dithering}set dithering(e){this.blurPass.dithering=e}get kernelSize(){return this.blurPass.kernelSize}set kernelSize(e){this.blurPass.kernelSize=e}get distinction(){return console.warn(this.name,"distinction was removed"),1}set distinction(e){console.warn(this.name,"distinction was removed")}get intensity(){return this.uniforms.get("intensity").value}set intensity(e){this.uniforms.get("intensity").value=e}getIntensity(){return this.intensity}setIntensity(e){this.intensity=e}getResolutionScale(){return this.resolution.scale}setResolutionScale(e){this.resolution.scale=e}update(e,t,s){const r=this.renderTarget,n=this.luminancePass;n.enabled?(n.render(e,t),this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(e,n.renderTarget):this.blurPass.render(e,n.renderTarget,r)):this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(e,t):this.blurPass.render(e,t,r)}setSize(e,t){const s=this.resolution;s.setBaseSize(e,t),this.renderTarget.setSize(s.width,s.height),this.blurPass.resolution.copy(s),this.luminancePass.setSize(e,t),this.mipmapBlurPass.setSize(e,t)}initialize(e,t,s){this.blurPass.initialize(e,t,s),this.luminancePass.initialize(e,t,s),this.mipmapBlurPass.initialize(e,t,s),s!==void 0&&(this.renderTarget.texture.type=s,e!==null&&e.outputColorSpace===L&&(this.renderTarget.texture.colorSpace=L))}},mt=class extends k{constructor(e,t,s=null){super("RenderPass",e,t),this.needsSwap=!1,this.needsDepthBlit=!0,this.clearPass=new pt,this.overrideMaterialManager=s===null?null:new Pe(s),this.ignoreBackground=!1,this.skipShadowMapUpdate=!1,this.selection=null}set mainScene(e){this.scene=e}set mainCamera(e){this.camera=e}get renderToScreen(){return super.renderToScreen}set renderToScreen(e){super.renderToScreen=e,this.clearPass.renderToScreen=e}get overrideMaterial(){const e=this.overrideMaterialManager;return e!==null?e.material:null}set overrideMaterial(e){const t=this.overrideMaterialManager;e!==null?t!==null?t.setMaterial(e):this.overrideMaterialManager=new Pe(e):t!==null&&(t.dispose(),this.overrideMaterialManager=null)}getOverrideMaterial(){return this.overrideMaterial}setOverrideMaterial(e){this.overrideMaterial=e}get clear(){return this.clearPass.enabled}set clear(e){this.clearPass.enabled=e}getSelection(){return this.selection}setSelection(e){this.selection=e}isBackgroundDisabled(){return this.ignoreBackground}setBackgroundDisabled(e){this.ignoreBackground=e}isShadowMapDisabled(){return this.skipShadowMapUpdate}setShadowMapDisabled(e){this.skipShadowMapUpdate=e}getClearPass(){return this.clearPass}render(e,t,s,r,n){const a=this.scene,i=this.camera,o=this.selection,u=i.layers.mask,c=a.background,h=e.shadowMap.autoUpdate,d=this.renderToScreen?null:t;o!==null&&i.layers.set(o.getLayer()),this.skipShadowMapUpdate&&(e.shadowMap.autoUpdate=!1),(this.ignoreBackground||this.clearPass.overrideClearColor!==null)&&(a.background=null),this.clearPass.enabled&&this.clearPass.render(e,t),e.setRenderTarget(d),this.overrideMaterialManager!==null?this.overrideMaterialManager.render(e,a,i):e.render(a,i),i.layers.mask=u,a.background=c,e.shadowMap.autoUpdate=h}},te={DEFAULT:0,ESKIL:1},Ks=`#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
#ifdef DOWNSAMPLE_NORMALS
uniform lowp sampler2D normalBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}int findBestDepth(const in float samples[4]){float c=(samples[0]+samples[1]+samples[2]+samples[3])*0.25;float distances[4];distances[0]=abs(c-samples[0]);distances[1]=abs(c-samples[1]);distances[2]=abs(c-samples[2]);distances[3]=abs(c-samples[3]);float maxDistance=max(max(distances[0],distances[1]),max(distances[2],distances[3]));int remaining[3];int rejected[3];int i,j,k;for(i=0,j=0,k=0;i<4;++i){if(distances[i]<maxDistance){remaining[j++]=i;}else{rejected[k++]=i;}}for(;j<3;++j){remaining[j]=rejected[--k];}vec3 s=vec3(samples[remaining[0]],samples[remaining[1]],samples[remaining[2]]);c=(s.x+s.y+s.z)/3.0;distances[0]=abs(c-s.x);distances[1]=abs(c-s.y);distances[2]=abs(c-s.z);float minDistance=min(distances[0],min(distances[1],distances[2]));for(i=0;i<3;++i){if(distances[i]==minDistance){break;}}return remaining[i];}void main(){float d[4];d[0]=readDepth(vUv0);d[1]=readDepth(vUv1);d[2]=readDepth(vUv2);d[3]=readDepth(vUv3);int index=findBestDepth(d);
#ifdef DOWNSAMPLE_NORMALS
vec3 n[4];n[0]=texture2D(normalBuffer,vUv0).rgb;n[1]=texture2D(normalBuffer,vUv1).rgb;n[2]=texture2D(normalBuffer,vUv2).rgb;n[3]=texture2D(normalBuffer,vUv3).rgb;
#else
vec3 n[4];n[0]=vec3(0.0);n[1]=vec3(0.0);n[2]=vec3(0.0);n[3]=vec3(0.0);
#endif
gl_FragColor=vec4(n[index],d[index]);}`,qs="uniform vec2 texelSize;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vUv0=uv;vUv1=vec2(uv.x,uv.y+texelSize.y);vUv2=vec2(uv.x+texelSize.x,uv.y);vUv3=uv+texelSize;gl_Position=vec4(position.xy,1.0,1.0);}",Xs=class extends W{constructor(){super({name:"DepthDownsamplingMaterial",defines:{DEPTH_PACKING:"0"},uniforms:{depthBuffer:new T(null),normalBuffer:new T(null),texelSize:new T(new O)},blending:X,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Ks,vertexShader:qs})}set depthBuffer(e){this.uniforms.depthBuffer.value=e}set depthPacking(e){this.defines.DEPTH_PACKING=e.toFixed(0),this.needsUpdate=!0}setDepthBuffer(e,t=J){this.depthBuffer=e,this.depthPacking=t}set normalBuffer(e){this.uniforms.normalBuffer.value=e,e!==null?this.defines.DOWNSAMPLE_NORMALS="1":delete this.defines.DOWNSAMPLE_NORMALS,this.needsUpdate=!0}setNormalBuffer(e){this.normalBuffer=e}setTexelSize(e,t){this.uniforms.texelSize.value.set(e,t)}setSize(e,t){this.uniforms.texelSize.value.set(1/e,1/t)}},Ys=class extends k{constructor({normalBuffer:e=null,resolutionScale:t=.5,width:s=F.AUTO_SIZE,height:r=F.AUTO_SIZE,resolutionX:n=s,resolutionY:a=r}={}){super("DepthDownsamplingPass");const i=new Xs;i.normalBuffer=e,this.fullscreenMaterial=i,this.needsDepthTexture=!0,this.needsSwap=!1,this.renderTarget=new G(1,1,{minFilter:fe,magFilter:fe,depthBuffer:!1,type:it}),this.renderTarget.texture.name="DepthDownsamplingPass.Target",this.renderTarget.texture.generateMipmaps=!1;const o=this.resolution=new F(this,n,a,t);o.addEventListener("change",u=>this.setSize(o.baseWidth,o.baseHeight))}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}setDepthTexture(e,t=J){this.fullscreenMaterial.depthBuffer=e,this.fullscreenMaterial.depthPacking=t}render(e,t,s,r,n){e.setRenderTarget(this.renderToScreen?null:this.renderTarget),e.render(this.scene,this.camera)}setSize(e,t){const s=this.resolution;s.setBaseSize(e,t),this.renderTarget.setSize(s.width,s.height),this.fullscreenMaterial.setSize(e,t)}initialize(e,t,s){const r=e.getContext();if(!(r.getExtension("EXT_color_buffer_float")||r.getExtension("EXT_color_buffer_half_float")))throw new Error("Rendering to float texture is not supported.")}},Qs=`uniform float offset;uniform float darkness;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){const vec2 center=vec2(0.5);vec3 color=inputColor.rgb;
#if VIGNETTE_TECHNIQUE == 0
float d=distance(uv,center);color*=smoothstep(0.8,offset*0.799,d*(darkness+offset));
#else
vec2 coord=(uv-center)*vec2(offset);color=mix(color,vec3(1.0-darkness),dot(coord,coord));
#endif
outputColor=vec4(color,inputColor.a);}`,Zs=class extends pe{constructor({blendFunction:e,eskil:t=!1,technique:s=t?te.ESKIL:te.DEFAULT,offset:r=.5,darkness:n=.5}={}){super("VignetteEffect",Qs,{blendFunction:e,defines:new Map([["VIGNETTE_TECHNIQUE",s.toFixed(0)]]),uniforms:new Map([["offset",new T(r)],["darkness",new T(n)]])})}get technique(){return Number(this.defines.get("VIGNETTE_TECHNIQUE"))}set technique(e){this.technique!==e&&(this.defines.set("VIGNETTE_TECHNIQUE",e.toFixed(0)),this.setChanged())}get eskil(){return this.technique===te.ESKIL}set eskil(e){this.technique=e?te.ESKIL:te.DEFAULT}getTechnique(){return this.technique}setTechnique(e){this.technique=e}get offset(){return this.uniforms.get("offset").value}set offset(e){this.uniforms.get("offset").value=e}getOffset(){return this.offset}setOffset(e){this.offset=e}get darkness(){return this.uniforms.get("darkness").value}set darkness(e){this.uniforms.get("darkness").value=e}getDarkness(){return this.darkness}setDarkness(e){this.darkness=e}},Js=`#include <common>
#include <packing>
#include <dithering_pars_fragment>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#if DEPTH_PACKING == 3201
uniform lowp sampler2D depthBuffer;
#elif defined(GL_FRAGMENT_PRECISION_HIGH)
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;vec4 sRGBToLinear(const in vec4 value){return vec4(mix(pow(value.rgb*0.9478672986+vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);}float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
float depth=unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
float depth=texture2D(depthBuffer,uv).r;
#endif
#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)
float d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;
#elif defined(USE_REVERSED_DEPTH_BUFFER)
depth=1.0-depth;
#endif
return depth;}float getViewZ(const in float depth){
#ifdef PERSPECTIVE_CAMERA
return perspectiveDepthToViewZ(depth,cameraNear,cameraFar);
#else
return orthographicDepthToViewZ(depth,cameraNear,cameraFar);
#endif
}vec3 RGBToHCV(const in vec3 RGB){vec4 P=mix(vec4(RGB.bg,-1.0,2.0/3.0),vec4(RGB.gb,0.0,-1.0/3.0),step(RGB.b,RGB.g));vec4 Q=mix(vec4(P.xyw,RGB.r),vec4(RGB.r,P.yzx),step(P.x,RGB.r));float C=Q.x-min(Q.w,Q.y);float H=abs((Q.w-Q.y)/(6.0*C+EPSILON)+Q.z);return vec3(H,C,Q.x);}vec3 RGBToHSL(const in vec3 RGB){vec3 HCV=RGBToHCV(RGB);float L=HCV.z-HCV.y*0.5;float S=HCV.y/(1.0-abs(L*2.0-1.0)+EPSILON);return vec3(HCV.x,S,L);}vec3 HueToRGB(const in float H){float R=abs(H*6.0-3.0)-1.0;float G=2.0-abs(H*6.0-2.0);float B=2.0-abs(H*6.0-4.0);return clamp(vec3(R,G,B),0.0,1.0);}vec3 HSLToRGB(const in vec3 HSL){vec3 RGB=HueToRGB(HSL.x);float C=(1.0-abs(2.0*HSL.z-1.0))*HSL.y;return(RGB-0.5)*C+HSL.z;}FRAGMENT_HEAD void main(){FRAGMENT_MAIN_UV vec4 color0=texture2D(inputBuffer,UV);vec4 color1=vec4(0.0);FRAGMENT_MAIN_IMAGE color0.a=clamp(color0.a,0.0,1.0);gl_FragColor=color0;
#ifdef ENCODE_OUTPUT
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
}`,er="uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;VERTEX_HEAD void main(){vUv=position.xy*0.5+0.5;VERTEX_MAIN_SUPPORT gl_Position=vec4(position.xy,1.0,1.0);}",tr=class extends W{constructor(e,t,s,r,n=!1){super({name:"EffectMaterial",defines:{THREE_REVISION:ut.replace(/\D+/g,""),DEPTH_PACKING:"0",ENCODE_OUTPUT:"1"},uniforms:{inputBuffer:new T(null),depthBuffer:new T(null),resolution:new T(new O),texelSize:new T(new O),cameraNear:new T(.3),cameraFar:new T(1e3),aspect:new T(1),time:new T(0)},blending:X,toneMapped:!1,depthWrite:!1,depthTest:!1,dithering:n}),e&&this.setShaderParts(e),t&&this.setDefines(t),s&&this.setUniforms(s),this.copyCameraSettings(r)}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setInputBuffer(e){this.uniforms.inputBuffer.value=e}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(e){this.uniforms.depthBuffer.value=e}get depthPacking(){return Number(this.defines.DEPTH_PACKING)}set depthPacking(e){this.defines.DEPTH_PACKING=e.toFixed(0),this.needsUpdate=!0}setDepthBuffer(e,t=J){this.depthBuffer=e,this.depthPacking=t}setShaderData(e){this.setShaderParts(e.shaderParts),this.setDefines(e.defines),this.setUniforms(e.uniforms),this.setExtensions(e.extensions)}setShaderParts(e){return this.fragmentShader=Js.replace(R.FRAGMENT_HEAD,e.get(R.FRAGMENT_HEAD)||"").replace(R.FRAGMENT_MAIN_UV,e.get(R.FRAGMENT_MAIN_UV)||"").replace(R.FRAGMENT_MAIN_IMAGE,e.get(R.FRAGMENT_MAIN_IMAGE)||""),this.vertexShader=er.replace(R.VERTEX_HEAD,e.get(R.VERTEX_HEAD)||"").replace(R.VERTEX_MAIN_SUPPORT,e.get(R.VERTEX_MAIN_SUPPORT)||""),this.needsUpdate=!0,this}setDefines(e){for(const t of e.entries())this.defines[t[0]]=t[1];return this.needsUpdate=!0,this}setUniforms(e){for(const t of e.entries())this.uniforms[t[0]]=t[1];return this}setExtensions(e){this.extensions={};for(const t of e)this.extensions[t]=!0;return this}get encodeOutput(){return this.defines.ENCODE_OUTPUT!==void 0}set encodeOutput(e){this.encodeOutput!==e&&(e?this.defines.ENCODE_OUTPUT="1":delete this.defines.ENCODE_OUTPUT,this.needsUpdate=!0)}isOutputEncodingEnabled(e){return this.encodeOutput}setOutputEncodingEnabled(e){this.encodeOutput=e}get time(){return this.uniforms.time.value}set time(e){this.uniforms.time.value=e}setDeltaTime(e){this.uniforms.time.value+=e}adoptCameraSettings(e){this.copyCameraSettings(e)}copyCameraSettings(e){e&&(this.uniforms.cameraNear.value=e.near,this.uniforms.cameraFar.value=e.far,e instanceof At?this.defines.PERSPECTIVE_CAMERA="1":delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}setSize(e,t){const s=this.uniforms;s.resolution.value.set(e,t),s.texelSize.value.set(1/e,1/t),s.aspect.value=e/t}static get Section(){return R}};function De(e,t,s){for(const r of t){const n="$1"+e+r.charAt(0).toUpperCase()+r.slice(1),a=new RegExp("([^\\.])(\\b"+r+"\\b)","g");for(const i of s.entries())i[1]!==null&&s.set(i[0],i[1].replace(a,n))}}function sr(e,t,s){let r=t.getFragmentShader(),n=t.getVertexShader();const a=r!==void 0&&/mainImage/.test(r),i=r!==void 0&&/mainUv/.test(r);if(s.attributes|=t.getAttributes(),r===void 0)throw new Error(`Missing fragment shader (${t.name})`);if(i&&(s.attributes&K.CONVOLUTION)!==0)throw new Error(`Effects that transform UVs are incompatible with convolution effects (${t.name})`);if(!a&&!i)throw new Error(`Could not find mainImage or mainUv function (${t.name})`);{const o=/\w+\s+(\w+)\([\w\s,]*\)\s*{/g,u=s.shaderParts;let c=u.get(R.FRAGMENT_HEAD)||"",h=u.get(R.FRAGMENT_MAIN_UV)||"",d=u.get(R.FRAGMENT_MAIN_IMAGE)||"",m=u.get(R.VERTEX_HEAD)||"",f=u.get(R.VERTEX_MAIN_SUPPORT)||"";const v=new Set,x=new Set;if(i&&(h+=`	${e}MainUv(UV);
`,s.uvTransformation=!0),n!==null&&/mainSupport/.test(n)){const b=/mainSupport *\([\w\s]*?uv\s*?\)/.test(n);f+=`	${e}MainSupport(`,f+=b?`vUv);
`:`);
`;for(const S of n.matchAll(/(?:varying\s+\w+\s+([\S\s]*?);)/g))for(const B of S[1].split(/\s*,\s*/))s.varyings.add(B),v.add(B),x.add(B);for(const S of n.matchAll(o))x.add(S[1])}for(const b of r.matchAll(o))x.add(b[1]);for(const b of t.defines.keys())x.add(b.replace(/\([\w\s,]*\)/g,""));for(const b of t.uniforms.keys())x.add(b);x.delete("while"),x.delete("for"),x.delete("if"),t.uniforms.forEach((b,S)=>s.uniforms.set(e+S.charAt(0).toUpperCase()+S.slice(1),b)),t.defines.forEach((b,S)=>s.defines.set(e+S.charAt(0).toUpperCase()+S.slice(1),b));const M=new Map([["fragment",r],["vertex",n]]);De(e,x,s.defines),De(e,x,M),r=M.get("fragment"),n=M.get("vertex");const w=t.blendMode;if(s.blendModes.set(w.blendFunction,w),a){t.inputColorSpace!==null&&t.inputColorSpace!==s.colorSpace&&(d+=t.inputColorSpace===L?`color0 = sRGBTransferOETF(color0);
	`:`color0 = sRGBToLinear(color0);
	`),t.outputColorSpace!==ot?s.colorSpace=t.outputColorSpace:t.inputColorSpace!==null&&(s.colorSpace=t.inputColorSpace);const b=/MainImage *\([\w\s,]*?depth[\w\s,]*?\)/;d+=`${e}MainImage(color0, UV, `,(s.attributes&K.DEPTH)!==0&&b.test(r)&&(d+="depth, ",s.readDepth=!0),d+=`color1);
	`;const S=e+"BlendOpacity";s.uniforms.set(S,w.opacity),d+=`color0 = blend${w.blendFunction}(color0, color1, ${S});

	`,c+=`uniform float ${S};

`}if(c+=r+`
`,n!==null&&(m+=n+`
`),u.set(R.FRAGMENT_HEAD,c),u.set(R.FRAGMENT_MAIN_UV,h),u.set(R.FRAGMENT_MAIN_IMAGE,d),u.set(R.VERTEX_HEAD,m),u.set(R.VERTEX_MAIN_SUPPORT,f),t.extensions!==null)for(const b of t.extensions)s.extensions.add(b)}}var rr=class extends k{constructor(e,...t){super("EffectPass"),this.fullscreenMaterial=new tr(null,null,null,e),this.listener=s=>this.handleEvent(s),this.effects=[],this.setEffects(t),this.skipRendering=!1,this.minTime=1,this.maxTime=Number.POSITIVE_INFINITY,this.timeScale=1}set mainScene(e){for(const t of this.effects)t.mainScene=e}set mainCamera(e){this.fullscreenMaterial.copyCameraSettings(e);for(const t of this.effects)t.mainCamera=e}get encodeOutput(){return this.fullscreenMaterial.encodeOutput}set encodeOutput(e){this.fullscreenMaterial.encodeOutput=e}get dithering(){return this.fullscreenMaterial.dithering}set dithering(e){const t=this.fullscreenMaterial;t.dithering=e,t.needsUpdate=!0}setEffects(e){for(const t of this.effects)t.removeEventListener("change",this.listener);this.effects=e.sort((t,s)=>s.attributes-t.attributes);for(const t of this.effects)t.addEventListener("change",this.listener)}updateMaterial(){const e=new Xt;let t=0;for(const i of this.effects)if(i.blendMode.blendFunction===E.DST)e.attributes|=i.getAttributes()&K.DEPTH;else{if((e.attributes&i.getAttributes()&K.CONVOLUTION)!==0)throw new Error(`Convolution effects cannot be merged (${i.name})`);sr("e"+t++,i,e)}let s=e.shaderParts.get(R.FRAGMENT_HEAD),r=e.shaderParts.get(R.FRAGMENT_MAIN_IMAGE),n=e.shaderParts.get(R.FRAGMENT_MAIN_UV);const a=/\bblend\b/g;for(const i of e.blendModes.values())s+=i.getShaderCode().replace(a,`blend${i.blendFunction}`)+`
`;(e.attributes&K.DEPTH)!==0?(e.readDepth&&(r=`float depth = readDepth(UV);

	`+r),this.needsDepthTexture=this.getDepthTexture()===null):this.needsDepthTexture=!1,e.colorSpace===L&&(r+=`color0 = sRGBToLinear(color0);
	`),e.uvTransformation?(n=`vec2 transformedUv = vUv;
`+n,e.defines.set("UV","transformedUv")):e.defines.set("UV","vUv"),e.shaderParts.set(R.FRAGMENT_HEAD,s),e.shaderParts.set(R.FRAGMENT_MAIN_IMAGE,r),e.shaderParts.set(R.FRAGMENT_MAIN_UV,n);for(const[i,o]of e.shaderParts)o!==null&&e.shaderParts.set(i,o.trim().replace(/^#/,`
#`));this.skipRendering=t===0,this.needsSwap=!this.skipRendering,this.fullscreenMaterial.setShaderData(e)}recompile(){this.updateMaterial()}getDepthTexture(){return this.fullscreenMaterial.depthBuffer}setDepthTexture(e,t=J){this.fullscreenMaterial.depthBuffer=e,this.fullscreenMaterial.depthPacking=t;for(const s of this.effects)s.setDepthTexture(e,t)}render(e,t,s,r,n){for(const a of this.effects)a.update(e,t,r);if(!this.skipRendering||this.renderToScreen){const a=this.fullscreenMaterial;a.inputBuffer=t.texture,a.time+=r*this.timeScale,e.setRenderTarget(this.renderToScreen?null:s),e.render(this.scene,this.camera)}}setSize(e,t){this.fullscreenMaterial.setSize(e,t);for(const s of this.effects)s.setSize(e,t)}initialize(e,t,s){this.renderer=e;for(const r of this.effects)r.initialize(e,t,s);this.updateMaterial(),s!==void 0&&s!==q&&(this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}dispose(){super.dispose();for(const e of this.effects)e.removeEventListener("change",this.listener),e.dispose()}handleEvent(e){e.type==="change"&&this.recompile()}},nr=class extends k{constructor(e,t,{renderTarget:s,resolutionScale:r=1,width:n=F.AUTO_SIZE,height:a=F.AUTO_SIZE,resolutionX:i=n,resolutionY:o=a}={}){super("NormalPass"),this.needsSwap=!1,this.renderPass=new mt(e,t,new Ct);const u=this.renderPass;u.ignoreBackground=!0,u.skipShadowMapUpdate=!0;const c=u.getClearPass();c.overrideClearColor=new Q(7829503),c.overrideClearAlpha=1,this.renderTarget=s,this.renderTarget===void 0&&(this.renderTarget=new G(1,1,{minFilter:fe,magFilter:fe}),this.renderTarget.texture.name="NormalPass.Target");const h=this.resolution=new F(this,i,o,r);h.addEventListener("change",d=>this.setSize(h.baseWidth,h.baseHeight))}set mainScene(e){this.renderPass.mainScene=e}set mainCamera(e){this.renderPass.mainCamera=e}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}getResolutionScale(){return this.resolution.scale}setResolutionScale(e){this.resolution.scale=e}render(e,t,s,r,n){const a=this.renderToScreen?null:this.renderTarget;this.renderPass.render(e,a,a)}setSize(e,t){const s=this.resolution;s.setBaseSize(e,t),this.renderTarget.setSize(s.width,s.height)}};function ie(e,t,s){return t in e?Object.defineProperty(e,t,{value:s,enumerable:!0,configurable:!0,writable:!0}):e[t]=s,e}new O;new O;function vt(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}var H=function e(t,s,r){var n=this;vt(this,e),ie(this,"dot2",function(a,i){return n.x*a+n.y*i}),ie(this,"dot3",function(a,i,o){return n.x*a+n.y*i+n.z*o}),this.x=t,this.y=s,this.z=r},ir=[new H(1,1,0),new H(-1,1,0),new H(1,-1,0),new H(-1,-1,0),new H(1,0,1),new H(-1,0,1),new H(1,0,-1),new H(-1,0,-1),new H(0,1,1),new H(0,-1,1),new H(0,1,-1),new H(0,-1,-1)],Ae=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180],Ie=new Array(512),Ne=new Array(512),ar=function(t){t>0&&t<1&&(t*=65536),t=Math.floor(t),t<256&&(t|=t<<8);for(var s=0;s<256;s++){var r;s&1?r=Ae[s]^t&255:r=Ae[s]^t>>8&255,Ie[s]=Ie[s+256]=r,Ne[s]=Ne[s+256]=ir[r%12]}};ar(0);function or(e){if(typeof e=="number")e=Math.abs(e);else if(typeof e=="string"){var t=e;e=0;for(var s=0;s<t.length;s++)e=(e+(s+1)*(t.charCodeAt(s)%96))%2147483647}return e===0&&(e=311),e}function Oe(e){var t=or(e);return function(){var s=t*48271%2147483647;return t=s,s/2147483647}}var lr=function e(t){var s=this;vt(this,e),ie(this,"seed",0),ie(this,"init",function(r){s.seed=r,s.value=Oe(r)}),ie(this,"value",Oe(this.seed)),this.init(t)};new lr(Math.random());const cr=p.createContext(null),Le=e=>(e.getAttributes()&2)===2,ur=p.memo(p.forwardRef(({children:e,camera:t,scene:s,resolutionScale:r,enabled:n=!0,renderPriority:a=1,autoClear:i=!0,depthBuffer:o,enableNormalPass:u,stencilBuffer:c,multisampling:h=8,frameBufferType:d=Ot},m)=>{const{gl:f,scene:v,camera:x,size:M}=me(),w=s||v,b=t||x,[S,B,g]=p.useMemo(()=>{const y=new qt(f,{depthBuffer:o,stencilBuffer:c,multisampling:h,frameBufferType:d});y.addPass(new mt(w,b));let N=null,P=null;return u&&(P=new nr(w,b),P.enabled=!1,y.addPass(P),r!==void 0&&(N=new Ys({normalBuffer:P.texture,resolutionScale:r}),N.enabled=!1,y.addPass(N))),[y,P,N]},[b,f,o,c,h,d,w,u,r]);p.useEffect(()=>S?.setSize(M.width,M.height),[S,M]),Z((y,N)=>{if(n){const P=f.autoClear;f.autoClear=i,c&&!i&&f.clearStencil(),S.render(N),f.autoClear=P}},n?a:0);const _=p.useRef(null);p.useLayoutEffect(()=>{const y=[],N=_.current.__r3f;if(N&&S){const P=N.children;for(let z=0;z<P.length;z++){const j=P[z].object;if(j instanceof pe){const Re=[j];if(!Le(j)){let ve=null;for(;(ve=P[z+1]?.object)instanceof pe&&!Le(ve);)Re.push(ve),z++}const wt=new rr(b,...Re);y.push(wt)}else j instanceof k&&y.push(j)}for(const z of y)S?.addPass(z);B&&(B.enabled=!0),g&&(g.enabled=!0)}return()=>{for(const P of y)S?.removePass(P);B&&(B.enabled=!1),g&&(g.enabled=!1)}},[S,e,b,B,g]),p.useEffect(()=>{const y=f.toneMapping;return f.toneMapping=Lt,()=>{f.toneMapping=y}},[f]);const C=p.useMemo(()=>({composer:S,normalPass:B,downSamplingPass:g,resolutionScale:r,camera:b,scene:w}),[S,B,g,r,b,w]);return p.useImperativeHandle(m,()=>S,[S]),l.jsx(cr.Provider,{value:C,children:l.jsx("group",{ref:_,children:e})})}));let dr=0;const Fe=new WeakMap,gt=(e,t)=>function({blendFunction:s=t?.blendFunction,opacity:r=t?.opacity,...n}){let a=Fe.get(e);if(!a){const u=`@react-three/postprocessing/${e.name}-${dr++}`;yt({[u]:e}),Fe.set(e,a=u)}const i=me(u=>u.camera),o=A.useMemo(()=>[...t?.args??[],...n.args??[{...t,...n}]],[JSON.stringify(n)]);return l.jsx(a,{camera:i,"blendMode-blendFunction":s,"blendMode-opacity-value":r,...n,args:o})},hr=gt($s,{blendFunction:0}),fr=gt(Zs),xt=p.createContext(null);function ee(){const e=p.useContext(xt);if(!e)throw new Error("useScrollProgress must be used within ScrollProgressProvider");return e}const ke=new Q(1,1,1),pr=.42,ze=.015,He=.6,Ge=1.42,je=3.05,oe=new Q;function Ve(e,t,s,r){const n=Math.max(1e-4,s-t);e.r=Math.pow(U.clamp((e.r-t)/n,0,1),r),e.g=Math.pow(U.clamp((e.g-t)/n,0,1),r),e.b=Math.pow(U.clamp((e.b-t)/n,0,1),r)}function We(e,t){e.r=U.clamp((e.r-.5)*t+.5,0,1),e.g=U.clamp((e.g-.5)*t+.5,0,1),e.b=U.clamp((e.b-.5)*t+.5,0,1)}function mr({...e}){const{scene:t}=dt("/models/vstar.glb"),{sceneRefs:s}=ee(),r=p.useRef([]),n=p.useRef(-1);return p.useEffect(()=>{const a=[];t.traverse(i=>{if(i.isMesh&&i.material){const o=i.material;o.userData.velosteBasePrepared||(o.color&&(o.color.multiplyScalar(.76*pr),Ve(o.color,ze,He,Ge),We(o.color,je)),"metalness"in o&&(o.metalness=.78),"roughness"in o&&(o.roughness=.38),o.envMapIntensity=.78,o.normalScale&&o.normalScale.set(1,1),o.emissive=new Q("#ffffff"),o.emissiveIntensity=0,o.toneMapped=!0,o.userData.baseColor=o.color?.clone?.()??new Q("#808080"),o.userData.baseMetalness=o.metalness,o.userData.baseRoughness=o.roughness,o.userData.baseEnvMapIntensity=o.envMapIntensity??1,o.userData.baseToneMapped=o.toneMapped,o.userData.velosteBasePrepared=!0),a.push(o)}}),r.current=a},[t]),Z(()=>{const a=U.clamp(s.glow.current,0,1);if(!(Math.abs(a-n.current)<1e-4)){for(const i of r.current){const o=i.userData.baseColor,u=i.userData.baseMetalness??.78,c=i.userData.baseRoughness??.38,h=i.userData.baseEnvMapIntensity??.78,d=i.userData.baseToneMapped??!0;if(a<=0){o&&i.color.copy(o),i.toneMapped=d,i.emissive.setRGB(1,1,1),i.emissiveIntensity=0,i.metalness=u,i.roughness=c,i.envMapIntensity=h;continue}const m=1+a*4.35,f=a*12.5;i.toneMapped=d,a>=.98?i.color.copy(ke):o&&(oe.copy(o).multiplyScalar(m),Ve(oe,Math.max(0,ze-a*.11),Math.max(.48,He-a*.06),Math.max(.58,Ge-a*.12)),We(oe,je+a*.24),i.color.copy(oe).lerp(ke,a)),i.emissive.setRGB(1,1,1),i.emissiveIntensity=f,i.metalness=U.clamp(u-a*.42,0,1),i.roughness=U.clamp(c-a*.12,.08,1),i.envMapIntensity=h+a*2.45}n.current=a}}),l.jsx("primitive",{object:t,...e})}dt.preload("/models/vstar.glb");const $e=.15,vr=1.5,gr=1.6,xr=.55;function Ke({side:e,pos:t,worldZOfGroup:s,startOpacity:r}){const{pRef:n}=ee(),a=p.useRef(null),i=p.useRef(null),o=p.useRef(1),u=p.useRef(-1),c=p.useRef(-1);Z(({viewport:d,camera:m,size:f})=>{const v=n.current,x=_=>U.clamp((_-$e)/(1-$e),0,1),M=e==="right"?Math.max(0,v):Math.max(0,-v),w=Math.pow(x(M),vr),b=Math.pow(w,gr);if(f.width!==u.current||f.height!==c.current){u.current=f.width,c.current=f.height;const _=d.getCurrentViewport(m,[0,0,s]);o.current=Math.max(_.width,_.height)/1.5}const S=.1,B=Math.pow(b,xr),g=S*Math.pow(o.current/S,B);a.current&&(a.current.visible=b>.008,a.current.scale.setScalar(g)),i.current&&(i.current.opacity=U.lerp(r,1,b))});const h=e==="right"?-Math.abs(t.x):+Math.abs(t.x);return l.jsx(kt,{position:[h,t.y,t.z],follow:!0,children:l.jsxs("mesh",{ref:a,scale:.1,renderOrder:10,children:[l.jsx("circleGeometry",{args:[1,48]}),l.jsx("meshBasicMaterial",{ref:i,color:"#ffffff",transparent:!0,opacity:r,depthTest:!1,depthWrite:!1,side:ne,toneMapped:!1})]})})}function br({groupWorldZ:e=1}){return l.jsxs(l.Fragment,{children:[l.jsx(Ke,{side:"left",pos:{x:6,y:.22,z:0},worldZOfGroup:e,startOpacity:.6}),l.jsx(Ke,{side:"right",pos:{x:5.8,y:.22,z:0},worldZOfGroup:e,startOpacity:.8})]})}const wr="max(12vh, calc(env(safe-area-inset-top, 0px) + 84px)) max(20px, calc(env(safe-area-inset-right, 0px) + 20px)) max(10vh, calc(env(safe-area-inset-bottom, 0px) + 20px)) max(20px, calc(env(safe-area-inset-left, 0px) + 20px))",le=8,Sr=1240,be="'VelosteFont', system-ui, Avenir, Helvetica, Arial, sans-serif",we="system-ui, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",ce="ui-monospace, 'Cascadia Code', 'SF Mono', Consolas, monospace",Er=[{id:"intro",title:"Custom web design, motion, and interactive development.",body:"Veloste is a Brisbane design and development studio building custom websites, motion-led interfaces, and immersive 3D experiences for Brisbane businesses."},{id:"services",title:"Custom websites built to convert.",body:"For teams that need more than a theme: clean structure, conversion-focused UX, strong visual systems, and code your team can iterate with confidence."},{id:"work",title:"Built for teams that need clarity and momentum.",body:"Veloste works with Brisbane small businesses and founder-led teams - local service businesses that need qualified leads, teams replacing dated websites that do not explain value clearly, and businesses launching new offers that need a conversion-ready web presence quickly."},{id:"team",title:"Discovery through launch, with clear scope.",body:"Every project starts with discovery: goals, audience, constraints, and conversion path. From there we shape structure and art direction, build with responsive QA and performance tuning, then support launch and post-launch iteration. We work directly with businesses across Brisbane."}],Tr=[{title:"Brand-led website design and development",body:"Positioning, UX, visual systems, and implementation shaped around the offer."},{title:"Interaction and motion system design",body:"Motion that clarifies the experience instead of decorating around it."},{title:"Immersive 3D web experiences",body:"Real-time interfaces for teams that need a distinctive first impression."}],yr=["Custom builds","Conversion-focused UX","Motion-led interfaces"],Mr=["Local service businesses that need qualified leads.","Teams replacing dated sites that no longer explain their value.","Founders launching new offers that need a focused web presence quickly."],Rr=["Discovery","Structure","Art direction","Build and launch"];function Br({active:e}){const t=A.useRef(null),s=A.useRef(null),r=A.useRef(!1),[n,a]=A.useState(!1),[i,o]=A.useState(!1);A.useEffect(()=>{const c=window.matchMedia("(prefers-reduced-motion: reduce)");o(c.matches);const h=()=>o(c.matches);return c.addEventListener("change",h),()=>c.removeEventListener("change",h)},[]);const u=A.useCallback(()=>{const c=t.current;c&&a(c.scrollHeight-c.clientHeight>2)},[]);return p.useLayoutEffect(()=>{e&&u()},[e,u]),A.useEffect(()=>{u();let c=null;return typeof ResizeObserver<"u"&&(c=new ResizeObserver(u),t.current&&c.observe(t.current)),window.addEventListener("resize",u),()=>{c?.disconnect(),window.removeEventListener("resize",u)}},[u]),A.useEffect(()=>{const c=t.current;e&&!r.current&&c&&(c.scrollTo({top:0,behavior:"auto"}),u()),r.current=e},[e,u]),l.jsxs(l.Fragment,{children:[l.jsx("style",{children:`
        .about-scroll {
          scroll-behavior: smooth;
          scrollbar-width: thin;
          scrollbar-color: rgba(0,0,0,0.28) transparent;
          scroll-snap-type: y proximity;
          scroll-padding-top: max(12vh, calc(env(safe-area-inset-top, 0px) + 84px));
        }
        .about-scroll::-webkit-scrollbar { width: 6px; }
        .about-scroll::-webkit-scrollbar-thumb {
          background: rgba(0,0,0,0.25);
          border-radius: 999px;
        }
        .about-shell {
          width: min(100%, ${Sr}px);
          margin: 0 auto;
          display: grid;
          gap: clamp(96px, 18vh, 190px);
          padding-bottom: clamp(88px, 16vh, 170px);
          color: #000;
        }
        .about-block {
          min-height: min(86vh, 940px);
          scroll-snap-align: start;
          display: grid;
          grid-template-columns: minmax(76px, 0.18fr) minmax(0, 1fr);
          gap: clamp(18px, 4vw, 68px);
          align-items: center;
        }
        // .about-rail {
        //   align-self: stretch;
        //   display: block;
        //   padding: clamp(6px, 1vw, 12px) 0;
        //   border-left: 1px solid rgba(0, 0, 0, 0.16);
        // }
        .about-content {
          width: min(100%, 70rem);
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(260px, 0.72fr);
          gap: clamp(24px, 5.6vw, 76px);
          align-items: start;
        }
        .about-heading {
          min-width: 0;
        }
        .about-title {
          margin: 0;
          font-family: ${be};
          font-size: clamp(42px, 8.4vw, 118px);
          line-height: 0.88;
          letter-spacing: 0.01em;
          color: #000;
          max-width: 11.5ch;
        }
        .about-support {
          min-width: 0;
          display: grid;
          gap: clamp(18px, 2.6vw, 30px);
        }
        .about-body {
          margin: 0;
          font-family: ${we};
          font-size: clamp(15px, 1.45vw, 20px);
          line-height: 1.6;
          color: rgba(0, 0, 0, 0.78);
          max-width: 54ch;
        }
        .about-signals {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1px;
          border-top: 1px solid rgba(0, 0, 0, 0.2);
          border-bottom: 1px solid rgba(0, 0, 0, 0.2);
        }
        .about-signal {
          min-height: 72px;
          display: flex;
          align-items: center;
          padding: 14px 16px;
          border-left: 1px solid rgba(0, 0, 0, 0.14);
          font-family: ${ce};
          font-size: clamp(10px, 0.95vw, 12px);
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(0, 0, 0, 0.72);
        }
        .about-signal:first-child {
          border-left: 0;
        }
        .about-case-link {
          appearance: none;
          width: fit-content;
          display: inline-flex;
          min-height: 42px;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 0 20px;
          border: 1px solid rgba(0, 0, 0, 0.32);
          border-radius: 999px;
          font-family: ${ce};
          font-size: clamp(10px, 0.92vw, 12px);
          letter-spacing: 0.13em;
          text-transform: uppercase;
          color: #000;
          background: transparent;
          cursor: pointer;
          transition:
            background-color 180ms ease,
            color 180ms ease,
            border-color 180ms ease;
        }
        .about-case-link:hover,
        .about-case-link:focus-visible {
          background: #000;
          border-color: #000;
          color: #fff;
          text-decoration: none;
          outline: none;
        }
        .about-services {
          grid-column: 1 / -1;
          margin: clamp(10px, 1.4vw, 16px) 0 0;
          padding: 0;
          list-style: none;
          display: grid;
          border-top: 1px solid rgba(0, 0, 0, 0.2);
        }
        .about-services li {
          display: grid;
          grid-template-columns: minmax(0, 0.9fr) minmax(240px, 0.7fr);
          gap: clamp(18px, 3vw, 44px);
          padding: clamp(18px, 2.4vw, 28px) 0;
          border-bottom: 1px solid rgba(0, 0, 0, 0.16);
        }
        .about-service-title {
          margin: 0;
          font-family: ${be};
          font-size: clamp(28px, 4.7vw, 68px);
          line-height: 0.94;
          letter-spacing: 0.01em;
          color: #000;
        }
        .about-service-body {
          margin: 0;
          align-self: center;
          font-family: ${we};
          font-size: clamp(14px, 1.24vw, 17px);
          line-height: 1.55;
          color: rgba(0, 0, 0, 0.66);
        }
        .about-fit-list {
          margin: 0;
          padding: 0;
          list-style: none;
          display: grid;
          gap: 0;
          border-top: 1px solid rgba(0, 0, 0, 0.2);
        }
        .about-fit-list li {
          padding: 16px 0;
          border-bottom: 1px solid rgba(0, 0, 0, 0.14);
          font-family: ${we};
          font-size: clamp(14px, 1.26vw, 18px);
          line-height: 1.55;
          color: rgba(0, 0, 0, 0.72);
        }
        .about-process {
          margin: 0;
          padding: 0;
          list-style: none;
          display: block;
          border-top: 1px solid rgba(0, 0, 0, 0.2);
        }
        .about-process li {
          display: grid;
          grid-template-columns: 42px minmax(0, 1fr);
          gap: clamp(14px, 2vw, 24px);
          align-items: baseline;
          padding: clamp(12px, 1.8vw, 18px) 0;
          border-bottom: 1px solid rgba(0, 0, 0, 0.14);
        }
        .about-process-num {
          font-family: ${ce};
          font-size: 11px;
          letter-spacing: 0.16em;
          color: rgba(0, 0, 0, 0.4);
        }
        .about-process-name {
          font-family: ${be};
          font-size: clamp(30px, 4vw, 58px);
          line-height: 0.9;
          color: #000;
        }
        .about-resource-links {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: clamp(-46px, -5vh, -24px);
        }
        .about-resource-links a {
          display: inline-flex;
          align-items: center;
          padding: 11px 18px;
          border-radius: 999px;
          border: 1px solid rgba(0, 0, 0, 0.3);
          color: #000;
          font-family: ${ce};
          font-size: 11px;
          letter-spacing: 0.14em;
          transition:
            background-color 180ms ease,
            color 180ms ease,
            border-color 180ms ease;
        }
        .about-resource-links a:hover,
        .about-resource-links a:focus-visible {
          background: #000;
          border-color: #000;
          color: #fff;
          outline: none;
          text-decoration: none;
        }
        .about-reveal {
          animation: about-reveal-in 720ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @keyframes about-reveal-in {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @media (max-width: 900px) {
          .about-shell {
            gap: 12vh;
          }
          .about-block {
            min-height: 72vh;
            grid-template-columns: minmax(0, 1fr);
            gap: 18px;
            align-items: start;
          }
          .about-rail {
            min-height: 0;
            border-left: 0;
            border-top: 1px solid rgba(0, 0, 0, 0.2);
            padding: 14px 0 0;
          }
          .about-content {
            grid-template-columns: minmax(0, 1fr);
            gap: clamp(18px, 5vw, 34px);
            align-items: start;
          }
          .about-title {
            max-width: 11ch;
          }
          .about-signals {
            grid-template-columns: minmax(0, 1fr);
          }
          .about-signal {
            min-height: 52px;
            border-left: 0;
            border-top: 1px solid rgba(0, 0, 0, 0.12);
            padding-left: 0;
          }
          .about-signal:first-child {
            border-top: 0;
          }
          .about-services li {
            grid-template-columns: minmax(0, 1fr);
            gap: 10px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .about-scroll {
            scroll-behavior: auto;
          }
          .about-reveal {
            animation: none;
          }
        }
      `}),l.jsx("div",{style:{position:"relative",display:"flex",width:"100%",height:"calc(var(--vh, 1vh) * 100)",background:"transparent",color:"#000",pointerEvents:e?"auto":"none",overflow:"hidden"},children:l.jsx("div",{ref:t,className:"about-scroll",style:{flex:1,height:"100%",width:"100%",overflowY:e?"auto":"hidden",WebkitOverflowScrolling:e?"touch":"auto",overscrollBehavior:e?"contain":"auto",touchAction:e?"auto":"none",padding:wr},onWheel:c=>{if(!e)return;const h=t.current;if(!h)return;const{scrollTop:d,scrollHeight:m,clientHeight:f}=h,v=d<=le,x=d+f>=m-le;v&&c.deltaY<0||x&&c.deltaY>0||c.stopPropagation()},onTouchStart:c=>{!e||c.touches.length!==1||(s.current=c.touches[0].clientY)},onTouchEnd:()=>{s.current=null},onTouchMoveCapture:c=>{if(!e||!n||c.touches.length!==1)return;const h=c.touches[0].clientY,d=s.current;if(d===null)return;const m=d-h;s.current=h;const f=t.current;if(!f)return;const{scrollTop:v,scrollHeight:x,clientHeight:M}=f,w=v<=le,b=v+M>=x-le;w&&m<0||b&&m>0||c.stopPropagation()},onPointerDownCapture:c=>{e&&c.stopPropagation()},children:l.jsxs("div",{className:"about-shell",children:[Er.map((c,h)=>l.jsxs("section",{className:`about-block about-block--${c.id} about-reveal`,style:{animationDelay:i?"0ms":`${h*70}ms`},"aria-label":c.title,children:[l.jsx("aside",{className:"about-rail","aria-hidden":!0}),l.jsxs("div",{className:"about-content",children:[l.jsx("div",{className:"about-heading",children:l.jsx("h2",{className:"about-title",children:c.title})}),l.jsxs("div",{className:"about-support",children:[l.jsx("p",{className:"about-body",children:c.body}),c.id==="intro"&&l.jsxs(l.Fragment,{children:[l.jsx("div",{className:"about-signals","aria-label":"Veloste focus",children:yr.map(d=>l.jsx("span",{className:"about-signal",children:d},d))}),l.jsx("button",{type:"button",className:"about-case-link",onClick:()=>window.dispatchEvent(new CustomEvent("veloste:openWork")),children:"View case studies"})]}),c.id==="work"&&l.jsx("ul",{className:"about-fit-list","aria-label":"Who Veloste works with",children:Mr.map(d=>l.jsx("li",{children:d},d))}),c.id==="team"&&l.jsx("ul",{className:"about-process","aria-label":"Veloste process",children:Rr.map(d=>l.jsx("li",{children:l.jsx("span",{className:"about-process-name",children:d})},d))})]}),c.id==="services"&&l.jsx("ul",{className:"about-services","aria-label":"Veloste services",children:Tr.map(d=>l.jsxs("li",{children:[l.jsx("p",{className:"about-service-title",children:d.title}),l.jsx("p",{className:"about-service-body",children:d.body})]},d.title))})]})]},c.id)),l.jsxs("nav",{className:"about-resource-links","aria-label":"Veloste services and work",children:[l.jsx("a",{href:"/web-developer-brisbane/",children:"Brisbane web developer services"}),l.jsx("a",{href:"/case-studies/juniper-hotel/",children:"Juniper Hotel case study"}),l.jsx("a",{href:"/case-studies/golden-electrical/",children:"Golden Electrical case study"}),l.jsx("a",{href:"/case-studies/veloste/",children:"Veloste.com case study"}),l.jsx("a",{href:"/resources/website-brief-brisbane/",children:"Free website brief builder"}),l.jsx("a",{href:"/web-developer-brisbane/#contact",onClick:c=>{c.preventDefault(),window.dispatchEvent(new CustomEvent("veloste:setProgress",{detail:{p:1}}))},children:"Start a website project"})]})]})})})]})}const _r="max(12vh, calc(env(safe-area-inset-top, 0px) + 84px)) max(20px, calc(env(safe-area-inset-right, 0px) + 20px)) max(10vh, calc(env(safe-area-inset-bottom, 0px) + 20px)) max(20px, calc(env(safe-area-inset-left, 0px) + 20px))",Cr=1240,Ur="'VelosteFont', system-ui, Avenir, Helvetica, Arial, sans-serif",se="system-ui, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",qe="ui-monospace, 'Cascadia Code', 'SF Mono', Consolas, monospace",Pr=/^(localhost|127\.0\.0\.1)$/.test(window.location.hostname)?"":"https://veloste-mailer.vercel.app".replace(/\/+$/,"");function Dr({active:e}){const[t,s]=A.useState(""),[r,n]=A.useState(""),[a,i]=A.useState(""),[o,u]=A.useState(!1),[c,h]=A.useState(!1),[d,m]=A.useState("");async function f(v){if(v.preventDefault(),!o){u(!0),m("");try{const x=await fetch(`${Pr}/api/contact`,{method:"POST",credentials:"omit",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:t,email:r,message:a})});if(x.status===429)throw new Error("Too many messages. Please wait before trying again or email contact@veloste.com.");if(!x.ok||(await x.json()).ok!==!0)throw new Error("Unable to send your message. Please try again or email contact@veloste.com.");h(!0),s(""),n(""),i("")}catch(x){m(x instanceof Error?x.message:"Failed to send message. Please try again.")}finally{u(!1)}}}return l.jsxs(l.Fragment,{children:[l.jsx("style",{children:`
        .contact-scroll {
          /* Let the shell size to its content instead of stretching to the
             viewport: a stretched shell swallows its own bottom padding
             once the form overflows it, leaving the submit button flush
             with the bottom edge on phones. */
          align-items: flex-start;
          scroll-behavior: smooth;
          scrollbar-width: thin;
          scrollbar-color: rgba(0,0,0,0.28) transparent;
        }
        .contact-scroll::-webkit-scrollbar { width: 6px; }
        .contact-scroll::-webkit-scrollbar-thumb {
          background: rgba(0,0,0,0.25);
          border-radius: 999px;
        }
        .contact-shell {
          width: min(100%, ${Cr}px);
          margin: 0 auto;
          padding-bottom: 18vh;
          color: #000;
        }
        .contact-block {
          min-height: min(84vh, 920px);
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: clamp(14px, 2vw, 32px);
          align-items: start;
        }
        .contact-content {
          width: min(100%, 60rem);
          margin: 0 auto;
        }
        .contact-title {
          margin: 0;
          font-family: ${Ur};
          font-size: clamp(42px, 10vw, 136px);
          line-height: 0.92;
          letter-spacing: 0.01em;
          color: #000;
          max-width: 12ch;
        }
        .contact-body,
        .contact-meta {
          margin: 0;
          margin-top: clamp(14px, 2.2vw, 26px);
          font-family: ${se};
          font-size: clamp(16px, 1.8vw, 23px);
          line-height: 1.6;
          color: rgba(0, 0, 0, 0.78);
          max-width: 58ch;
        }
        .contact-meta {
          margin-top: clamp(10px, 1.4vw, 18px);
          font-size: clamp(15px, 1.5vw, 19px);
        }
        .contact-meta a {
          color: #000;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .contact-form {
          margin-top: clamp(28px, 4vw, 48px);
          display: grid;
          gap: clamp(22px, 3vw, 32px);
          max-width: 58ch;
        }
        .contact-fields-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
          gap: clamp(18px, 2.5vw, 28px);
        }
        .contact-field-wrap {
          display: grid;
          gap: 10px;
        }
        .contact-label {
          margin: 0;
          font-family: ${qe};
          font-size: clamp(11px, 1vw, 13px);
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(0, 0, 0, 0.7);
        }
        .contact-field {
          box-sizing: border-box;
          width: 100%;
          padding: 12px 14px;
          font-size: 16px;
          line-height: 1.45;
          font-family: ${se};
          color: #000;
          background: rgba(0, 0, 0, 0.035);
          border: 1px solid rgba(0, 0, 0, 0.16);
          border-radius: 12px;
          outline: none;
          transition: background-color 160ms ease, border-color 160ms ease;
        }
        .contact-field::placeholder {
          color: rgba(0, 0, 0, 0.38);
        }
        .contact-field:hover:not(:disabled) {
          border-color: rgba(0, 0, 0, 0.3);
        }
        .contact-field:focus,
        .contact-field:focus-visible {
          background: #fff;
          border-color: rgba(0, 0, 0, 0.65);
        }
        .contact-textarea {
          min-height: 120px;
          resize: vertical;
        }
        .contact-consent {
          margin: -8px 0 0;
          max-width: 48ch;
          font-family: ${se};
          font-size: clamp(13px, 1.2vw, 14px);
          line-height: 1.5;
          color: rgba(0, 0, 0, 0.7);
        }
        .contact-consent a {
          color: #000;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .contact-error {
          margin: 0;
          padding: 12px 0;
          font-family: ${se};
          font-size: clamp(14px, 1.4vw, 16px);
          line-height: 1.5;
          color: #a4241a;
        }
        .contact-submit {
          justify-self: start;
          margin-top: 8px;
          padding: 14px 28px;
          border: none;
          border-radius: 999px;
          background: #000;
          font-family: ${qe};
          font-size: 12px;
          line-height: 1.2;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #fff;
          cursor: pointer;
          transition: transform 160ms ease, opacity 160ms ease;
        }
        .contact-submit:hover:not(:disabled) {
          transform: translateY(-1px);
          opacity: 0.85;
        }
        .contact-submit:disabled {
          opacity: 0.4;
          cursor: default;
        }
        .contact-submit:focus-visible {
          outline: 1px solid rgba(0, 0, 0, 0.6);
          outline-offset: 3px;
        }
        .contact-success {
          margin: clamp(28px, 4vw, 48px) 0 0;
          max-width: 58ch;
          font-family: ${se};
          font-size: clamp(15px, 1.7vw, 22px);
          line-height: 1.6;
          color: #000;
        }
        @media (max-width: 900px) {
          .contact-block {
            min-height: 72vh;
            grid-template-columns: minmax(0, 1fr);
            gap: 10px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .contact-scroll {
            scroll-behavior: auto;
          }
        }
      `}),l.jsx("div",{className:"contact-scroll",style:{display:"flex",width:"100%",height:"calc(var(--vh, 1vh) * 100)",background:"transparent",color:"#000",pointerEvents:e?"auto":"none",overflowY:e?"auto":"hidden",WebkitOverflowScrolling:e?"touch":"auto",overscrollBehavior:e?"contain":"auto",touchAction:e?"auto":"none",padding:_r,boxSizing:"border-box"},children:l.jsx("div",{className:"contact-shell",children:l.jsx("section",{className:"contact-block","aria-label":"05 Contact",children:l.jsxs("div",{className:"contact-content",children:[l.jsx("h2",{className:"contact-title",children:"Get a scoped quote."}),l.jsx("p",{className:"contact-body",children:"Share your business type, timeline, and budget range. We'll reply with a recommended scope and next steps."}),l.jsxs("p",{className:"contact-meta",children:["Serving businesses across Brisbane, Queensland. Email"," ",l.jsx("a",{href:"mailto:contact@veloste.com",children:"contact@veloste.com"}),"."]}),l.jsxs("p",{className:"contact-meta",children:["Prefer to scope it yourself first? Try the free"," ",l.jsx("a",{href:"/resources/website-brief-brisbane/",children:"website brief builder"}),"."]}),c?l.jsx("p",{className:"contact-success",role:"status",children:"Thanks — we'll get back to you shortly."}):l.jsxs("form",{className:"contact-form",method:"post",onSubmit:f,"aria-describedby":"contact-privacy",children:[l.jsxs("div",{className:"contact-fields-row",children:[l.jsxs("div",{className:"contact-field-wrap",children:[l.jsx("label",{htmlFor:"contact-name",className:"contact-label",children:"Name"}),l.jsx("input",{id:"contact-name",className:"contact-field",type:"text",value:t,onChange:v=>s(v.target.value),required:!0,minLength:1,maxLength:100,autoComplete:"name",placeholder:"Your name"})]}),l.jsxs("div",{className:"contact-field-wrap",children:[l.jsx("label",{htmlFor:"contact-email",className:"contact-label",children:"Email"}),l.jsx("input",{id:"contact-email",className:"contact-field",type:"email",value:r,onChange:v=>n(v.target.value),required:!0,maxLength:254,autoComplete:"email",placeholder:"you@example.com"})]})]}),l.jsxs("div",{className:"contact-field-wrap",children:[l.jsx("label",{htmlFor:"contact-message",className:"contact-label",children:"Message"}),l.jsx("textarea",{id:"contact-message",className:"contact-field contact-textarea",required:!0,minLength:5,maxLength:5e3,value:a,onChange:v=>i(v.target.value),placeholder:"Tell us about your project, timeline, and goals…",rows:5})]}),l.jsxs("p",{className:"contact-consent",id:"contact-privacy",children:["By sending, you ask Veloste Limited to use your name, email, and message to respond to your inquiry. Our hosting and email providers process these details, including outside Australia. This does not subscribe you to marketing. Please do not send passwords, payment details, or sensitive personal information. See our ",l.jsx("a",{href:"/privacy/",children:"privacy policy"}),", including provider information and how to contact our privacy officer."]}),d&&l.jsx("p",{className:"contact-error",role:"alert","aria-live":"polite",children:d}),l.jsx("button",{type:"submit",className:"contact-submit",disabled:o,children:o?"Sending…":"Send message"})]})]})})})})]})}const Ar=A.memo(Br),Ir=A.memo(Dr);function Nr({leftInteractive:e,rightInteractive:t}){return l.jsxs("div",{className:"veloste-overlay","aria-hidden":!1,children:[l.jsxs("div",{className:"veloste-scroll-indicators","aria-hidden":!0,children:[l.jsxs("div",{className:"veloste-scroll-indicator veloste-scroll-indicator--left",children:[l.jsx("svg",{width:"18",height:"18",viewBox:"0 0 18 18",fill:"none",children:l.jsx("path",{d:"M11 4L6 9L11 14",stroke:"#fff",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),l.jsx("span",{children:"Contact"})]}),l.jsxs("div",{className:"veloste-scroll-indicator veloste-scroll-indicator--right",children:[l.jsx("span",{children:"About"}),l.jsx("svg",{width:"18",height:"18",viewBox:"0 0 18 18",fill:"none",children:l.jsx("path",{d:"M7 4L12 9L7 14",stroke:"#fff",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})]})]}),l.jsx("div",{className:"veloste-pane veloste-pane--left",inert:!e,children:l.jsx(Ar,{active:e})}),l.jsx("div",{className:"veloste-pane veloste-pane--right",inert:!t,children:l.jsx(Ir,{active:t,stacked:!0})})]})}const Xe=.008,Ye=.016,Qe=10,Ze=6.5,Je=22;function Or(){const{sceneRefs:e}=ee(),t=p.useRef(null),s=p.useRef(null),r=p.useRef(null),n=p.useRef(null),a=p.useRef(null),i=p.useRef(1);return Z(()=>{const o=e.lightBoost.current;Math.abs(o-i.current)<1e-4||(i.current=o,t.current&&(t.current.intensity=Xe*o),s.current&&(s.current.intensity=Ye*o),r.current&&(r.current.intensity=Qe*o),n.current&&(n.current.intensity=Ze*o),a.current&&(a.current.intensity=Je*o))}),l.jsxs(l.Fragment,{children:[l.jsx("ambientLight",{ref:t,intensity:Xe}),l.jsx("hemisphereLight",{ref:s,intensity:Ye,color:"#ffffff",groundColor:"#000000"}),l.jsx("directionalLight",{ref:r,position:[5.5,6.5,5.5],intensity:Qe,color:"#ffffff"}),l.jsx("directionalLight",{ref:n,position:[-7.5,2.8,-5.5],intensity:Ze,color:"#ffffff"}),l.jsx("pointLight",{ref:a,position:[-1.8,-5.8,3.2],intensity:Je,color:"#ffffff",distance:7,decay:2}),l.jsxs(zt,{background:!1,blur:.55,frames:1,children:[l.jsx($,{intensity:28,form:"rect",color:"#ffffff",scale:[1.4,1.1,1],position:[2.4,3.2,3.6],rotation:[-.62,-.32,0]}),l.jsx($,{intensity:17,form:"rect",color:"#ffffff",scale:[1.5,.32,1],position:[1.2,.8,2.4],rotation:[-.12,-.18,0]}),l.jsx($,{intensity:22,form:"rect",color:"#ffffff",scale:[.42,7.5,1],position:[-2.1,.45,-3.6],rotation:[0,Math.PI,0]}),l.jsx($,{intensity:15,form:"rect",color:"#ffffff",scale:[.38,6,1],position:[2.3,-.15,-3.4],rotation:[0,Math.PI,0]}),l.jsx($,{intensity:20,form:"rect",color:"#ffffff",scale:[5.5,.38,1],position:[0,3.1,-3.2],rotation:[-.42,0,0]}),l.jsx($,{intensity:13,form:"rect",color:"#ffffff",scale:[4.5,.32,1],position:[0,-2.6,-3.3],rotation:[.38,0,0]}),l.jsx($,{intensity:7,form:"rect",color:"#ffffff",scale:[5,1.1,1],position:[.5,6.2,-1.2],rotation:[Math.PI/2.35,.12,0]})]})]})}const et=(e,t,s)=>{const r=U.clamp((s-e)/Math.max(1e-6,t-e),0,1);return r*r*(3-2*r)};function Lr(e,{deadZone:t=.15,easePower:s=1.5,curvePower:r=1.6}={}){const n=M=>U.clamp((M-t)/(1-t),0,1),a=Math.max(0,e),i=Math.max(0,-e),o=Math.pow(n(a),s),u=Math.pow(n(i),s),c=Math.pow(o,r),h=Math.pow(u,r),d=et(.62,.95,c),m=et(.62,.95,h),f=U.clamp(Math.pow(m,.88),0,1),v=U.clamp(Math.pow(d,.88),0,1),x=Math.max(f,v);return{leftOpacity:m,rightOpacity:d,aboutBlurAmount:f,contactBlurAmount:v,overlayBlurAmount:x,indicatorOpacity:1-Math.min(1,Math.abs(e)/t)}}const tt=360,Fr=240,kr=120,zr=120,Se=2e3,Y=()=>typeof performance<"u"?performance.now():Date.now(),ue=e=>Math.max(0,Math.min(1,e)),re=(e,t,s)=>{e.push(t),e.length>s&&e.shift()},Hr=(e,t)=>{if(!e.length)return 0;const s=[...e].sort((n,a)=>n-a),r=Math.min(s.length-1,Math.floor((s.length-1)*t));return s[r]},D=(e,t=2)=>Number(e.toFixed(t)),Gr=()=>{if(typeof window>"u")return!1;if(new URLSearchParams(window.location.search).get("debugScroll")==="1")return!0;try{return window.localStorage.getItem("velosteDebugScroll")==="1"}catch{return!1}};class jr{enabled=Gr();frameTimesMs=[];frameTs=[];inputEvents=[];longTasks=[];thresholdEvents=[];pCurrent=0;pTarget=0;overlayBlur=0;leftOpacity=0;rightOpacity=0;indicatorOpacity=1;scrollCurveConfig=null;recordFrame({dtSeconds:t,pCurrent:s,pTarget:r}){if(!this.enabled)return;const n=Y(),a=t*1e3;re(this.frameTimesMs,a,tt),re(this.frameTs,n,tt),this.pCurrent=s,this.pTarget=r}recordDerived({overlayBlur:t,leftOpacity:s,rightOpacity:r,indicatorOpacity:n}){this.enabled&&(this.overlayBlur=ue(t),this.leftOpacity=ue(s),this.rightOpacity=ue(r),this.indicatorOpacity=ue(n))}recordInput(t){this.enabled&&re(this.inputEvents,t,Fr)}recordLongTask(t){this.enabled&&re(this.longTasks,{t:Y(),duration:Math.max(0,t)},kr)}recordThreshold(t,s){this.enabled&&re(this.thresholdEvents,{t:Y(),name:t,active:s},zr)}setCurveConfig(t){this.enabled&&(this.scrollCurveConfig=t)}recentFilter(t,s){const r=Y()-s;return t.filter(n=>n.t>=r)}getSnapshot(t=Se){if(!this.enabled)return{enabled:!1,fpsAvg:0,fpsP95:0,frameTimeAvgMs:0,frameTimeP95Ms:0,worstFrameMs:0,droppedPct:0,longTaskCount:0,longTaskMaxMs:0,wheelPerSec:0,touchPerSec:0,consumedInputPct:0,clampedInputPct:0,maxDeltaP:0,pCurrent:0,pTarget:0,overlayBlur:0,leftOpacity:0,rightOpacity:0,indicatorOpacity:1,sampleCount:0};const s=Y()-t,r=this.frameTimesMs.filter((w,b)=>this.frameTs[b]>=s),n=r.length,a=n>0?r.reduce((w,b)=>w+b,0)/n:0,i=Hr(r,.95),o=r.length?Math.max(...r):0,u=r.filter(w=>w>20).length,c=this.recentFilter(this.inputEvents,t),h=c.filter(w=>w.mode==="wheel").length,d=c.filter(w=>w.mode==="touch").length,m=c.filter(w=>w.consumed).length,f=c.filter(w=>w.clamped).length,v=c.length?Math.max(...c.map(w=>Math.abs(w.deltaP))):0,x=this.recentFilter(this.longTasks,t),M=x.length?Math.max(...x.map(w=>w.duration)):0;return{enabled:!0,fpsAvg:D(a>0?1e3/a:0,1),fpsP95:D(i>0?1e3/i:0,1),frameTimeAvgMs:D(a,2),frameTimeP95Ms:D(i,2),worstFrameMs:D(o,2),droppedPct:D(n>0?u/n*100:0,1),longTaskCount:x.length,longTaskMaxMs:D(M,1),wheelPerSec:D(h*1e3/Math.max(1,t),1),touchPerSec:D(d*1e3/Math.max(1,t),1),consumedInputPct:D(c.length?m/c.length*100:0,1),clampedInputPct:D(c.length?f/c.length*100:0,1),maxDeltaP:D(v,4),pCurrent:D(this.pCurrent,4),pTarget:D(this.pTarget,4),overlayBlur:D(this.overlayBlur,3),leftOpacity:D(this.leftOpacity,3),rightOpacity:D(this.rightOpacity,3),indicatorOpacity:D(this.indicatorOpacity,3),sampleCount:n}}getSummaryLine(t=Se){const s=this.getSnapshot(t);return s.enabled?[`fps ${s.fpsAvg} (p95 ${s.fpsP95})`,`ft ${s.frameTimeAvgMs}ms (p95 ${s.frameTimeP95Ms}ms)`,`drop ${s.droppedPct}%`,`long ${s.longTaskCount}/${s.longTaskMaxMs}ms`,`wheel ${s.wheelPerSec}/s`,`max dP ${s.maxDeltaP}`,`p ${s.pCurrent} -> ${s.pTarget}`,`blur ${s.overlayBlur}`].join(" | "):"scroll-debug disabled"}buildReport(t=Se){return{snapshot:this.getSnapshot(t),recentThresholdEvents:this.recentFilter(this.thresholdEvents,t).map(s=>({ageMs:D(Y()-s.t,1),name:s.name,active:s.active})),curveConfig:this.scrollCurveConfig,generatedAtIso:new Date().toISOString()}}}const I=new jr;typeof window<"u"&&I.enabled&&(window.velosteScrollDebugReport=()=>I.buildReport());const Vr=.88,Wr=.72,$r=.88,Kr=.72,qr=.7,Xr=.55,st=1.6,Yr=.01;function Qr(e,t){return Math.round(e*t)/t}function de(e,t,s,r,n,a=i=>i.toFixed(3)){const i=Qr(n,1/Yr);t[s]!==i&&(t[s]=i,e.style.setProperty(r,a(i)))}function Zr({groupRef:e,cssRootRef:t,maxYaw:s,deadZone:r=.15,easePower:n=1.5,curvePower:a=1.6}){const{pRef:i,sceneRefs:o}=ee(),u=p.useRef(!1),c=p.useRef(!1),h=p.useRef(!1),d=p.useRef(!1),m=p.useRef({});return p.useEffect(()=>{const f=t?.current;return()=>{document.documentElement.classList.remove("veloste-panel-open","veloste-light");const v=f??document.documentElement;v.style.removeProperty("--veloste-about-open"),v.style.removeProperty("--veloste-left-opacity"),v.style.removeProperty("--veloste-right-opacity"),v.style.removeProperty("--veloste-indicator-opacity")}},[t]),Z(()=>{const f=Lr(i.current,{deadZone:r,easePower:n,curvePower:a}),{leftOpacity:v,rightOpacity:x,overlayBlurAmount:M,indicatorOpacity:w}=f;I.setCurveConfig({deadZone:r,easePower:n,curvePower:a}),I.recordDerived({overlayBlur:M,leftOpacity:v,rightOpacity:x,indicatorOpacity:w}),e.current&&(e.current.rotation.y=i.current*s);const b=M<.02?0:M;o.glow.current=b,o.lightBoost.current=1+b*.6,o.overlayBlur.current=b;{const g=t?.current??document.documentElement,_=m.current;de(g,_,"open","--veloste-about-open",M),de(g,_,"leftOpacity","--veloste-left-opacity",Math.pow(v,st)),de(g,_,"rightOpacity","--veloste-right-opacity",Math.pow(x,st)),de(g,_,"indicatorOpacity","--veloste-indicator-opacity",w);const C=M>.02;C!==c.current&&(c.current=C,document.documentElement.classList.toggle("veloste-panel-open",C),I.recordThreshold("panelOpen",C));const y=u.current?M>Xr:M>qr;y!==u.current&&(u.current=y,document.documentElement.classList.toggle("veloste-light",y),I.recordThreshold("lightPage",y))}const S=h.current?v>Wr:v>Vr;S!==h.current&&(h.current=S,I.recordThreshold("leftInteractive",S),window.dispatchEvent(new CustomEvent("veloste:leftInteractive",{detail:{active:S}})));const B=d.current?x>Kr:x>$r;B!==d.current&&(d.current=B,I.recordThreshold("rightInteractive",B),window.dispatchEvent(new CustomEvent("veloste:rightInteractive",{detail:{active:B}})))}),null}function Jr({smooth:e,children:t}){const s=p.useRef(0),r=p.useRef(0),n=p.useRef(0),a=p.useRef(1),i=p.useRef(0),o=p.useMemo(()=>({pRef:s,pTargetRef:r,smooth:e,sceneRefs:{glow:n,lightBoost:a,overlayBlur:i}}),[e]);return l.jsx(xt.Provider,{value:o,children:t})}function en({children:e}){const{pRef:t,pTargetRef:s,smooth:r}=ee(),n=p.useRef(0),a=me(i=>i.invalidate);return p.useEffect(()=>{const i=o=>{const u=o.detail;if(!u||!Number.isFinite(u.p))return;const c=U.clamp(u.p,-1,1);I.recordInput({t:performance.now(),mode:"api",deltaP:c-s.current,consumed:!0,clamped:c!==u.p}),u.immediate&&(t.current=c,n.current=0),s.current=c,a()};return window.addEventListener("veloste:setProgress",i),()=>window.removeEventListener("veloste:setProgress",i)},[a,t,s]),Z((i,o)=>{const u=87*-Math.log(r),c=Math.min(o,1/30),h=t.current,d=s.current,m=d-h,f=n.current;if(Math.abs(m)>1e-4||Math.abs(f)>.001){const v=u*u*m-2*u*f;n.current=f+v*c,t.current=U.clamp(h+n.current*c,-1,1),i.invalidate()}else h!==d&&(t.current=d,n.current=0,i.invalidate());I.recordFrame({dtSeconds:o,pCurrent:t.current,pTarget:s.current})}),l.jsx(l.Fragment,{children:e})}function tn({ticksToMax:e,notchSize:t,polarity:s,children:r}){const{pTargetRef:n}=ee(),a=me(i=>i.invalidate);return p.useEffect(()=>{const i=g=>U.clamp(g,-1,1),o=()=>n.current<=-.999999,u=()=>n.current>=.999999,c=g=>-(g/t)*s/e,h=g=>!(g>0&&u()||g<0&&o()),d=(g,_)=>{if(!(g instanceof Element))return!1;const C=g.closest(".about-scroll, .contact-scroll");if(!C||getComputedStyle(C).overflowY==="hidden")return!1;const y=C.scrollHeight-C.clientHeight;return y<=1?!1:_>0?C.scrollTop<y-1:_<0?C.scrollTop>1:!1},m=g=>{if(g.ctrlKey)return;const _=Et(g);if(d(g.target,_))return;const C=c(_),N=n.current+C,P=i(N),z=h(C);I.recordInput({t:performance.now(),mode:"wheel",deltaP:C,consumed:z,clamped:Math.abs(P-N)>1e-9}),z&&(g.preventDefault(),n.current=P,a())};let f=0,v=!1,x=!1;const M=g=>{g.touches.length===1&&(v=!0,x=!1,f=g.touches[0].clientY)},w=g=>{if(!v||g.touches.length!==1)return;const _=g.touches[0].clientY,C=f-_;if(f=_,x)return;if(d(g.target,C)||!g.cancelable){x=!0;return}const y=c(C),P=n.current+y,z=i(P),j=h(y);I.recordInput({t:performance.now(),mode:"touch",deltaP:y,consumed:j,clamped:Math.abs(z-P)>1e-9}),j&&(g.preventDefault(),n.current=z,a())},b=()=>{v=!1,x=!1},S=()=>{const g=window.location.hash;g!=="#about"&&g!=="#contact"||(n.current=i(g==="#about"?-1:1),a())};S();const B=nt();return B&&(n.current=i(n.current+c(B)),a()),window.addEventListener("wheel",m,{passive:!1}),window.addEventListener("touchstart",M,{passive:!0}),window.addEventListener("touchmove",w,{passive:!1}),window.addEventListener("touchend",b,{passive:!0}),window.addEventListener("hashchange",S),()=>{window.removeEventListener("hashchange",S),window.removeEventListener("wheel",m),window.removeEventListener("touchstart",M),window.removeEventListener("touchmove",w),window.removeEventListener("touchend",b)}},[e,t,s,n,a]),l.jsx(l.Fragment,{children:r})}function sn({children:e,ticksToMax:t=24,notchSize:s=120,polarity:r=1,smooth:n=.85}){return l.jsx(Jr,{smooth:n,children:l.jsx(tn,{ticksToMax:t,notchSize:s,polarity:r,children:l.jsx(en,{children:e})})})}const Ee=2e3,rn={enabled:!1,fpsAvg:0,fpsP95:0,frameTimeAvgMs:0,frameTimeP95Ms:0,worstFrameMs:0,droppedPct:0,longTaskCount:0,longTaskMaxMs:0,wheelPerSec:0,touchPerSec:0,consumedInputPct:0,clampedInputPct:0,maxDeltaP:0,pCurrent:0,pTarget:0,overlayBlur:0,leftOpacity:0,rightOpacity:0,indicatorOpacity:1,sampleCount:0};function nn(){const[e,t]=p.useState(rn);return p.useEffect(()=>{if(!I.enabled)return;const s=window.setInterval(()=>{t(I.getSnapshot(Ee))},250),r=window.setInterval(()=>{console.info(`[scroll-debug] ${I.getSummaryLine(Ee)}`)},Ee);return()=>{window.clearInterval(s),window.clearInterval(r)}},[]),p.useEffect(()=>{if(!I.enabled||typeof PerformanceObserver>"u")return;const s=new PerformanceObserver(r=>{for(const n of r.getEntries())I.recordLongTask(n.duration)});try{s.observe({type:"longtask",buffered:!0})}catch{return}return()=>s.disconnect()},[]),I.enabled?l.jsx("aside",{"aria-live":"off",style:{position:"absolute",top:10,right:10,zIndex:30,pointerEvents:"none",userSelect:"text",background:"rgba(0, 0, 0, 0.65)",color:"#d8f1ff",border:"1px solid rgba(152, 220, 255, 0.35)",borderRadius:8,padding:"8px 10px",font:"11px/1.35 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",minWidth:240,whiteSpace:"pre"},children:[`fps ${e.fpsAvg} | p95 ${e.fpsP95}`,`ft ${e.frameTimeAvgMs}ms | p95 ${e.frameTimeP95Ms}ms`,`drop ${e.droppedPct}% | worst ${e.worstFrameMs}ms`,`long ${e.longTaskCount} | max ${e.longTaskMaxMs}ms`,`wheel ${e.wheelPerSec}/s touch ${e.touchPerSec}/s`,`consume ${e.consumedInputPct}% clamp ${e.clampedInputPct}%`,`max dP ${e.maxDeltaP}`,`p ${e.pCurrent} -> ${e.pTarget}`,`L ${e.leftOpacity}  R ${e.rightOpacity}`,`blur ${e.overlayBlur}  ind ${e.indicatorOpacity}`].join(`
`)}):null}function an({onOpenWork:e,onCloseWork:t,onPrefetchWork:s}){return p.useEffect(()=>{const r=document.getElementById("home-nav"),n=document.getElementById("work");let a=null;function i(h,d){const m=d.detail.active,f=document.getElementById(h);m?(a=h,f.setAttribute("aria-current","location")):(a===h&&(a=null),f.removeAttribute("aria-current"))}const o=h=>i("about",h),u=h=>i("contact",h);function c(h){if(h.defaultPrevented||h.button!==0||h.metaKey||h.ctrlKey||h.shiftKey||h.altKey||!document.documentElement.classList.contains("scene-ready"))return;const d=h.target instanceof Element?h.target.closest("a"):null;if(!d||!["home","about","work","contact"].includes(d.id))return;if(h.preventDefault(),d.id==="home"){t(),window.dispatchEvent(new CustomEvent("veloste:setProgress",{detail:{p:0,immediate:!0}}));return}const m=!!r.closest("dialog[open]");if(m&&t(),d.id==="work")m||e();else{const f=!m&&a===d.id?0:d.id==="about"?-1:1;window.dispatchEvent(new CustomEvent("veloste:setProgress",{detail:{p:f}}))}}return r.addEventListener("click",c),n.addEventListener("mouseenter",s),n.addEventListener("focus",s),window.addEventListener("veloste:leftInteractive",o),window.addEventListener("veloste:rightInteractive",u),()=>{r.removeEventListener("click",c),n.removeEventListener("mouseenter",s),n.removeEventListener("focus",s),window.removeEventListener("veloste:leftInteractive",o),window.removeEventListener("veloste:rightInteractive",u),r.querySelector("[aria-current]")?.removeAttribute("aria-current")}},[e,t,s]),null}function on(){if(typeof window>"u")return 0;const e=window.visualViewport;return e?.height?e.height:window.innerHeight}function ln(){p.useEffect(()=>{const e=()=>{const s=on();document.documentElement.style.setProperty("--vh",`${s*.01}px`)};e(),window.addEventListener("resize",e);const t=window.visualViewport;return t?.addEventListener("resize",e),t?.addEventListener("scroll",e),()=>{window.removeEventListener("resize",e),t?.removeEventListener("resize",e),t?.removeEventListener("scroll",e)}},[])}const bt=()=>Tt(()=>import("./WorkPane-Ce4UtwAa.js"),__vite__mapDeps([0,1])),cn=p.lazy(bt);function un(){const[e,t]=p.useState(1.5);return p.useEffect(()=>{const s=()=>{const r=window.innerWidth;t(r<480?1.15:r<768?1.35:1.5)};return s(),window.addEventListener("resize",s),()=>window.removeEventListener("resize",s)},[]),e}function dn(){return p.useEffect(()=>(document.documentElement.classList.add("scene-ready"),()=>document.documentElement.classList.remove("scene-ready")),[]),null}const hn=A.memo(function({groupRef:t,cssRootRef:s,maxYaw:r,deadZone:n,easePower:a,curvePower:i,groupZ:o,maxDpr:u,toneMappingExposure:c}){return l.jsx(Mt,{className:"logo-canvas",frameloop:"demand",dpr:[1,Math.min(u,typeof window<"u"?window.devicePixelRatio:1)],gl:{alpha:!0,antialias:!1,powerPreference:"high-performance",toneMapping:Ft,toneMappingExposure:c},style:{background:"transparent",touchAction:"none"},camera:{position:[0,0,7],fov:80},children:l.jsx(p.Suspense,{fallback:null,children:l.jsxs(sn,{ticksToMax:7,notchSize:48,polarity:1,smooth:.88,children:[l.jsx(Zr,{groupRef:t,cssRootRef:s,maxYaw:r,deadZone:n,easePower:a,curvePower:i}),l.jsx(dn,{}),l.jsx(Or,{}),l.jsxs("group",{ref:t,position:[0,0,o],children:[l.jsx(mr,{rotation:[0,Math.PI*1.5,0]}),l.jsx(br,{groupWorldZ:o})]}),l.jsxs(ur,{multisampling:u>1.25?2:0,children:[l.jsx(hr,{intensity:.36,luminanceThreshold:.72,luminanceSmoothing:.18,mipmapBlur:!0}),l.jsx(fr,{offset:.32,darkness:.72})]})]})})})}),fn=()=>{ln();const e=p.useRef(null),t=p.useRef(null),s=1,r=U.degToRad(40),n=un(),a=.15,i=1.5,o=1.6,u={whites:52,highlights:46,shadows:-76,blacks:-86},c=B=>U.clamp(B/100,-1,1),h=1+c(u.whites)*.22+c(u.highlights)*.2-Math.abs(c(u.shadows))*.06-Math.abs(c(u.blacks))*.05,[d,m]=p.useState(!1),[f,v]=p.useState(!1),[x,M]=p.useState(!1),w=p.useCallback(()=>M(!0),[]),b=p.useCallback(()=>M(!1),[]),S=p.useCallback(()=>{bt()},[]);return p.useEffect(()=>{const B=y=>{const N=y.detail.active;m(N)},g=y=>{const N=y.detail.active;v(N)},_=()=>M(!0),C=()=>{const y=window.location.hash;y==="#work"?M(!0):(y==="#about"||y==="#contact")&&M(!1)};return C(),window.addEventListener("veloste:leftInteractive",B),window.addEventListener("veloste:rightInteractive",g),window.addEventListener("veloste:openWork",_),window.addEventListener("hashchange",C),()=>{window.removeEventListener("veloste:leftInteractive",B),window.removeEventListener("veloste:rightInteractive",g),window.removeEventListener("veloste:openWork",_),window.removeEventListener("hashchange",C)}},[]),l.jsxs("div",{className:"logo-wrap",ref:t,children:[l.jsx("div",{className:"bg-text",children:"VELOSTE"}),l.jsx("div",{className:"logo-about-plate","aria-hidden":!0}),l.jsx(hn,{groupRef:e,cssRootRef:t,maxYaw:r,deadZone:a,easePower:i,curvePower:o,groupZ:s,maxDpr:n,toneMappingExposure:h}),l.jsx(Nr,{leftInteractive:d,rightInteractive:f}),l.jsx(an,{onOpenWork:w,onCloseWork:b,onPrefetchWork:S}),x&&l.jsx(p.Suspense,{fallback:null,children:l.jsx(cn,{onClose:b})}),l.jsx(nn,{})]})};function rt(){nt(),document.documentElement.classList.remove("scene-ready","veloste-light","veloste-panel-open")}function wn(){const e=document.getElementById("root"),t=St.createRoot(e,{onUncaughtError:rt});e.addEventListener("webglcontextlost",()=>{rt(),t.unmount()},{capture:!0,once:!0}),t.render(l.jsx(p.StrictMode,{children:l.jsx(fn,{})}))}export{wn as mountScene};
