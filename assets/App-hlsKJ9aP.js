const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/WorkPane-Ce4UtwAa.js","assets/index-Dhzgwp_K.js"])))=>i.map(i=>d[i]);
import{r as f,j as l,f as D}from"./index-Dhzgwp_K.js";import{c as wt}from"./decode-DgxywZNb.js";import{_ as St}from"./index-DS31os_C.js";import{b as Te,u as Z,e as Et,C as Tt}from"./r3f-BxuALtls.js";import{g as N,U as q,S as O,r as yt,s as Mt,t as Rt,u as nt,v as j,w as he,x as Bt,C as Q,y as fe,z as J,I as ye,f as it,J as at,b as Be,O as _t,K as Ct,X as ae,q as ne,Y as W,Z as Ut,_ as X,$ as y,a0 as ot,a1 as lt,a2 as ct,P as Pt,a3 as Dt,j as At,a4 as _e,a5 as Ce,H as It,N as Nt,a6 as A,A as Ot}from"./three-DfGq3UBx.js";import{u as ut,B as Lt,E as Ft,L as $}from"./drei-DhlnLcdF.js";var kt=(()=>{const e=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),t=new Float32Array([0,0,2,0,0,2]),s=new At;return s.setAttribute("position",new _e(e,3)),s.setAttribute("uv",new _e(t,2)),s})(),k=class Ee{static get fullscreenGeometry(){return kt}constructor(t="Pass",s=new Be,r=new _t){this.name=t,this.renderer=null,this.scene=s,this.camera=r,this.screen=null,this.rtt=!0,this.needsSwap=!0,this.needsDepthBlit=!1,this.needsDepthTexture=!1,this.enabled=!0}get renderToScreen(){return!this.rtt}set renderToScreen(t){if(this.rtt===t){const s=this.fullscreenMaterial;s!==null&&(s.needsUpdate=!0),this.rtt=!t}}set mainScene(t){}set mainCamera(t){}setRenderer(t){this.renderer=t}isEnabled(){return this.enabled}setEnabled(t){this.enabled=t}get fullscreenMaterial(){return this.screen!==null?this.screen.material:null}set fullscreenMaterial(t){let s=this.screen;s!==null?s.material=t:(s=new Ct(Ee.fullscreenGeometry,t),s.frustumCulled=!1,this.scene===null&&(this.scene=new Be),this.scene.add(s),this.screen=s)}getFullscreenMaterial(){return this.fullscreenMaterial}setFullscreenMaterial(t){this.fullscreenMaterial=t}getDepthTexture(){return null}setDepthTexture(t,s=J){}render(t,s,r,n,i){throw new Error("Render method not implemented!")}setSize(t,s){}initialize(t,s,r){}dispose(){for(const t of Object.keys(this)){const s=this[t];(s instanceof j||s instanceof ot||s instanceof lt||s instanceof Ee)&&this[t].dispose()}this.fullscreenMaterial!==null&&this.fullscreenMaterial.dispose()}},zt=class extends k{constructor(){super("ClearMaskPass",null,null),this.needsSwap=!1}render(e,t,s,r,n){const i=e.state.buffers.stencil;i.setLocked(!1),i.setTest(!1)}},Ht=`#ifdef COLOR_WRITE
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
}`,dt="varying vec2 vUv;void main(){vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,1.0,1.0);}",ht=class extends W{constructor(){super({name:"CopyMaterial",defines:{COLOR_SPACE_CONVERSION:"1",DEPTH_PACKING:"0",COLOR_WRITE:"1"},uniforms:{inputBuffer:new y(null),depthBuffer:new y(null),channelWeights:new y(null),opacity:new y(1)},blending:X,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Ht,vertexShader:dt}),this.depthFunc=Dt}get inputBuffer(){return this.uniforms.inputBuffer.value}set inputBuffer(e){const t=e!==null;this.colorWrite!==t&&(t?this.defines.COLOR_WRITE=!0:delete this.defines.COLOR_WRITE,this.colorWrite=t,this.needsUpdate=!0),this.uniforms.inputBuffer.value=e}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(e){const t=e!==null;this.depthWrite!==t&&(t?this.defines.DEPTH_WRITE=!0:delete this.defines.DEPTH_WRITE,this.depthTest=t,this.depthWrite=t,this.needsUpdate=!0),this.uniforms.depthBuffer.value=e}set depthPacking(e){this.defines.DEPTH_PACKING=e.toFixed(0),this.needsUpdate=!0}get colorSpaceConversion(){return this.defines.COLOR_SPACE_CONVERSION!==void 0}set colorSpaceConversion(e){this.colorSpaceConversion!==e&&(e?this.defines.COLOR_SPACE_CONVERSION=!0:delete this.defines.COLOR_SPACE_CONVERSION,this.needsUpdate=!0)}get channelWeights(){return this.uniforms.channelWeights.value}set channelWeights(e){e!==null?(this.defines.USE_WEIGHTS="1",this.uniforms.channelWeights.value=e):delete this.defines.USE_WEIGHTS,this.needsUpdate=!0}setInputBuffer(e){this.uniforms.inputBuffer.value=e}getOpacity(e){return this.uniforms.opacity.value}setOpacity(e){this.uniforms.opacity.value=e}},Gt=class extends k{constructor(e,t=!0){super("CopyPass"),this.fullscreenMaterial=new ht,this.needsSwap=!1,this.renderTarget=e,e===void 0&&(this.renderTarget=new j(1,1,{minFilter:he,magFilter:he,stencilBuffer:!1,depthBuffer:!1}),this.renderTarget.texture.name="CopyPass.Target"),this.autoResize=t}get resize(){return this.autoResize}set resize(e){this.autoResize=e}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}setAutoResizeEnabled(e){this.autoResize=e}render(e,t,s,r,n){this.fullscreenMaterial.inputBuffer=t.texture,e.setRenderTarget(this.renderToScreen?null:this.renderTarget),e.render(this.scene,this.camera)}setSize(e,t){this.autoResize&&this.renderTarget.setSize(e,t)}initialize(e,t,s){s!==void 0&&(this.renderTarget.texture.type=s,s!==q?this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1":e!==null&&e.outputColorSpace===O&&(this.renderTarget.texture.colorSpace=O))}},Ue=new Q,ft=class extends k{constructor(e=!0,t=!0,s=!1){super("ClearPass",null,null),this.needsSwap=!1,this.color=e,this.depth=t,this.stencil=s,this.overrideClearColor=null,this.overrideClearAlpha=-1}setClearFlags(e,t,s){this.color=e,this.depth=t,this.stencil=s}getOverrideClearColor(){return this.overrideClearColor}setOverrideClearColor(e){this.overrideClearColor=e}getOverrideClearAlpha(){return this.overrideClearAlpha}setOverrideClearAlpha(e){this.overrideClearAlpha=e}render(e,t,s,r,n){const i=this.overrideClearColor,a=this.overrideClearAlpha,o=e.getClearAlpha(),u=i!==null,c=a>=0;u?(e.getClearColor(Ue),e.setClearColor(i,c?a:o)):c&&e.setClearAlpha(a),e.setRenderTarget(this.renderToScreen?null:t),e.clear(this.color,this.depth,this.stencil),u?e.setClearColor(Ue,o):c&&e.setClearAlpha(o)}},jt=class extends k{constructor(e,t){super("MaskPass",e,t),this.needsSwap=!1,this.clearPass=new ft(!1,!1,!0),this.inverse=!1}set mainScene(e){this.scene=e}set mainCamera(e){this.camera=e}get inverted(){return this.inverse}set inverted(e){this.inverse=e}get clear(){return this.clearPass.enabled}set clear(e){this.clearPass.enabled=e}getClearPass(){return this.clearPass}isInverted(){return this.inverted}setInverted(e){this.inverted=e}render(e,t,s,r,n){const i=e.getContext(),a=e.state.buffers,o=this.scene,u=this.camera,c=this.clearPass,h=this.inverted?0:1,d=1-h;a.color.setMask(!1),a.depth.setMask(!1),a.color.setLocked(!0),a.depth.setLocked(!0),a.stencil.setTest(!0),a.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.stencil.setFunc(i.ALWAYS,h,4294967295),a.stencil.setClear(d),a.stencil.setLocked(!0),this.clearPass.enabled&&(this.renderToScreen?c.render(e,null):(c.render(e,t),c.render(e,s))),this.renderToScreen?(e.setRenderTarget(null),e.render(o,u)):(e.setRenderTarget(t),e.render(o,u),e.setRenderTarget(s),e.render(o,u)),a.color.setLocked(!1),a.depth.setLocked(!1),a.stencil.setLocked(!1),a.stencil.setFunc(i.EQUAL,1,4294967295),a.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.stencil.setLocked(!0)}},ve=1/1e3,Vt=1e3,Wt=class{constructor(){this.startTime=performance.now(),this.previousTime=0,this.currentTime=0,this._delta=0,this._elapsed=0,this._fixedDelta=1e3/60,this.timescale=1,this.useFixedDelta=!1,this._autoReset=!1}get autoReset(){return this._autoReset}set autoReset(e){typeof document<"u"&&document.hidden!==void 0&&(e?document.addEventListener("visibilitychange",this):document.removeEventListener("visibilitychange",this),this._autoReset=e)}get delta(){return this._delta*ve}get fixedDelta(){return this._fixedDelta*ve}set fixedDelta(e){this._fixedDelta=e*Vt}get elapsed(){return this._elapsed*ve}update(e){this.useFixedDelta?this._delta=this.fixedDelta:(this.previousTime=this.currentTime,this.currentTime=(e!==void 0?e:performance.now())-this.startTime,this._delta=this.currentTime-this.previousTime),this._delta*=this.timescale,this._elapsed+=this._delta}reset(){this._delta=0,this._elapsed=0,this.currentTime=performance.now()-this.startTime}getDelta(){return this.delta}getElapsed(){return this.elapsed}handleEvent(e){document.hidden||(this.currentTime=performance.now()-this.startTime)}dispose(){this.autoReset=!1}},$t=class{constructor(e=null,{depthBuffer:t=!0,stencilBuffer:s=!1,multisampling:r=0,frameBufferType:n}={}){this.renderer=null,this.inputBuffer=this.createBuffer(t,s,n,r),this.outputBuffer=this.inputBuffer.clone(),this.copyPass=new Gt,this.depthTexture=null,this.depthRenderTarget=null,this.passes=[],this.timer=new Wt,this.autoRenderToScreen=!0,this.setRenderer(e)}get multisampling(){return this.inputBuffer.samples}set multisampling(e){const t=this.inputBuffer,s=this.multisampling;s>0&&e>0?(this.inputBuffer.samples=e,this.outputBuffer.samples=e,this.inputBuffer.dispose(),this.outputBuffer.dispose()):s!==e&&(this.inputBuffer.dispose(),this.outputBuffer.dispose(),this.inputBuffer=this.createBuffer(t.depthBuffer,t.stencilBuffer,t.texture.type,e),this.outputBuffer=this.inputBuffer.clone())}getTimer(){return this.timer}getRenderer(){return this.renderer}setRenderer(e){if(this.renderer=e,e!==null){const t=e.getSize(new N),s=e.getContext().getContextAttributes().alpha,r=this.inputBuffer.texture.type;r===q&&e.outputColorSpace===O&&(this.inputBuffer.texture.colorSpace=O,this.outputBuffer.texture.colorSpace=O,this.inputBuffer.dispose(),this.outputBuffer.dispose()),e.autoClear=!1,this.setSize(t.width,t.height);for(const n of this.passes)n.initialize(e,s,r)}}replaceRenderer(e,t=!0){const s=this.renderer,r=s.domElement.parentNode;return this.setRenderer(e),t&&r!==null&&(r.removeChild(s.domElement),r.appendChild(e.domElement)),s}createDepthTexture(){const e=this.inputBuffer,t=new yt;this.depthTexture=t,e.stencilBuffer?(t.format=Mt,t.type=Rt):t.type=nt;const s=t.clone();return s.name="EffectComposer.StableDepth",this.depthRenderTarget=new j(e.width,e.height,{depthBuffer:!0,stencilBuffer:e.stencilBuffer,depthTexture:s}),s}blitDepthBuffer(e){const t=this.renderer,s=this.depthRenderTarget,r=t.properties,n=t.getContext();t.setRenderTarget(s);const i=r.get(e).__webglFramebuffer,a=r.get(s).__webglFramebuffer,o=e.stencilBuffer?n.DEPTH_BUFFER_BIT|n.STENCIL_BUFFER_BIT:n.DEPTH_BUFFER_BIT;n.bindFramebuffer(n.READ_FRAMEBUFFER,i),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,a),n.blitFramebuffer(0,0,e.width,e.height,0,0,s.width,s.height,o,n.NEAREST),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),t.setRenderTarget(null)}deleteDepthTexture(){if(this.depthTexture!==null){this.depthTexture.dispose(),this.depthTexture=null,this.depthRenderTarget.dispose(),this.depthRenderTarget=null,this.inputBuffer.depthTexture=null,this.outputBuffer.depthTexture=null;for(const e of this.passes)e.setDepthTexture(null)}}createBuffer(e,t,s,r){const n=this.renderer,i=n===null?new N:n.getDrawingBufferSize(new N),a={minFilter:he,magFilter:he,stencilBuffer:t,depthBuffer:e,type:s},o=new j(i.width,i.height,a);return r>0&&(o.samples=r),s===q&&n!==null&&n.outputColorSpace===O&&(o.texture.colorSpace=O),o.texture.name="EffectComposer.Buffer",o.texture.generateMipmaps=!1,o}setMainScene(e){for(const t of this.passes)t.mainScene=e}setMainCamera(e){for(const t of this.passes)t.mainCamera=e}addPass(e,t){const s=this.passes,r=this.renderer,n=r.getDrawingBufferSize(new N),i=r.getContext().getContextAttributes().alpha,a=this.inputBuffer.texture.type;if(e.renderer=r,e.setSize(n.width,n.height),e.initialize(r,i,a),this.autoRenderToScreen&&(s.length>0&&(s[s.length-1].renderToScreen=!1),e.renderToScreen&&(this.autoRenderToScreen=!1)),t!==void 0?s.splice(t,0,e):s.push(e),this.autoRenderToScreen&&(s[s.length-1].renderToScreen=!0),e.needsDepthTexture||this.depthTexture!==null)if(this.depthTexture===null){const o=this.createDepthTexture();for(e of s)e.setDepthTexture(o)}else{const o=this.depthRenderTarget.depthTexture;e.setDepthTexture(o)}}removePass(e){const t=this.passes,s=t.indexOf(e);if(s!==-1&&t.splice(s,1).length>0){if(this.depthTexture!==null){const i=(o,u)=>o||u.needsDepthTexture;if(!t.reduce(i,!1)){const o=this.depthRenderTarget.depthTexture;e.getDepthTexture()===o&&e.setDepthTexture(null),this.deleteDepthTexture()}}this.autoRenderToScreen&&s===t.length&&(e.renderToScreen=!1,t.length>0&&(t[t.length-1].renderToScreen=!0))}}removeAllPasses(){const e=this.passes;this.deleteDepthTexture(),e.length>0&&(this.autoRenderToScreen&&(e[e.length-1].renderToScreen=!1),this.passes=[])}render(e){const t=this.renderer,s=this.copyPass;let r=this.inputBuffer,n=this.outputBuffer,i,a=!1;e===void 0&&(this.timer.update(),e=this.timer.getDelta());for(const o of this.passes)if(o.enabled){if(r.depthTexture=this.depthTexture,n.depthTexture=null,o.render(t,r,n,e,a),o.needsDepthBlit&&this.depthRenderTarget!==null&&this.blitDepthBuffer(r),o.needsSwap){if(a){s.renderToScreen=o.renderToScreen;const u=t.getContext(),c=t.state.buffers.stencil;c.setFunc(u.NOTEQUAL,1,4294967295),s.render(t,r,n,e,a),c.setFunc(u.EQUAL,1,4294967295)}i=r,r=n,n=i}o instanceof jt?a=!0:o instanceof zt&&(a=!1)}}setSize(e,t,s){const r=this.renderer,n=r.getSize(new N);(e===void 0||t===void 0)&&(e=n.width,t=n.height),(n.width!==e||n.height!==t)&&r.setSize(e,t,s);const i=r.getDrawingBufferSize(new N);this.inputBuffer.setSize(i.width,i.height),this.outputBuffer.setSize(i.width,i.height),this.depthRenderTarget!==null&&this.depthRenderTarget.setSize(i.width,i.height);for(const a of this.passes)a.setSize(i.width,i.height)}reset(){this.dispose(),this.autoRenderToScreen=!0}dispose(){for(const e of this.passes)e.dispose();this.passes=[],this.inputBuffer!==null&&this.inputBuffer.dispose(),this.outputBuffer!==null&&this.outputBuffer.dispose(),this.deleteDepthTexture(),this.copyPass.dispose(),this.timer.dispose(),k.fullscreenGeometry.dispose()}},K={NONE:0,DEPTH:1,CONVOLUTION:2},R={FRAGMENT_HEAD:"FRAGMENT_HEAD",FRAGMENT_MAIN_UV:"FRAGMENT_MAIN_UV",FRAGMENT_MAIN_IMAGE:"FRAGMENT_MAIN_IMAGE",VERTEX_HEAD:"VERTEX_HEAD",VERTEX_MAIN_SUPPORT:"VERTEX_MAIN_SUPPORT"},Kt=class{constructor(){this.shaderParts=new Map([[R.FRAGMENT_HEAD,null],[R.FRAGMENT_MAIN_UV,null],[R.FRAGMENT_MAIN_IMAGE,null],[R.VERTEX_HEAD,null],[R.VERTEX_MAIN_SUPPORT,null]]),this.defines=new Map,this.uniforms=new Map,this.blendModes=new Map,this.extensions=new Set,this.attributes=K.NONE,this.varyings=new Set,this.uvTransformation=!1,this.readDepth=!1,this.colorSpace=it}},ge=!1,Pe=class{constructor(e=null){this.originalMaterials=new Map,this.material=null,this.materials=null,this.materialsBackSide=null,this.materialsDoubleSide=null,this.materialsFlatShaded=null,this.materialsFlatShadedBackSide=null,this.materialsFlatShadedDoubleSide=null,this.setMaterial(e),this.meshCount=0,this.replaceMaterial=t=>{if(t.isMesh){let s;if(t.material.flatShading)switch(t.material.side){case ne:s=this.materialsFlatShadedDoubleSide;break;case ae:s=this.materialsFlatShadedBackSide;break;default:s=this.materialsFlatShaded;break}else switch(t.material.side){case ne:s=this.materialsDoubleSide;break;case ae:s=this.materialsBackSide;break;default:s=this.materials;break}this.originalMaterials.set(t,t.material),t.isSkinnedMesh?t.material=s[2]:t.isInstancedMesh?t.material=s[1]:t.material=s[0],++this.meshCount}}}cloneMaterial(e){if(!(e instanceof W))return e.clone();const t=e.uniforms,s=new Map;for(const n in t){const i=t[n].value;i.isRenderTargetTexture&&(t[n].value=null,s.set(n,i))}const r=e.clone();for(const n of s)t[n[0]].value=n[1],r.uniforms[n[0]].value=n[1];return r}setMaterial(e){if(this.disposeMaterials(),this.material=e,e!==null){const t=this.materials=[this.cloneMaterial(e),this.cloneMaterial(e),this.cloneMaterial(e)];for(const s of t)s.uniforms=Object.assign({},e.uniforms),s.side=Ut;t[2].skinning=!0,this.materialsBackSide=t.map(s=>{const r=this.cloneMaterial(s);return r.uniforms=Object.assign({},e.uniforms),r.side=ae,r}),this.materialsDoubleSide=t.map(s=>{const r=this.cloneMaterial(s);return r.uniforms=Object.assign({},e.uniforms),r.side=ne,r}),this.materialsFlatShaded=t.map(s=>{const r=this.cloneMaterial(s);return r.uniforms=Object.assign({},e.uniforms),r.flatShading=!0,r}),this.materialsFlatShadedBackSide=t.map(s=>{const r=this.cloneMaterial(s);return r.uniforms=Object.assign({},e.uniforms),r.flatShading=!0,r.side=ae,r}),this.materialsFlatShadedDoubleSide=t.map(s=>{const r=this.cloneMaterial(s);return r.uniforms=Object.assign({},e.uniforms),r.flatShading=!0,r.side=ne,r})}}render(e,t,s){const r=e.shadowMap.enabled;if(e.shadowMap.enabled=!1,ge){const n=this.originalMaterials;this.meshCount=0,t.traverse(this.replaceMaterial),e.render(t,s);for(const i of n)i[0].material=i[1];this.meshCount!==n.size&&n.clear()}else{const n=t.overrideMaterial;t.overrideMaterial=this.material,e.render(t,s),t.overrideMaterial=n}e.shadowMap.enabled=r}disposeMaterials(){if(this.material!==null){const e=this.materials.concat(this.materialsBackSide).concat(this.materialsDoubleSide).concat(this.materialsFlatShaded).concat(this.materialsFlatShadedBackSide).concat(this.materialsFlatShadedDoubleSide);for(const t of e)t.dispose()}}dispose(){this.originalMaterials.clear(),this.disposeMaterials()}static get workaroundEnabled(){return ge}static set workaroundEnabled(e){ge=e}},V=-1,L=class extends ye{constructor(e=null,t=V,s=V,r=1){super(),e!==null&&this.addEventListener("change",()=>e.setSize(this.baseSize.width,this.baseSize.height)),this.baseSize=new N(1,1),this.preferredSize=new N(t,s),this.target=this.preferredSize,this.s=r,this.effectiveSize=new N,this.addEventListener("change",()=>this.updateEffectiveSize()),this.updateEffectiveSize()}updateEffectiveSize(){const e=this.baseSize,t=this.preferredSize,s=this.effectiveSize,r=this.scale;t.width!==V?s.width=t.width:t.height!==V?s.width=Math.round(t.height*(e.width/Math.max(e.height,1))):s.width=Math.round(e.width*r),t.height!==V?s.height=t.height:t.width!==V?s.height=Math.round(t.width/Math.max(e.width/Math.max(e.height,1),1)):s.height=Math.round(e.height*r)}get width(){return this.effectiveSize.width}set width(e){this.preferredWidth=e}get height(){return this.effectiveSize.height}set height(e){this.preferredHeight=e}getWidth(){return this.width}getHeight(){return this.height}get scale(){return this.s}set scale(e){this.s!==e&&(this.s=e,this.preferredSize.setScalar(V),this.dispatchEvent({type:"change"}))}getScale(){return this.scale}setScale(e){this.scale=e}get baseWidth(){return this.baseSize.width}set baseWidth(e){this.baseSize.width!==e&&(this.baseSize.width=e,this.dispatchEvent({type:"change"}))}getBaseWidth(){return this.baseWidth}setBaseWidth(e){this.baseWidth=e}get baseHeight(){return this.baseSize.height}set baseHeight(e){this.baseSize.height!==e&&(this.baseSize.height=e,this.dispatchEvent({type:"change"}))}getBaseHeight(){return this.baseHeight}setBaseHeight(e){this.baseHeight=e}setBaseSize(e,t){(this.baseSize.width!==e||this.baseSize.height!==t)&&(this.baseSize.set(e,t),this.dispatchEvent({type:"change"}))}get preferredWidth(){return this.preferredSize.width}set preferredWidth(e){this.preferredSize.width!==e&&(this.preferredSize.width=e,this.dispatchEvent({type:"change"}))}getPreferredWidth(){return this.preferredWidth}setPreferredWidth(e){this.preferredWidth=e}get preferredHeight(){return this.preferredSize.height}set preferredHeight(e){this.preferredSize.height!==e&&(this.preferredSize.height=e,this.dispatchEvent({type:"change"}))}getPreferredHeight(){return this.preferredHeight}setPreferredHeight(e){this.preferredHeight=e}setPreferredSize(e,t){(this.preferredSize.width!==e||this.preferredSize.height!==t)&&(this.preferredSize.set(e,t),this.dispatchEvent({type:"change"}))}copy(e){this.s=e.scale,this.baseSize.set(e.baseWidth,e.baseHeight),this.preferredSize.set(e.preferredWidth,e.preferredHeight),this.dispatchEvent({type:"change"})}static get AUTO_SIZE(){return V}},T={ADD:0,ALPHA:1,AVERAGE:2,COLOR:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,DIVIDE:8,DST:9,EXCLUSION:10,HARD_LIGHT:11,HARD_MIX:12,HUE:13,INVERT:14,INVERT_RGB:15,LIGHTEN:16,LINEAR_BURN:17,LINEAR_DODGE:18,LINEAR_LIGHT:19,LUMINOSITY:20,MULTIPLY:21,NEGATION:22,NORMAL:23,OVERLAY:24,PIN_LIGHT:25,REFLECT:26,SATURATION:27,SCREEN:28,SOFT_LIGHT:29,SRC:30,SUBTRACT:31,VIVID_LIGHT:32},qt="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Xt="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}",Yt="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Qt="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Zt="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Jt="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",es="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ts="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ss="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",rs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ns="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",is="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",as="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",os="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ls="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",cs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",us="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ds="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",hs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",fs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ps="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ms="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",vs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}",gs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",xs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",bs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ws="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ss="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Es="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ts="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}",ys="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ms="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Rs=new Map([[T.ADD,qt],[T.ALPHA,Xt],[T.AVERAGE,Yt],[T.COLOR,Qt],[T.COLOR_BURN,Zt],[T.COLOR_DODGE,Jt],[T.DARKEN,es],[T.DIFFERENCE,ts],[T.DIVIDE,ss],[T.DST,null],[T.EXCLUSION,rs],[T.HARD_LIGHT,ns],[T.HARD_MIX,is],[T.HUE,as],[T.INVERT,os],[T.INVERT_RGB,ls],[T.LIGHTEN,cs],[T.LINEAR_BURN,us],[T.LINEAR_DODGE,ds],[T.LINEAR_LIGHT,hs],[T.LUMINOSITY,fs],[T.MULTIPLY,ps],[T.NEGATION,ms],[T.NORMAL,vs],[T.OVERLAY,gs],[T.PIN_LIGHT,xs],[T.REFLECT,bs],[T.SATURATION,ws],[T.SCREEN,Ss],[T.SOFT_LIGHT,Es],[T.SRC,Ts],[T.SUBTRACT,ys],[T.VIVID_LIGHT,Ms]]),Bs=class extends ye{constructor(e,t=1){super(),this._blendFunction=e,this.opacity=new y(t)}getOpacity(){return this.opacity.value}setOpacity(e){this.opacity.value=e}get blendFunction(){return this._blendFunction}set blendFunction(e){this._blendFunction=e,this.dispatchEvent({type:"change"})}getBlendFunction(){return this.blendFunction}setBlendFunction(e){this.blendFunction=e}getShaderCode(){return Rs.get(this.blendFunction)}},pe=class extends ye{constructor(e,t,{attributes:s=K.NONE,blendFunction:r=T.NORMAL,defines:n=new Map,uniforms:i=new Map,extensions:a=null,vertexShader:o=null}={}){super(),this.name=e,this.renderer=null,this.attributes=s,this.fragmentShader=t,this.vertexShader=o,this.defines=n,this.uniforms=i,this.extensions=a,this.blendMode=new Bs(r),this.blendMode.addEventListener("change",u=>this.setChanged()),this._inputColorSpace=it,this._outputColorSpace=at}get inputColorSpace(){return this._inputColorSpace}set inputColorSpace(e){this._inputColorSpace=e,this.setChanged()}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e,this.setChanged()}set mainScene(e){}set mainCamera(e){}getName(){return this.name}setRenderer(e){this.renderer=e}getDefines(){return this.defines}getUniforms(){return this.uniforms}getExtensions(){return this.extensions}getBlendMode(){return this.blendMode}getAttributes(){return this.attributes}setAttributes(e){this.attributes=e,this.setChanged()}getFragmentShader(){return this.fragmentShader}setFragmentShader(e){this.fragmentShader=e,this.setChanged()}getVertexShader(){return this.vertexShader}setVertexShader(e){this.vertexShader=e,this.setChanged()}setChanged(){this.dispatchEvent({type:"change"})}setDepthTexture(e,t=J){}update(e,t,s){}setSize(e,t){}initialize(e,t,s){}dispose(){for(const e of Object.keys(this)){const t=this[e];(t instanceof j||t instanceof ot||t instanceof lt||t instanceof k)&&this[e].dispose()}}},Me={MEDIUM:2,LARGE:3},_s=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec4 sum=texture2D(inputBuffer,vUv0);sum+=texture2D(inputBuffer,vUv1);sum+=texture2D(inputBuffer,vUv2);sum+=texture2D(inputBuffer,vUv3);gl_FragColor=sum*0.25;
#include <colorspace_fragment>
}`,Cs="uniform vec4 texelSize;uniform float kernel;uniform float scale;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vec2 dUv=(texelSize.xy*vec2(kernel)+texelSize.zw)*scale;vUv0=vec2(uv.x-dUv.x,uv.y+dUv.y);vUv1=vec2(uv.x+dUv.x,uv.y+dUv.y);vUv2=vec2(uv.x+dUv.x,uv.y-dUv.y);vUv3=vec2(uv.x-dUv.x,uv.y-dUv.y);gl_Position=vec4(position.xy,1.0,1.0);}",Us=[new Float32Array([0,0]),new Float32Array([0,1,1]),new Float32Array([0,1,1,2]),new Float32Array([0,1,2,2,3]),new Float32Array([0,1,2,3,4,4,5]),new Float32Array([0,1,2,3,4,5,7,8,9,10])],Ps=class extends W{constructor(e=new Ce){super({name:"KawaseBlurMaterial",uniforms:{inputBuffer:new y(null),texelSize:new y(new Ce),scale:new y(1),kernel:new y(0)},blending:X,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:_s,vertexShader:Cs}),this.setTexelSize(e.x,e.y),this.kernelSize=Me.MEDIUM}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setInputBuffer(e){this.inputBuffer=e}get kernelSequence(){return Us[this.kernelSize]}get scale(){return this.uniforms.scale.value}set scale(e){this.uniforms.scale.value=e}getScale(){return this.uniforms.scale.value}setScale(e){this.uniforms.scale.value=e}getKernel(){return null}get kernel(){return this.uniforms.kernel.value}set kernel(e){this.uniforms.kernel.value=e}setKernel(e){this.kernel=e}setTexelSize(e,t){this.uniforms.texelSize.value.set(e,t,e*.5,t*.5)}setSize(e,t){const s=1/e,r=1/t;this.uniforms.texelSize.value.set(s,r,s*.5,r*.5)}},Ds=class extends k{constructor({kernelSize:e=Me.MEDIUM,resolutionScale:t=.5,width:s=L.AUTO_SIZE,height:r=L.AUTO_SIZE,resolutionX:n=s,resolutionY:i=r}={}){super("KawaseBlurPass"),this.renderTargetA=new j(1,1,{depthBuffer:!1}),this.renderTargetA.texture.name="Blur.Target.A",this.renderTargetB=this.renderTargetA.clone(),this.renderTargetB.texture.name="Blur.Target.B";const a=this.resolution=new L(this,n,i,t);a.addEventListener("change",o=>this.setSize(a.baseWidth,a.baseHeight)),this._blurMaterial=new Ps,this._blurMaterial.kernelSize=e,this.copyMaterial=new ht}getResolution(){return this.resolution}get blurMaterial(){return this._blurMaterial}set blurMaterial(e){this._blurMaterial=e}get dithering(){return this.copyMaterial.dithering}set dithering(e){this.copyMaterial.dithering=e}get kernelSize(){return this.blurMaterial.kernelSize}set kernelSize(e){this.blurMaterial.kernelSize=e}get width(){return this.resolution.width}set width(e){this.resolution.preferredWidth=e}get height(){return this.resolution.height}set height(e){this.resolution.preferredHeight=e}get scale(){return this.blurMaterial.scale}set scale(e){this.blurMaterial.scale=e}getScale(){return this.blurMaterial.scale}setScale(e){this.blurMaterial.scale=e}getKernelSize(){return this.kernelSize}setKernelSize(e){this.kernelSize=e}getResolutionScale(){return this.resolution.scale}setResolutionScale(e){this.resolution.scale=e}render(e,t,s,r,n){const i=this.scene,a=this.camera,o=this.renderTargetA,u=this.renderTargetB,c=this.blurMaterial,h=c.kernelSequence;let d=t;this.fullscreenMaterial=c;for(let m=0,p=h.length;m<p;++m){const g=(m&1)===0?o:u;c.kernel=h[m],c.inputBuffer=d.texture,e.setRenderTarget(g),e.render(i,a),d=g}this.fullscreenMaterial=this.copyMaterial,this.copyMaterial.inputBuffer=d.texture,e.setRenderTarget(this.renderToScreen?null:s),e.render(i,a)}setSize(e,t){const s=this.resolution;s.setBaseSize(e,t);const r=s.width,n=s.height;this.renderTargetA.setSize(r,n),this.renderTargetB.setSize(r,n),this.blurMaterial.setSize(e,t)}initialize(e,t,s){s!==void 0&&(this.renderTargetA.texture.type=s,this.renderTargetB.texture.type=s,s!==q?(this.blurMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1",this.copyMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1"):e!==null&&e.outputColorSpace===O&&(this.renderTargetA.texture.colorSpace=O,this.renderTargetB.texture.colorSpace=O))}static get AUTO_SIZE(){return L.AUTO_SIZE}},As=`#include <common>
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
}`,Is=class extends W{constructor(e=!1,t=null){super({name:"LuminanceMaterial",defines:{THREE_REVISION:ct.replace(/\D+/g,"")},uniforms:{inputBuffer:new y(null),threshold:new y(0),smoothing:new y(1),range:new y(null)},blending:X,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:As,vertexShader:dt}),this.colorOutput=e,this.luminanceRange=t}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setInputBuffer(e){this.uniforms.inputBuffer.value=e}get threshold(){return this.uniforms.threshold.value}set threshold(e){this.smoothing>0||e>0?this.defines.THRESHOLD="1":delete this.defines.THRESHOLD,this.uniforms.threshold.value=e}getThreshold(){return this.threshold}setThreshold(e){this.threshold=e}get smoothing(){return this.uniforms.smoothing.value}set smoothing(e){this.threshold>0||e>0?this.defines.THRESHOLD="1":delete this.defines.THRESHOLD,this.uniforms.smoothing.value=e}getSmoothingFactor(){return this.smoothing}setSmoothingFactor(e){this.smoothing=e}get useThreshold(){return this.threshold>0||this.smoothing>0}set useThreshold(e){}get colorOutput(){return this.defines.COLOR!==void 0}set colorOutput(e){e?this.defines.COLOR="1":delete this.defines.COLOR,this.needsUpdate=!0}isColorOutputEnabled(e){return this.colorOutput}setColorOutputEnabled(e){this.colorOutput=e}get useRange(){return this.luminanceRange!==null}set useRange(e){this.luminanceRange=null}get luminanceRange(){return this.uniforms.range.value}set luminanceRange(e){e!==null?this.defines.RANGE="1":delete this.defines.RANGE,this.uniforms.range.value=e,this.needsUpdate=!0}getLuminanceRange(){return this.luminanceRange}setLuminanceRange(e){this.luminanceRange=e}},Ns=class extends k{constructor({renderTarget:e,luminanceRange:t,colorOutput:s,resolutionScale:r=1,width:n=L.AUTO_SIZE,height:i=L.AUTO_SIZE,resolutionX:a=n,resolutionY:o=i}={}){super("LuminancePass"),this.fullscreenMaterial=new Is(s,t),this.needsSwap=!1,this.renderTarget=e,this.renderTarget===void 0&&(this.renderTarget=new j(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="LuminancePass.Target");const u=this.resolution=new L(this,a,o,r);u.addEventListener("change",c=>this.setSize(u.baseWidth,u.baseHeight))}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}render(e,t,s,r,n){const i=this.fullscreenMaterial;i.inputBuffer=t.texture,e.setRenderTarget(this.renderToScreen?null:this.renderTarget),e.render(this.scene,this.camera)}setSize(e,t){const s=this.resolution;s.setBaseSize(e,t),this.renderTarget.setSize(s.width,s.height)}initialize(e,t,s){s!==void 0&&s!==q&&(this.renderTarget.texture.type=s,this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}},Os=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#define WEIGHT_INNER 0.125
#define WEIGHT_OUTER 0.05556
varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;float clampToBorder(const in vec2 uv){return float(uv.s>=0.0&&uv.s<=1.0&&uv.t>=0.0&&uv.t<=1.0);}void main(){vec4 c=vec4(0.0);vec4 w=WEIGHT_INNER*vec4(clampToBorder(vUv00),clampToBorder(vUv01),clampToBorder(vUv02),clampToBorder(vUv03));c+=w.x*texture2D(inputBuffer,vUv00);c+=w.y*texture2D(inputBuffer,vUv01);c+=w.z*texture2D(inputBuffer,vUv02);c+=w.w*texture2D(inputBuffer,vUv03);w=WEIGHT_OUTER*vec4(clampToBorder(vUv04),clampToBorder(vUv05),clampToBorder(vUv06),clampToBorder(vUv07));c+=w.x*texture2D(inputBuffer,vUv04);c+=w.y*texture2D(inputBuffer,vUv05);c+=w.z*texture2D(inputBuffer,vUv06);c+=w.w*texture2D(inputBuffer,vUv07);w=WEIGHT_OUTER*vec4(clampToBorder(vUv08),clampToBorder(vUv09),clampToBorder(vUv10),clampToBorder(vUv11));c+=w.x*texture2D(inputBuffer,vUv08);c+=w.y*texture2D(inputBuffer,vUv09);c+=w.z*texture2D(inputBuffer,vUv10);c+=w.w*texture2D(inputBuffer,vUv11);c+=WEIGHT_OUTER*texture2D(inputBuffer,vUv);gl_FragColor=c;
#include <colorspace_fragment>
}`,Ls="uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;void main(){vUv=position.xy*0.5+0.5;vUv00=vUv+texelSize*vec2(-1.0,1.0);vUv01=vUv+texelSize*vec2(1.0,1.0);vUv02=vUv+texelSize*vec2(-1.0,-1.0);vUv03=vUv+texelSize*vec2(1.0,-1.0);vUv04=vUv+texelSize*vec2(-2.0,2.0);vUv05=vUv+texelSize*vec2(0.0,2.0);vUv06=vUv+texelSize*vec2(2.0,2.0);vUv07=vUv+texelSize*vec2(-2.0,0.0);vUv08=vUv+texelSize*vec2(2.0,0.0);vUv09=vUv+texelSize*vec2(-2.0,-2.0);vUv10=vUv+texelSize*vec2(0.0,-2.0);vUv11=vUv+texelSize*vec2(2.0,-2.0);gl_Position=vec4(position.xy,1.0,1.0);}",Fs=class extends W{constructor(){super({name:"DownsamplingMaterial",uniforms:{inputBuffer:new y(null),texelSize:new y(new N)},blending:X,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Os,vertexShader:Ls})}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setSize(e,t){this.uniforms.texelSize.value.set(1/e,1/t)}},ks=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;uniform mediump sampler2D supportBuffer;
#else
uniform lowp sampler2D inputBuffer;uniform lowp sampler2D supportBuffer;
#endif
uniform float radius;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vec4 c=vec4(0.0);c+=texture2D(inputBuffer,vUv0)*0.0625;c+=texture2D(inputBuffer,vUv1)*0.125;c+=texture2D(inputBuffer,vUv2)*0.0625;c+=texture2D(inputBuffer,vUv3)*0.125;c+=texture2D(inputBuffer,vUv)*0.25;c+=texture2D(inputBuffer,vUv4)*0.125;c+=texture2D(inputBuffer,vUv5)*0.0625;c+=texture2D(inputBuffer,vUv6)*0.125;c+=texture2D(inputBuffer,vUv7)*0.0625;vec4 baseColor=texture2D(supportBuffer,vUv);gl_FragColor=mix(baseColor,c,radius);
#include <colorspace_fragment>
}`,zs="uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,1.0);vUv1=vUv+texelSize*vec2(0.0,1.0);vUv2=vUv+texelSize*vec2(1.0,1.0);vUv3=vUv+texelSize*vec2(-1.0,0.0);vUv4=vUv+texelSize*vec2(1.0,0.0);vUv5=vUv+texelSize*vec2(-1.0,-1.0);vUv6=vUv+texelSize*vec2(0.0,-1.0);vUv7=vUv+texelSize*vec2(1.0,-1.0);gl_Position=vec4(position.xy,1.0,1.0);}",Hs=class extends W{constructor(){super({name:"UpsamplingMaterial",uniforms:{inputBuffer:new y(null),supportBuffer:new y(null),texelSize:new y(new N),radius:new y(.85)},blending:X,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:ks,vertexShader:zs})}set inputBuffer(e){this.uniforms.inputBuffer.value=e}set supportBuffer(e){this.uniforms.supportBuffer.value=e}get radius(){return this.uniforms.radius.value}set radius(e){this.uniforms.radius.value=e}setSize(e,t){this.uniforms.texelSize.value.set(1/e,1/t)}},Gs=class extends k{constructor(){super("MipmapBlurPass"),this.needsSwap=!1,this.renderTarget=new j(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="Upsampling.Mipmap0",this.downsamplingMipmaps=[],this.upsamplingMipmaps=[],this.downsamplingMaterial=new Fs,this.upsamplingMaterial=new Hs,this.resolution=new N}get texture(){return this.renderTarget.texture}get levels(){return this.downsamplingMipmaps.length}set levels(e){if(this.levels!==e){const t=this.renderTarget;this.dispose(),this.downsamplingMipmaps=[],this.upsamplingMipmaps=[];for(let s=0;s<e;++s){const r=t.clone();r.texture.name="Downsampling.Mipmap"+s,this.downsamplingMipmaps.push(r)}this.upsamplingMipmaps.push(t);for(let s=1,r=e-1;s<r;++s){const n=t.clone();n.texture.name="Upsampling.Mipmap"+s,this.upsamplingMipmaps.push(n)}this.setSize(this.resolution.x,this.resolution.y)}}get radius(){return this.upsamplingMaterial.radius}set radius(e){this.upsamplingMaterial.radius=e}render(e,t,s,r,n){const{scene:i,camera:a}=this,{downsamplingMaterial:o,upsamplingMaterial:u}=this,{downsamplingMipmaps:c,upsamplingMipmaps:h}=this;let d=t;this.fullscreenMaterial=o;for(let m=0,p=c.length;m<p;++m){const g=c[m];o.setSize(d.width,d.height),o.inputBuffer=d.texture,e.setRenderTarget(g),e.render(i,a),d=g}this.fullscreenMaterial=u;for(let m=h.length-1;m>=0;--m){const p=h[m];u.setSize(d.width,d.height),u.inputBuffer=d.texture,u.supportBuffer=c[m].texture,e.setRenderTarget(p),e.render(i,a),d=p}}setSize(e,t){const s=this.resolution;s.set(e,t);let r=s.width,n=s.height;for(let i=0,a=this.downsamplingMipmaps.length;i<a;++i)r=Math.round(r*.5),n=Math.round(n*.5),this.downsamplingMipmaps[i].setSize(r,n),i<this.upsamplingMipmaps.length&&this.upsamplingMipmaps[i].setSize(r,n)}initialize(e,t,s){if(s!==void 0){const r=this.downsamplingMipmaps.concat(this.upsamplingMipmaps);for(const n of r)n.texture.type=s;if(s!==q)this.downsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1",this.upsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1";else if(e!==null&&e.outputColorSpace===O)for(const n of r)n.texture.colorSpace=O}}dispose(){super.dispose();for(const e of this.downsamplingMipmaps.concat(this.upsamplingMipmaps))e.dispose()}},js=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D map;
#else
uniform lowp sampler2D map;
#endif
uniform float intensity;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){outputColor=texture2D(map,uv)*intensity;}`,Vs=class extends pe{constructor({blendFunction:e=T.SCREEN,luminanceThreshold:t=1,luminanceSmoothing:s=.03,mipmapBlur:r=!0,intensity:n=1,radius:i=.85,levels:a=8,kernelSize:o=Me.LARGE,resolutionScale:u=.5,width:c=L.AUTO_SIZE,height:h=L.AUTO_SIZE,resolutionX:d=c,resolutionY:m=h}={}){super("BloomEffect",js,{blendFunction:e,uniforms:new Map([["map",new y(null)],["intensity",new y(n)]])}),this.renderTarget=new j(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="Bloom.Target",this.blurPass=new Ds({kernelSize:o}),this.luminancePass=new Ns({colorOutput:!0}),this.luminanceMaterial.threshold=t,this.luminanceMaterial.smoothing=s,this.mipmapBlurPass=new Gs,this.mipmapBlurPass.enabled=r,this.mipmapBlurPass.radius=i,this.mipmapBlurPass.levels=a,this.uniforms.get("map").value=r?this.mipmapBlurPass.texture:this.renderTarget.texture;const p=this.resolution=new L(this,d,m,u);p.addEventListener("change",g=>this.setSize(p.baseWidth,p.baseHeight))}get texture(){return this.mipmapBlurPass.enabled?this.mipmapBlurPass.texture:this.renderTarget.texture}getTexture(){return this.texture}getResolution(){return this.resolution}getBlurPass(){return this.blurPass}getLuminancePass(){return this.luminancePass}get luminanceMaterial(){return this.luminancePass.fullscreenMaterial}getLuminanceMaterial(){return this.luminancePass.fullscreenMaterial}get width(){return this.resolution.width}set width(e){this.resolution.preferredWidth=e}get height(){return this.resolution.height}set height(e){this.resolution.preferredHeight=e}get dithering(){return this.blurPass.dithering}set dithering(e){this.blurPass.dithering=e}get kernelSize(){return this.blurPass.kernelSize}set kernelSize(e){this.blurPass.kernelSize=e}get distinction(){return console.warn(this.name,"distinction was removed"),1}set distinction(e){console.warn(this.name,"distinction was removed")}get intensity(){return this.uniforms.get("intensity").value}set intensity(e){this.uniforms.get("intensity").value=e}getIntensity(){return this.intensity}setIntensity(e){this.intensity=e}getResolutionScale(){return this.resolution.scale}setResolutionScale(e){this.resolution.scale=e}update(e,t,s){const r=this.renderTarget,n=this.luminancePass;n.enabled?(n.render(e,t),this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(e,n.renderTarget):this.blurPass.render(e,n.renderTarget,r)):this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(e,t):this.blurPass.render(e,t,r)}setSize(e,t){const s=this.resolution;s.setBaseSize(e,t),this.renderTarget.setSize(s.width,s.height),this.blurPass.resolution.copy(s),this.luminancePass.setSize(e,t),this.mipmapBlurPass.setSize(e,t)}initialize(e,t,s){this.blurPass.initialize(e,t,s),this.luminancePass.initialize(e,t,s),this.mipmapBlurPass.initialize(e,t,s),s!==void 0&&(this.renderTarget.texture.type=s,e!==null&&e.outputColorSpace===O&&(this.renderTarget.texture.colorSpace=O))}},pt=class extends k{constructor(e,t,s=null){super("RenderPass",e,t),this.needsSwap=!1,this.needsDepthBlit=!0,this.clearPass=new ft,this.overrideMaterialManager=s===null?null:new Pe(s),this.ignoreBackground=!1,this.skipShadowMapUpdate=!1,this.selection=null}set mainScene(e){this.scene=e}set mainCamera(e){this.camera=e}get renderToScreen(){return super.renderToScreen}set renderToScreen(e){super.renderToScreen=e,this.clearPass.renderToScreen=e}get overrideMaterial(){const e=this.overrideMaterialManager;return e!==null?e.material:null}set overrideMaterial(e){const t=this.overrideMaterialManager;e!==null?t!==null?t.setMaterial(e):this.overrideMaterialManager=new Pe(e):t!==null&&(t.dispose(),this.overrideMaterialManager=null)}getOverrideMaterial(){return this.overrideMaterial}setOverrideMaterial(e){this.overrideMaterial=e}get clear(){return this.clearPass.enabled}set clear(e){this.clearPass.enabled=e}getSelection(){return this.selection}setSelection(e){this.selection=e}isBackgroundDisabled(){return this.ignoreBackground}setBackgroundDisabled(e){this.ignoreBackground=e}isShadowMapDisabled(){return this.skipShadowMapUpdate}setShadowMapDisabled(e){this.skipShadowMapUpdate=e}getClearPass(){return this.clearPass}render(e,t,s,r,n){const i=this.scene,a=this.camera,o=this.selection,u=a.layers.mask,c=i.background,h=e.shadowMap.autoUpdate,d=this.renderToScreen?null:t;o!==null&&a.layers.set(o.getLayer()),this.skipShadowMapUpdate&&(e.shadowMap.autoUpdate=!1),(this.ignoreBackground||this.clearPass.overrideClearColor!==null)&&(i.background=null),this.clearPass.enabled&&this.clearPass.render(e,t),e.setRenderTarget(d),this.overrideMaterialManager!==null?this.overrideMaterialManager.render(e,i,a):e.render(i,a),a.layers.mask=u,i.background=c,e.shadowMap.autoUpdate=h}},te={DEFAULT:0,ESKIL:1},Ws=`#include <packing>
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
gl_FragColor=vec4(n[index],d[index]);}`,$s="uniform vec2 texelSize;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vUv0=uv;vUv1=vec2(uv.x,uv.y+texelSize.y);vUv2=vec2(uv.x+texelSize.x,uv.y);vUv3=uv+texelSize;gl_Position=vec4(position.xy,1.0,1.0);}",Ks=class extends W{constructor(){super({name:"DepthDownsamplingMaterial",defines:{DEPTH_PACKING:"0"},uniforms:{depthBuffer:new y(null),normalBuffer:new y(null),texelSize:new y(new N)},blending:X,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Ws,vertexShader:$s})}set depthBuffer(e){this.uniforms.depthBuffer.value=e}set depthPacking(e){this.defines.DEPTH_PACKING=e.toFixed(0),this.needsUpdate=!0}setDepthBuffer(e,t=J){this.depthBuffer=e,this.depthPacking=t}set normalBuffer(e){this.uniforms.normalBuffer.value=e,e!==null?this.defines.DOWNSAMPLE_NORMALS="1":delete this.defines.DOWNSAMPLE_NORMALS,this.needsUpdate=!0}setNormalBuffer(e){this.normalBuffer=e}setTexelSize(e,t){this.uniforms.texelSize.value.set(e,t)}setSize(e,t){this.uniforms.texelSize.value.set(1/e,1/t)}},qs=class extends k{constructor({normalBuffer:e=null,resolutionScale:t=.5,width:s=L.AUTO_SIZE,height:r=L.AUTO_SIZE,resolutionX:n=s,resolutionY:i=r}={}){super("DepthDownsamplingPass");const a=new Ks;a.normalBuffer=e,this.fullscreenMaterial=a,this.needsDepthTexture=!0,this.needsSwap=!1,this.renderTarget=new j(1,1,{minFilter:fe,magFilter:fe,depthBuffer:!1,type:nt}),this.renderTarget.texture.name="DepthDownsamplingPass.Target",this.renderTarget.texture.generateMipmaps=!1;const o=this.resolution=new L(this,n,i,t);o.addEventListener("change",u=>this.setSize(o.baseWidth,o.baseHeight))}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}setDepthTexture(e,t=J){this.fullscreenMaterial.depthBuffer=e,this.fullscreenMaterial.depthPacking=t}render(e,t,s,r,n){e.setRenderTarget(this.renderToScreen?null:this.renderTarget),e.render(this.scene,this.camera)}setSize(e,t){const s=this.resolution;s.setBaseSize(e,t),this.renderTarget.setSize(s.width,s.height),this.fullscreenMaterial.setSize(e,t)}initialize(e,t,s){const r=e.getContext();if(!(r.getExtension("EXT_color_buffer_float")||r.getExtension("EXT_color_buffer_half_float")))throw new Error("Rendering to float texture is not supported.")}},Xs=`uniform float offset;uniform float darkness;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){const vec2 center=vec2(0.5);vec3 color=inputColor.rgb;
#if VIGNETTE_TECHNIQUE == 0
float d=distance(uv,center);color*=smoothstep(0.8,offset*0.799,d*(darkness+offset));
#else
vec2 coord=(uv-center)*vec2(offset);color=mix(color,vec3(1.0-darkness),dot(coord,coord));
#endif
outputColor=vec4(color,inputColor.a);}`,Ys=class extends pe{constructor({blendFunction:e,eskil:t=!1,technique:s=t?te.ESKIL:te.DEFAULT,offset:r=.5,darkness:n=.5}={}){super("VignetteEffect",Xs,{blendFunction:e,defines:new Map([["VIGNETTE_TECHNIQUE",s.toFixed(0)]]),uniforms:new Map([["offset",new y(r)],["darkness",new y(n)]])})}get technique(){return Number(this.defines.get("VIGNETTE_TECHNIQUE"))}set technique(e){this.technique!==e&&(this.defines.set("VIGNETTE_TECHNIQUE",e.toFixed(0)),this.setChanged())}get eskil(){return this.technique===te.ESKIL}set eskil(e){this.technique=e?te.ESKIL:te.DEFAULT}getTechnique(){return this.technique}setTechnique(e){this.technique=e}get offset(){return this.uniforms.get("offset").value}set offset(e){this.uniforms.get("offset").value=e}getOffset(){return this.offset}setOffset(e){this.offset=e}get darkness(){return this.uniforms.get("darkness").value}set darkness(e){this.uniforms.get("darkness").value=e}getDarkness(){return this.darkness}setDarkness(e){this.darkness=e}},Qs=`#include <common>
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
}`,Zs="uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;VERTEX_HEAD void main(){vUv=position.xy*0.5+0.5;VERTEX_MAIN_SUPPORT gl_Position=vec4(position.xy,1.0,1.0);}",Js=class extends W{constructor(e,t,s,r,n=!1){super({name:"EffectMaterial",defines:{THREE_REVISION:ct.replace(/\D+/g,""),DEPTH_PACKING:"0",ENCODE_OUTPUT:"1"},uniforms:{inputBuffer:new y(null),depthBuffer:new y(null),resolution:new y(new N),texelSize:new y(new N),cameraNear:new y(.3),cameraFar:new y(1e3),aspect:new y(1),time:new y(0)},blending:X,toneMapped:!1,depthWrite:!1,depthTest:!1,dithering:n}),e&&this.setShaderParts(e),t&&this.setDefines(t),s&&this.setUniforms(s),this.copyCameraSettings(r)}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setInputBuffer(e){this.uniforms.inputBuffer.value=e}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(e){this.uniforms.depthBuffer.value=e}get depthPacking(){return Number(this.defines.DEPTH_PACKING)}set depthPacking(e){this.defines.DEPTH_PACKING=e.toFixed(0),this.needsUpdate=!0}setDepthBuffer(e,t=J){this.depthBuffer=e,this.depthPacking=t}setShaderData(e){this.setShaderParts(e.shaderParts),this.setDefines(e.defines),this.setUniforms(e.uniforms),this.setExtensions(e.extensions)}setShaderParts(e){return this.fragmentShader=Qs.replace(R.FRAGMENT_HEAD,e.get(R.FRAGMENT_HEAD)||"").replace(R.FRAGMENT_MAIN_UV,e.get(R.FRAGMENT_MAIN_UV)||"").replace(R.FRAGMENT_MAIN_IMAGE,e.get(R.FRAGMENT_MAIN_IMAGE)||""),this.vertexShader=Zs.replace(R.VERTEX_HEAD,e.get(R.VERTEX_HEAD)||"").replace(R.VERTEX_MAIN_SUPPORT,e.get(R.VERTEX_MAIN_SUPPORT)||""),this.needsUpdate=!0,this}setDefines(e){for(const t of e.entries())this.defines[t[0]]=t[1];return this.needsUpdate=!0,this}setUniforms(e){for(const t of e.entries())this.uniforms[t[0]]=t[1];return this}setExtensions(e){this.extensions={};for(const t of e)this.extensions[t]=!0;return this}get encodeOutput(){return this.defines.ENCODE_OUTPUT!==void 0}set encodeOutput(e){this.encodeOutput!==e&&(e?this.defines.ENCODE_OUTPUT="1":delete this.defines.ENCODE_OUTPUT,this.needsUpdate=!0)}isOutputEncodingEnabled(e){return this.encodeOutput}setOutputEncodingEnabled(e){this.encodeOutput=e}get time(){return this.uniforms.time.value}set time(e){this.uniforms.time.value=e}setDeltaTime(e){this.uniforms.time.value+=e}adoptCameraSettings(e){this.copyCameraSettings(e)}copyCameraSettings(e){e&&(this.uniforms.cameraNear.value=e.near,this.uniforms.cameraFar.value=e.far,e instanceof Pt?this.defines.PERSPECTIVE_CAMERA="1":delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}setSize(e,t){const s=this.uniforms;s.resolution.value.set(e,t),s.texelSize.value.set(1/e,1/t),s.aspect.value=e/t}static get Section(){return R}};function De(e,t,s){for(const r of t){const n="$1"+e+r.charAt(0).toUpperCase()+r.slice(1),i=new RegExp("([^\\.])(\\b"+r+"\\b)","g");for(const a of s.entries())a[1]!==null&&s.set(a[0],a[1].replace(i,n))}}function er(e,t,s){let r=t.getFragmentShader(),n=t.getVertexShader();const i=r!==void 0&&/mainImage/.test(r),a=r!==void 0&&/mainUv/.test(r);if(s.attributes|=t.getAttributes(),r===void 0)throw new Error(`Missing fragment shader (${t.name})`);if(a&&(s.attributes&K.CONVOLUTION)!==0)throw new Error(`Effects that transform UVs are incompatible with convolution effects (${t.name})`);if(!i&&!a)throw new Error(`Could not find mainImage or mainUv function (${t.name})`);{const o=/\w+\s+(\w+)\([\w\s,]*\)\s*{/g,u=s.shaderParts;let c=u.get(R.FRAGMENT_HEAD)||"",h=u.get(R.FRAGMENT_MAIN_UV)||"",d=u.get(R.FRAGMENT_MAIN_IMAGE)||"",m=u.get(R.VERTEX_HEAD)||"",p=u.get(R.VERTEX_MAIN_SUPPORT)||"";const g=new Set,x=new Set;if(a&&(h+=`	${e}MainUv(UV);
`,s.uvTransformation=!0),n!==null&&/mainSupport/.test(n)){const b=/mainSupport *\([\w\s]*?uv\s*?\)/.test(n);p+=`	${e}MainSupport(`,p+=b?`vUv);
`:`);
`;for(const S of n.matchAll(/(?:varying\s+\w+\s+([\S\s]*?);)/g))for(const _ of S[1].split(/\s*,\s*/))s.varyings.add(_),g.add(_),x.add(_);for(const S of n.matchAll(o))x.add(S[1])}for(const b of r.matchAll(o))x.add(b[1]);for(const b of t.defines.keys())x.add(b.replace(/\([\w\s,]*\)/g,""));for(const b of t.uniforms.keys())x.add(b);x.delete("while"),x.delete("for"),x.delete("if"),t.uniforms.forEach((b,S)=>s.uniforms.set(e+S.charAt(0).toUpperCase()+S.slice(1),b)),t.defines.forEach((b,S)=>s.defines.set(e+S.charAt(0).toUpperCase()+S.slice(1),b));const M=new Map([["fragment",r],["vertex",n]]);De(e,x,s.defines),De(e,x,M),r=M.get("fragment"),n=M.get("vertex");const w=t.blendMode;if(s.blendModes.set(w.blendFunction,w),i){t.inputColorSpace!==null&&t.inputColorSpace!==s.colorSpace&&(d+=t.inputColorSpace===O?`color0 = sRGBTransferOETF(color0);
	`:`color0 = sRGBToLinear(color0);
	`),t.outputColorSpace!==at?s.colorSpace=t.outputColorSpace:t.inputColorSpace!==null&&(s.colorSpace=t.inputColorSpace);const b=/MainImage *\([\w\s,]*?depth[\w\s,]*?\)/;d+=`${e}MainImage(color0, UV, `,(s.attributes&K.DEPTH)!==0&&b.test(r)&&(d+="depth, ",s.readDepth=!0),d+=`color1);
	`;const S=e+"BlendOpacity";s.uniforms.set(S,w.opacity),d+=`color0 = blend${w.blendFunction}(color0, color1, ${S});

	`,c+=`uniform float ${S};

`}if(c+=r+`
`,n!==null&&(m+=n+`
`),u.set(R.FRAGMENT_HEAD,c),u.set(R.FRAGMENT_MAIN_UV,h),u.set(R.FRAGMENT_MAIN_IMAGE,d),u.set(R.VERTEX_HEAD,m),u.set(R.VERTEX_MAIN_SUPPORT,p),t.extensions!==null)for(const b of t.extensions)s.extensions.add(b)}}var tr=class extends k{constructor(e,...t){super("EffectPass"),this.fullscreenMaterial=new Js(null,null,null,e),this.listener=s=>this.handleEvent(s),this.effects=[],this.setEffects(t),this.skipRendering=!1,this.minTime=1,this.maxTime=Number.POSITIVE_INFINITY,this.timeScale=1}set mainScene(e){for(const t of this.effects)t.mainScene=e}set mainCamera(e){this.fullscreenMaterial.copyCameraSettings(e);for(const t of this.effects)t.mainCamera=e}get encodeOutput(){return this.fullscreenMaterial.encodeOutput}set encodeOutput(e){this.fullscreenMaterial.encodeOutput=e}get dithering(){return this.fullscreenMaterial.dithering}set dithering(e){const t=this.fullscreenMaterial;t.dithering=e,t.needsUpdate=!0}setEffects(e){for(const t of this.effects)t.removeEventListener("change",this.listener);this.effects=e.sort((t,s)=>s.attributes-t.attributes);for(const t of this.effects)t.addEventListener("change",this.listener)}updateMaterial(){const e=new Kt;let t=0;for(const a of this.effects)if(a.blendMode.blendFunction===T.DST)e.attributes|=a.getAttributes()&K.DEPTH;else{if((e.attributes&a.getAttributes()&K.CONVOLUTION)!==0)throw new Error(`Convolution effects cannot be merged (${a.name})`);er("e"+t++,a,e)}let s=e.shaderParts.get(R.FRAGMENT_HEAD),r=e.shaderParts.get(R.FRAGMENT_MAIN_IMAGE),n=e.shaderParts.get(R.FRAGMENT_MAIN_UV);const i=/\bblend\b/g;for(const a of e.blendModes.values())s+=a.getShaderCode().replace(i,`blend${a.blendFunction}`)+`
`;(e.attributes&K.DEPTH)!==0?(e.readDepth&&(r=`float depth = readDepth(UV);

	`+r),this.needsDepthTexture=this.getDepthTexture()===null):this.needsDepthTexture=!1,e.colorSpace===O&&(r+=`color0 = sRGBToLinear(color0);
	`),e.uvTransformation?(n=`vec2 transformedUv = vUv;
`+n,e.defines.set("UV","transformedUv")):e.defines.set("UV","vUv"),e.shaderParts.set(R.FRAGMENT_HEAD,s),e.shaderParts.set(R.FRAGMENT_MAIN_IMAGE,r),e.shaderParts.set(R.FRAGMENT_MAIN_UV,n);for(const[a,o]of e.shaderParts)o!==null&&e.shaderParts.set(a,o.trim().replace(/^#/,`
#`));this.skipRendering=t===0,this.needsSwap=!this.skipRendering,this.fullscreenMaterial.setShaderData(e)}recompile(){this.updateMaterial()}getDepthTexture(){return this.fullscreenMaterial.depthBuffer}setDepthTexture(e,t=J){this.fullscreenMaterial.depthBuffer=e,this.fullscreenMaterial.depthPacking=t;for(const s of this.effects)s.setDepthTexture(e,t)}render(e,t,s,r,n){for(const i of this.effects)i.update(e,t,r);if(!this.skipRendering||this.renderToScreen){const i=this.fullscreenMaterial;i.inputBuffer=t.texture,i.time+=r*this.timeScale,e.setRenderTarget(this.renderToScreen?null:s),e.render(this.scene,this.camera)}}setSize(e,t){this.fullscreenMaterial.setSize(e,t);for(const s of this.effects)s.setSize(e,t)}initialize(e,t,s){this.renderer=e;for(const r of this.effects)r.initialize(e,t,s);this.updateMaterial(),s!==void 0&&s!==q&&(this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}dispose(){super.dispose();for(const e of this.effects)e.removeEventListener("change",this.listener),e.dispose()}handleEvent(e){e.type==="change"&&this.recompile()}},sr=class extends k{constructor(e,t,{renderTarget:s,resolutionScale:r=1,width:n=L.AUTO_SIZE,height:i=L.AUTO_SIZE,resolutionX:a=n,resolutionY:o=i}={}){super("NormalPass"),this.needsSwap=!1,this.renderPass=new pt(e,t,new Bt);const u=this.renderPass;u.ignoreBackground=!0,u.skipShadowMapUpdate=!0;const c=u.getClearPass();c.overrideClearColor=new Q(7829503),c.overrideClearAlpha=1,this.renderTarget=s,this.renderTarget===void 0&&(this.renderTarget=new j(1,1,{minFilter:fe,magFilter:fe}),this.renderTarget.texture.name="NormalPass.Target");const h=this.resolution=new L(this,a,o,r);h.addEventListener("change",d=>this.setSize(h.baseWidth,h.baseHeight))}set mainScene(e){this.renderPass.mainScene=e}set mainCamera(e){this.renderPass.mainCamera=e}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}getResolutionScale(){return this.resolution.scale}setResolutionScale(e){this.resolution.scale=e}render(e,t,s,r,n){const i=this.renderToScreen?null:this.renderTarget;this.renderPass.render(e,i,i)}setSize(e,t){const s=this.resolution;s.setBaseSize(e,t),this.renderTarget.setSize(s.width,s.height)}};function ie(e,t,s){return t in e?Object.defineProperty(e,t,{value:s,enumerable:!0,configurable:!0,writable:!0}):e[t]=s,e}new N;new N;function mt(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}var H=function e(t,s,r){var n=this;mt(this,e),ie(this,"dot2",function(i,a){return n.x*i+n.y*a}),ie(this,"dot3",function(i,a,o){return n.x*i+n.y*a+n.z*o}),this.x=t,this.y=s,this.z=r},rr=[new H(1,1,0),new H(-1,1,0),new H(1,-1,0),new H(-1,-1,0),new H(1,0,1),new H(-1,0,1),new H(1,0,-1),new H(-1,0,-1),new H(0,1,1),new H(0,-1,1),new H(0,1,-1),new H(0,-1,-1)],Ae=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180],Ie=new Array(512),Ne=new Array(512),nr=function(t){t>0&&t<1&&(t*=65536),t=Math.floor(t),t<256&&(t|=t<<8);for(var s=0;s<256;s++){var r;s&1?r=Ae[s]^t&255:r=Ae[s]^t>>8&255,Ie[s]=Ie[s+256]=r,Ne[s]=Ne[s+256]=rr[r%12]}};nr(0);function ir(e){if(typeof e=="number")e=Math.abs(e);else if(typeof e=="string"){var t=e;e=0;for(var s=0;s<t.length;s++)e=(e+(s+1)*(t.charCodeAt(s)%96))%2147483647}return e===0&&(e=311),e}function Oe(e){var t=ir(e);return function(){var s=t*48271%2147483647;return t=s,s/2147483647}}var ar=function e(t){var s=this;mt(this,e),ie(this,"seed",0),ie(this,"init",function(r){s.seed=r,s.value=Oe(r)}),ie(this,"value",Oe(this.seed)),this.init(t)};new ar(Math.random());const or=f.createContext(null),Le=e=>(e.getAttributes()&2)===2,lr=f.memo(f.forwardRef(({children:e,camera:t,scene:s,resolutionScale:r,enabled:n=!0,renderPriority:i=1,autoClear:a=!0,depthBuffer:o,enableNormalPass:u,stencilBuffer:c,multisampling:h=8,frameBufferType:d=It},m)=>{const{gl:p,scene:g,camera:x,size:M}=Te(),w=s||g,b=t||x,[S,_,v]=f.useMemo(()=>{const E=new $t(p,{depthBuffer:o,stencilBuffer:c,multisampling:h,frameBufferType:d});E.addPass(new pt(w,b));let F=null,U=null;return u&&(U=new sr(w,b),U.enabled=!1,E.addPass(U),r!==void 0&&(F=new qs({normalBuffer:U.texture,resolutionScale:r}),F.enabled=!1,E.addPass(F))),[E,U,F]},[b,p,o,c,h,d,w,u,r]);f.useEffect(()=>S?.setSize(M.width,M.height),[S,M]),Z((E,F)=>{if(n){const U=p.autoClear;p.autoClear=a,c&&!a&&p.clearStencil(),S.render(F),p.autoClear=U}},n?i:0);const B=f.useRef(null);f.useLayoutEffect(()=>{const E=[],F=B.current.__r3f;if(F&&S){const U=F.children;for(let z=0;z<U.length;z++){const G=U[z].object;if(G instanceof pe){const Re=[G];if(!Le(G)){let me=null;for(;(me=U[z+1]?.object)instanceof pe&&!Le(me);)Re.push(me),z++}const bt=new tr(b,...Re);E.push(bt)}else G instanceof k&&E.push(G)}for(const z of E)S?.addPass(z);_&&(_.enabled=!0),v&&(v.enabled=!0)}return()=>{for(const U of E)S?.removePass(U);_&&(_.enabled=!1),v&&(v.enabled=!1)}},[S,e,b,_,v]),f.useEffect(()=>{const E=p.toneMapping;return p.toneMapping=Nt,()=>{p.toneMapping=E}},[p]);const C=f.useMemo(()=>({composer:S,normalPass:_,downSamplingPass:v,resolutionScale:r,camera:b,scene:w}),[S,_,v,r,b,w]);return f.useImperativeHandle(m,()=>S,[S]),l.jsx(or.Provider,{value:C,children:l.jsx("group",{ref:B,children:e})})}));let cr=0;const Fe=new WeakMap,vt=(e,t)=>function({blendFunction:s=t?.blendFunction,opacity:r=t?.opacity,...n}){let i=Fe.get(e);if(!i){const u=`@react-three/postprocessing/${e.name}-${cr++}`;Et({[u]:e}),Fe.set(e,i=u)}const a=Te(u=>u.camera),o=D.useMemo(()=>[...t?.args??[],...n.args??[{...t,...n}]],[JSON.stringify(n)]);return l.jsx(i,{camera:a,"blendMode-blendFunction":s,"blendMode-opacity-value":r,...n,args:o})},ur=vt(Vs,{blendFunction:0}),dr=vt(Ys),gt=f.createContext(null);function ee(){const e=f.useContext(gt);if(!e)throw new Error("useScrollProgress must be used within ScrollProgressProvider");return e}const ke=new Q(1,1,1),hr=.42,ze=.015,He=.6,Ge=1.42,je=3.05,oe=new Q;function Ve(e,t,s,r){const n=Math.max(1e-4,s-t);e.r=Math.pow(A.clamp((e.r-t)/n,0,1),r),e.g=Math.pow(A.clamp((e.g-t)/n,0,1),r),e.b=Math.pow(A.clamp((e.b-t)/n,0,1),r)}function We(e,t){e.r=A.clamp((e.r-.5)*t+.5,0,1),e.g=A.clamp((e.g-.5)*t+.5,0,1),e.b=A.clamp((e.b-.5)*t+.5,0,1)}function fr({...e}){const{scene:t}=ut("/models/vstar.glb"),{sceneRefs:s}=ee(),r=f.useRef([]),n=f.useRef(-1);return f.useEffect(()=>{const i=[];t.traverse(a=>{if(a.isMesh&&a.material){const o=a.material;o.userData.velosteBasePrepared||(o.color&&(o.color.multiplyScalar(.76*hr),Ve(o.color,ze,He,Ge),We(o.color,je)),"metalness"in o&&(o.metalness=.78),"roughness"in o&&(o.roughness=.38),o.envMapIntensity=.78,o.normalScale&&o.normalScale.set(1,1),o.emissive=new Q("#ffffff"),o.emissiveIntensity=0,o.toneMapped=!0,o.userData.baseColor=o.color?.clone?.()??new Q("#808080"),o.userData.baseMetalness=o.metalness,o.userData.baseRoughness=o.roughness,o.userData.baseEnvMapIntensity=o.envMapIntensity??1,o.userData.baseToneMapped=o.toneMapped,o.userData.velosteBasePrepared=!0),i.push(o)}}),r.current=i},[t]),Z(()=>{const i=A.clamp(s.glow.current,0,1);if(!(Math.abs(i-n.current)<1e-4)){for(const a of r.current){const o=a.userData.baseColor,u=a.userData.baseMetalness??.78,c=a.userData.baseRoughness??.38,h=a.userData.baseEnvMapIntensity??.78,d=a.userData.baseToneMapped??!0;if(i<=0){o&&a.color.copy(o),a.toneMapped=d,a.emissive.setRGB(1,1,1),a.emissiveIntensity=0,a.metalness=u,a.roughness=c,a.envMapIntensity=h;continue}const m=1+i*4.35,p=i*12.5;a.toneMapped=d,i>=.98?a.color.copy(ke):o&&(oe.copy(o).multiplyScalar(m),Ve(oe,Math.max(0,ze-i*.11),Math.max(.48,He-i*.06),Math.max(.58,Ge-i*.12)),We(oe,je+i*.24),a.color.copy(oe).lerp(ke,i)),a.emissive.setRGB(1,1,1),a.emissiveIntensity=p,a.metalness=A.clamp(u-i*.42,0,1),a.roughness=A.clamp(c-i*.12,.08,1),a.envMapIntensity=h+i*2.45}n.current=i}}),l.jsx("primitive",{object:t,...e})}ut.preload("/models/vstar.glb");const $e=.15,pr=1.5,mr=1.6,vr=.55;function Ke({side:e,pos:t,worldZOfGroup:s,startOpacity:r}){const{pRef:n}=ee(),i=f.useRef(null),a=f.useRef(null),o=f.useRef(1),u=f.useRef(-1),c=f.useRef(-1);Z(({viewport:d,camera:m,size:p})=>{const g=n.current,x=B=>A.clamp((B-$e)/(1-$e),0,1),M=e==="right"?Math.max(0,g):Math.max(0,-g),w=Math.pow(x(M),pr),b=Math.pow(w,mr);if(p.width!==u.current||p.height!==c.current){u.current=p.width,c.current=p.height;const B=d.getCurrentViewport(m,[0,0,s]);o.current=Math.max(B.width,B.height)/1.5}const S=.1,_=Math.pow(b,vr),v=S*Math.pow(o.current/S,_);i.current&&(i.current.visible=b>.008,i.current.scale.setScalar(v)),a.current&&(a.current.opacity=A.lerp(r,1,b))});const h=e==="right"?-Math.abs(t.x):+Math.abs(t.x);return l.jsx(Lt,{position:[h,t.y,t.z],follow:!0,children:l.jsxs("mesh",{ref:i,scale:.1,renderOrder:10,children:[l.jsx("circleGeometry",{args:[1,48]}),l.jsx("meshBasicMaterial",{ref:a,color:"#ffffff",transparent:!0,opacity:r,depthTest:!1,depthWrite:!1,side:ne,toneMapped:!1})]})})}function gr({groupWorldZ:e=1}){return l.jsxs(l.Fragment,{children:[l.jsx(Ke,{side:"left",pos:{x:6,y:.22,z:0},worldZOfGroup:e,startOpacity:.6}),l.jsx(Ke,{side:"right",pos:{x:5.8,y:.22,z:0},worldZOfGroup:e,startOpacity:.8})]})}const xr="max(12vh, calc(env(safe-area-inset-top, 0px) + 84px)) max(20px, calc(env(safe-area-inset-right, 0px) + 20px)) max(10vh, calc(env(safe-area-inset-bottom, 0px) + 20px)) max(20px, calc(env(safe-area-inset-left, 0px) + 20px))",le=8,br=1240,xe="'VelosteFont', system-ui, Avenir, Helvetica, Arial, sans-serif",be="system-ui, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",ce="ui-monospace, 'Cascadia Code', 'SF Mono', Consolas, monospace",wr=[{id:"intro",title:"Custom web design, motion, and interactive development.",body:"Veloste is a Brisbane design and development studio building custom websites, motion-led interfaces, and immersive 3D experiences for Brisbane businesses."},{id:"services",title:"Custom websites built to convert.",body:"For teams that need more than a theme: clean structure, conversion-focused UX, strong visual systems, and code your team can iterate with confidence."},{id:"work",title:"Built for teams that need clarity and momentum.",body:"Veloste works with Brisbane small businesses and founder-led teams - local service businesses that need qualified leads, teams replacing dated websites that do not explain value clearly, and businesses launching new offers that need a conversion-ready web presence quickly."},{id:"team",title:"Discovery through launch, with clear scope.",body:"Every project starts with discovery: goals, audience, constraints, and conversion path. From there we shape structure and art direction, build with responsive QA and performance tuning, then support launch and post-launch iteration. We work directly with businesses across Brisbane."}],Sr=[{title:"Brand-led website design and development",body:"Positioning, UX, visual systems, and implementation shaped around the offer."},{title:"Interaction and motion system design",body:"Motion that clarifies the experience instead of decorating around it."},{title:"Immersive 3D web experiences",body:"Real-time interfaces for teams that need a distinctive first impression."}],Er=["Custom builds","Conversion-focused UX","Motion-led interfaces"],Tr=["Local service businesses that need qualified leads.","Teams replacing dated sites that no longer explain their value.","Founders launching new offers that need a focused web presence quickly."],yr=["Discovery","Structure","Art direction","Build and launch"];function Mr({active:e}){const t=D.useRef(null),s=D.useRef(null),r=D.useRef(!1),[n,i]=D.useState(!1),[a,o]=D.useState(!1);D.useEffect(()=>{const c=window.matchMedia("(prefers-reduced-motion: reduce)");o(c.matches);const h=()=>o(c.matches);return c.addEventListener("change",h),()=>c.removeEventListener("change",h)},[]);const u=D.useCallback(()=>{const c=t.current;c&&i(c.scrollHeight-c.clientHeight>2)},[]);return f.useLayoutEffect(()=>{e&&u()},[e,u]),D.useEffect(()=>{u();let c=null;return typeof ResizeObserver<"u"&&(c=new ResizeObserver(u),t.current&&c.observe(t.current)),window.addEventListener("resize",u),()=>{c?.disconnect(),window.removeEventListener("resize",u)}},[u]),D.useEffect(()=>{const c=t.current;e&&!r.current&&c&&(c.scrollTo({top:0,behavior:"auto"}),u()),r.current=e},[e,u]),l.jsxs(l.Fragment,{children:[l.jsx("style",{children:`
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
          width: min(100%, ${br}px);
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
          font-family: ${xe};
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
          font-family: ${be};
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
          font-family: ${xe};
          font-size: clamp(28px, 4.7vw, 68px);
          line-height: 0.94;
          letter-spacing: 0.01em;
          color: #000;
        }
        .about-service-body {
          margin: 0;
          align-self: center;
          font-family: ${be};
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
          font-family: ${be};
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
          font-family: ${xe};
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
      `}),l.jsx("div",{style:{position:"relative",display:"flex",width:"100%",height:"calc(var(--vh, 1vh) * 100)",background:"transparent",color:"#000",pointerEvents:e?"auto":"none",overflow:"hidden"},children:l.jsx("div",{ref:t,className:"about-scroll",style:{flex:1,height:"100%",width:"100%",overflowY:e?"auto":"hidden",WebkitOverflowScrolling:e?"touch":"auto",overscrollBehavior:e?"contain":"auto",touchAction:e?"auto":"none",padding:xr},onWheel:c=>{if(!e)return;const h=t.current;if(!h)return;const{scrollTop:d,scrollHeight:m,clientHeight:p}=h,g=d<=le,x=d+p>=m-le;g&&c.deltaY<0||x&&c.deltaY>0||c.stopPropagation()},onTouchStart:c=>{!e||c.touches.length!==1||(s.current=c.touches[0].clientY)},onTouchEnd:()=>{s.current=null},onTouchMoveCapture:c=>{if(!e||!n||c.touches.length!==1)return;const h=c.touches[0].clientY,d=s.current;if(d===null)return;const m=d-h;s.current=h;const p=t.current;if(!p)return;const{scrollTop:g,scrollHeight:x,clientHeight:M}=p,w=g<=le,b=g+M>=x-le;w&&m<0||b&&m>0||c.stopPropagation()},onPointerDownCapture:c=>{e&&c.stopPropagation()},children:l.jsxs("div",{className:"about-shell",children:[wr.map((c,h)=>l.jsxs("section",{className:`about-block about-block--${c.id} about-reveal`,style:{animationDelay:a?"0ms":`${h*70}ms`},"aria-label":c.title,children:[l.jsx("aside",{className:"about-rail","aria-hidden":!0}),l.jsxs("div",{className:"about-content",children:[l.jsx("div",{className:"about-heading",children:l.jsx("h2",{className:"about-title",children:c.title})}),l.jsxs("div",{className:"about-support",children:[l.jsx("p",{className:"about-body",children:c.body}),c.id==="intro"&&l.jsxs(l.Fragment,{children:[l.jsx("div",{className:"about-signals","aria-label":"Veloste focus",children:Er.map(d=>l.jsx("span",{className:"about-signal",children:d},d))}),l.jsx("button",{type:"button",className:"about-case-link",onClick:()=>window.dispatchEvent(new CustomEvent("veloste:openWork")),children:"View case studies"})]}),c.id==="work"&&l.jsx("ul",{className:"about-fit-list","aria-label":"Who Veloste works with",children:Tr.map(d=>l.jsx("li",{children:d},d))}),c.id==="team"&&l.jsx("ul",{className:"about-process","aria-label":"Veloste process",children:yr.map(d=>l.jsx("li",{children:l.jsx("span",{className:"about-process-name",children:d})},d))})]}),c.id==="services"&&l.jsx("ul",{className:"about-services","aria-label":"Veloste services",children:Sr.map(d=>l.jsxs("li",{children:[l.jsx("p",{className:"about-service-title",children:d.title}),l.jsx("p",{className:"about-service-body",children:d.body})]},d.title))})]})]},c.id)),l.jsxs("nav",{className:"about-resource-links","aria-label":"Veloste services and work",children:[l.jsx("a",{href:"/web-developer-brisbane/",children:"Brisbane web developer services"}),l.jsx("a",{href:"/case-studies/juniper-hotel/",children:"Juniper Hotel case study"}),l.jsx("a",{href:"/case-studies/golden-electrical/",children:"Golden Electrical case study"}),l.jsx("a",{href:"/case-studies/veloste/",children:"Veloste.com case study"}),l.jsx("a",{href:"/resources/website-brief-brisbane/",children:"Free website brief builder"}),l.jsx("a",{href:"/web-developer-brisbane/#contact",onClick:c=>{c.preventDefault(),window.dispatchEvent(new CustomEvent("veloste:setProgress",{detail:{p:1}}))},children:"Start a website project"})]})]})})})]})}const Rr="max(12vh, calc(env(safe-area-inset-top, 0px) + 84px)) max(20px, calc(env(safe-area-inset-right, 0px) + 20px)) max(10vh, calc(env(safe-area-inset-bottom, 0px) + 20px)) max(20px, calc(env(safe-area-inset-left, 0px) + 20px))",Br=1240,_r="'VelosteFont', system-ui, Avenir, Helvetica, Arial, sans-serif",se="system-ui, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",qe="ui-monospace, 'Cascadia Code', 'SF Mono', Consolas, monospace",Cr=/^(localhost|127\.0\.0\.1)$/.test(window.location.hostname)?"":"https://veloste-mailer.vercel.app".replace(/\/+$/,"");function Ur({active:e}){const[t,s]=D.useState(""),[r,n]=D.useState(""),[i,a]=D.useState(""),[o,u]=D.useState(!1),[c,h]=D.useState(!1),[d,m]=D.useState("");async function p(g){if(g.preventDefault(),!o){u(!0),m("");try{const x=await fetch(`${Cr}/api/contact`,{method:"POST",credentials:"omit",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:t,email:r,message:i})});if(x.status===429)throw new Error("Too many messages. Please wait before trying again or email contact@veloste.com.");if(!x.ok||(await x.json()).ok!==!0)throw new Error("Unable to send your message. Please try again or email contact@veloste.com.");h(!0),s(""),n(""),a("")}catch(x){m(x instanceof Error?x.message:"Failed to send message. Please try again.")}finally{u(!1)}}}return l.jsxs(l.Fragment,{children:[l.jsx("style",{children:`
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
          width: min(100%, ${Br}px);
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
          font-family: ${_r};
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
      `}),l.jsx("div",{className:"contact-scroll",style:{display:"flex",width:"100%",height:"calc(var(--vh, 1vh) * 100)",background:"transparent",color:"#000",pointerEvents:e?"auto":"none",overflowY:e?"auto":"hidden",WebkitOverflowScrolling:e?"touch":"auto",overscrollBehavior:e?"contain":"auto",touchAction:e?"auto":"none",padding:Rr,boxSizing:"border-box"},children:l.jsx("div",{className:"contact-shell",children:l.jsx("section",{className:"contact-block","aria-label":"05 Contact",children:l.jsxs("div",{className:"contact-content",children:[l.jsx("h2",{className:"contact-title",children:"Get a scoped quote."}),l.jsx("p",{className:"contact-body",children:"Share your business type, timeline, and budget range. We'll reply with a recommended scope and next steps."}),l.jsxs("p",{className:"contact-meta",children:["Serving businesses across Brisbane, Queensland. Email"," ",l.jsx("a",{href:"mailto:contact@veloste.com",children:"contact@veloste.com"})," or call ",l.jsx("a",{href:"tel:+18255214542",children:"+1 (825) 521-4542"}),"."]}),l.jsxs("p",{className:"contact-meta",children:["Prefer to scope it yourself first? Try the free"," ",l.jsx("a",{href:"/resources/website-brief-brisbane/",children:"website brief builder"}),"."]}),c?l.jsx("p",{className:"contact-success",role:"status",children:"Thanks — we'll get back to you shortly."}):l.jsxs("form",{className:"contact-form",method:"post",onSubmit:p,"aria-describedby":"contact-privacy",children:[l.jsxs("div",{className:"contact-fields-row",children:[l.jsxs("div",{className:"contact-field-wrap",children:[l.jsx("label",{htmlFor:"contact-name",className:"contact-label",children:"Name"}),l.jsx("input",{id:"contact-name",className:"contact-field",type:"text",value:t,onChange:g=>s(g.target.value),required:!0,minLength:1,maxLength:100,autoComplete:"name",placeholder:"Your name"})]}),l.jsxs("div",{className:"contact-field-wrap",children:[l.jsx("label",{htmlFor:"contact-email",className:"contact-label",children:"Email"}),l.jsx("input",{id:"contact-email",className:"contact-field",type:"email",value:r,onChange:g=>n(g.target.value),required:!0,maxLength:254,autoComplete:"email",placeholder:"you@example.com"})]})]}),l.jsxs("div",{className:"contact-field-wrap",children:[l.jsx("label",{htmlFor:"contact-message",className:"contact-label",children:"Message"}),l.jsx("textarea",{id:"contact-message",className:"contact-field contact-textarea",required:!0,minLength:5,maxLength:5e3,value:i,onChange:g=>a(g.target.value),placeholder:"Tell us about your project, timeline, and goals…",rows:5})]}),l.jsxs("p",{className:"contact-consent",id:"contact-privacy",children:["By sending, you ask Veloste Limited to use your name, email, and message to respond to your inquiry. Our hosting and email providers process these details, including outside Australia. This does not subscribe you to marketing. Please do not send passwords, payment details, or sensitive personal information. See our ",l.jsx("a",{href:"/privacy/",children:"privacy policy"}),", including provider information and how to contact our privacy officer."]}),d&&l.jsx("p",{className:"contact-error",role:"alert","aria-live":"polite",children:d}),l.jsx("button",{type:"submit",className:"contact-submit",disabled:o,children:o?"Sending…":"Send message"})]})]})})})})]})}const Pr=D.memo(Mr),Dr=D.memo(Ur);function Ar({leftInteractive:e,rightInteractive:t}){return l.jsxs("div",{className:"veloste-overlay","aria-hidden":!1,children:[l.jsxs("div",{className:"veloste-scroll-indicators","aria-hidden":!0,children:[l.jsxs("div",{className:"veloste-scroll-indicator veloste-scroll-indicator--left",children:[l.jsx("svg",{width:"18",height:"18",viewBox:"0 0 18 18",fill:"none",children:l.jsx("path",{d:"M11 4L6 9L11 14",stroke:"#fff",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),l.jsx("span",{children:"Contact"})]}),l.jsxs("div",{className:"veloste-scroll-indicator veloste-scroll-indicator--right",children:[l.jsx("span",{children:"About"}),l.jsx("svg",{width:"18",height:"18",viewBox:"0 0 18 18",fill:"none",children:l.jsx("path",{d:"M7 4L12 9L7 14",stroke:"#fff",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})]})]}),l.jsx("div",{className:"veloste-pane veloste-pane--left",inert:!e,children:l.jsx(Pr,{active:e})}),l.jsx("div",{className:"veloste-pane veloste-pane--right",inert:!t,children:l.jsx(Dr,{active:t,stacked:!0})})]})}const Xe=.008,Ye=.016,Qe=10,Ze=6.5,Je=22;function Ir(){const{sceneRefs:e}=ee(),t=f.useRef(null),s=f.useRef(null),r=f.useRef(null),n=f.useRef(null),i=f.useRef(null),a=f.useRef(1);return Z(()=>{const o=e.lightBoost.current;Math.abs(o-a.current)<1e-4||(a.current=o,t.current&&(t.current.intensity=Xe*o),s.current&&(s.current.intensity=Ye*o),r.current&&(r.current.intensity=Qe*o),n.current&&(n.current.intensity=Ze*o),i.current&&(i.current.intensity=Je*o))}),l.jsxs(l.Fragment,{children:[l.jsx("ambientLight",{ref:t,intensity:Xe}),l.jsx("hemisphereLight",{ref:s,intensity:Ye,color:"#ffffff",groundColor:"#000000"}),l.jsx("directionalLight",{ref:r,position:[5.5,6.5,5.5],intensity:Qe,color:"#ffffff"}),l.jsx("directionalLight",{ref:n,position:[-7.5,2.8,-5.5],intensity:Ze,color:"#ffffff"}),l.jsx("pointLight",{ref:i,position:[-1.8,-5.8,3.2],intensity:Je,color:"#ffffff",distance:7,decay:2}),l.jsxs(Ft,{background:!1,blur:.55,frames:1,children:[l.jsx($,{intensity:28,form:"rect",color:"#ffffff",scale:[1.4,1.1,1],position:[2.4,3.2,3.6],rotation:[-.62,-.32,0]}),l.jsx($,{intensity:17,form:"rect",color:"#ffffff",scale:[1.5,.32,1],position:[1.2,.8,2.4],rotation:[-.12,-.18,0]}),l.jsx($,{intensity:22,form:"rect",color:"#ffffff",scale:[.42,7.5,1],position:[-2.1,.45,-3.6],rotation:[0,Math.PI,0]}),l.jsx($,{intensity:15,form:"rect",color:"#ffffff",scale:[.38,6,1],position:[2.3,-.15,-3.4],rotation:[0,Math.PI,0]}),l.jsx($,{intensity:20,form:"rect",color:"#ffffff",scale:[5.5,.38,1],position:[0,3.1,-3.2],rotation:[-.42,0,0]}),l.jsx($,{intensity:13,form:"rect",color:"#ffffff",scale:[4.5,.32,1],position:[0,-2.6,-3.3],rotation:[.38,0,0]}),l.jsx($,{intensity:7,form:"rect",color:"#ffffff",scale:[5,1.1,1],position:[.5,6.2,-1.2],rotation:[Math.PI/2.35,.12,0]})]})]})}const et=(e,t,s)=>{const r=A.clamp((s-e)/Math.max(1e-6,t-e),0,1);return r*r*(3-2*r)};function Nr(e,{deadZone:t=.15,easePower:s=1.5,curvePower:r=1.6}={}){const n=M=>A.clamp((M-t)/(1-t),0,1),i=Math.max(0,e),a=Math.max(0,-e),o=Math.pow(n(i),s),u=Math.pow(n(a),s),c=Math.pow(o,r),h=Math.pow(u,r),d=et(.62,.95,c),m=et(.62,.95,h),p=A.clamp(Math.pow(m,.88),0,1),g=A.clamp(Math.pow(d,.88),0,1),x=Math.max(p,g);return{leftOpacity:m,rightOpacity:d,aboutBlurAmount:p,contactBlurAmount:g,overlayBlurAmount:x,indicatorOpacity:1-Math.min(1,Math.abs(e)/t)}}const tt=360,Or=240,Lr=120,Fr=120,we=2e3,Y=()=>typeof performance<"u"?performance.now():Date.now(),ue=e=>Math.max(0,Math.min(1,e)),re=(e,t,s)=>{e.push(t),e.length>s&&e.shift()},kr=(e,t)=>{if(!e.length)return 0;const s=[...e].sort((n,i)=>n-i),r=Math.min(s.length-1,Math.floor((s.length-1)*t));return s[r]},P=(e,t=2)=>Number(e.toFixed(t)),zr=()=>{if(typeof window>"u")return!1;if(new URLSearchParams(window.location.search).get("debugScroll")==="1")return!0;try{return window.localStorage.getItem("velosteDebugScroll")==="1"}catch{return!1}};class Hr{enabled=zr();frameTimesMs=[];frameTs=[];inputEvents=[];longTasks=[];thresholdEvents=[];pCurrent=0;pTarget=0;overlayBlur=0;leftOpacity=0;rightOpacity=0;indicatorOpacity=1;scrollCurveConfig=null;recordFrame({dtSeconds:t,pCurrent:s,pTarget:r}){if(!this.enabled)return;const n=Y(),i=t*1e3;re(this.frameTimesMs,i,tt),re(this.frameTs,n,tt),this.pCurrent=s,this.pTarget=r}recordDerived({overlayBlur:t,leftOpacity:s,rightOpacity:r,indicatorOpacity:n}){this.enabled&&(this.overlayBlur=ue(t),this.leftOpacity=ue(s),this.rightOpacity=ue(r),this.indicatorOpacity=ue(n))}recordInput(t){this.enabled&&re(this.inputEvents,t,Or)}recordLongTask(t){this.enabled&&re(this.longTasks,{t:Y(),duration:Math.max(0,t)},Lr)}recordThreshold(t,s){this.enabled&&re(this.thresholdEvents,{t:Y(),name:t,active:s},Fr)}setCurveConfig(t){this.enabled&&(this.scrollCurveConfig=t)}recentFilter(t,s){const r=Y()-s;return t.filter(n=>n.t>=r)}getSnapshot(t=we){if(!this.enabled)return{enabled:!1,fpsAvg:0,fpsP95:0,frameTimeAvgMs:0,frameTimeP95Ms:0,worstFrameMs:0,droppedPct:0,longTaskCount:0,longTaskMaxMs:0,wheelPerSec:0,touchPerSec:0,consumedInputPct:0,clampedInputPct:0,maxDeltaP:0,pCurrent:0,pTarget:0,overlayBlur:0,leftOpacity:0,rightOpacity:0,indicatorOpacity:1,sampleCount:0};const s=Y()-t,r=this.frameTimesMs.filter((w,b)=>this.frameTs[b]>=s),n=r.length,i=n>0?r.reduce((w,b)=>w+b,0)/n:0,a=kr(r,.95),o=r.length?Math.max(...r):0,u=r.filter(w=>w>20).length,c=this.recentFilter(this.inputEvents,t),h=c.filter(w=>w.mode==="wheel").length,d=c.filter(w=>w.mode==="touch").length,m=c.filter(w=>w.consumed).length,p=c.filter(w=>w.clamped).length,g=c.length?Math.max(...c.map(w=>Math.abs(w.deltaP))):0,x=this.recentFilter(this.longTasks,t),M=x.length?Math.max(...x.map(w=>w.duration)):0;return{enabled:!0,fpsAvg:P(i>0?1e3/i:0,1),fpsP95:P(a>0?1e3/a:0,1),frameTimeAvgMs:P(i,2),frameTimeP95Ms:P(a,2),worstFrameMs:P(o,2),droppedPct:P(n>0?u/n*100:0,1),longTaskCount:x.length,longTaskMaxMs:P(M,1),wheelPerSec:P(h*1e3/Math.max(1,t),1),touchPerSec:P(d*1e3/Math.max(1,t),1),consumedInputPct:P(c.length?m/c.length*100:0,1),clampedInputPct:P(c.length?p/c.length*100:0,1),maxDeltaP:P(g,4),pCurrent:P(this.pCurrent,4),pTarget:P(this.pTarget,4),overlayBlur:P(this.overlayBlur,3),leftOpacity:P(this.leftOpacity,3),rightOpacity:P(this.rightOpacity,3),indicatorOpacity:P(this.indicatorOpacity,3),sampleCount:n}}getSummaryLine(t=we){const s=this.getSnapshot(t);return s.enabled?[`fps ${s.fpsAvg} (p95 ${s.fpsP95})`,`ft ${s.frameTimeAvgMs}ms (p95 ${s.frameTimeP95Ms}ms)`,`drop ${s.droppedPct}%`,`long ${s.longTaskCount}/${s.longTaskMaxMs}ms`,`wheel ${s.wheelPerSec}/s`,`max dP ${s.maxDeltaP}`,`p ${s.pCurrent} -> ${s.pTarget}`,`blur ${s.overlayBlur}`].join(" | "):"scroll-debug disabled"}buildReport(t=we){return{snapshot:this.getSnapshot(t),recentThresholdEvents:this.recentFilter(this.thresholdEvents,t).map(s=>({ageMs:P(Y()-s.t,1),name:s.name,active:s.active})),curveConfig:this.scrollCurveConfig,generatedAtIso:new Date().toISOString()}}}const I=new Hr;typeof window<"u"&&I.enabled&&(window.velosteScrollDebugReport=()=>I.buildReport());const Gr=.88,jr=.72,Vr=.88,Wr=.72,$r=.7,Kr=.55,st=1.6,qr=.01;function Xr(e,t){return Math.round(e*t)/t}function de(e,t,s,r,n,i=a=>a.toFixed(3)){const a=Xr(n,1/qr);t[s]!==a&&(t[s]=a,e.style.setProperty(r,i(a)))}function Yr({groupRef:e,cssRootRef:t,maxYaw:s,deadZone:r=.15,easePower:n=1.5,curvePower:i=1.6}){const{pRef:a,sceneRefs:o}=ee(),u=f.useRef(!1),c=f.useRef(!1),h=f.useRef(!1),d=f.useRef(!1),m=f.useRef({});return f.useEffect(()=>{const p=t?.current;return()=>{document.documentElement.classList.remove("veloste-panel-open","veloste-light");const g=p??document.documentElement;g.style.removeProperty("--veloste-about-open"),g.style.removeProperty("--veloste-left-opacity"),g.style.removeProperty("--veloste-right-opacity"),g.style.removeProperty("--veloste-indicator-opacity")}},[t]),Z(()=>{const p=Nr(a.current,{deadZone:r,easePower:n,curvePower:i}),{leftOpacity:g,rightOpacity:x,overlayBlurAmount:M,indicatorOpacity:w}=p;I.setCurveConfig({deadZone:r,easePower:n,curvePower:i}),I.recordDerived({overlayBlur:M,leftOpacity:g,rightOpacity:x,indicatorOpacity:w}),e.current&&(e.current.rotation.y=a.current*s);const b=M<.02?0:M;o.glow.current=b,o.lightBoost.current=1+b*.6,o.overlayBlur.current=b;{const v=t?.current??document.documentElement,B=m.current;de(v,B,"open","--veloste-about-open",M),de(v,B,"leftOpacity","--veloste-left-opacity",Math.pow(g,st)),de(v,B,"rightOpacity","--veloste-right-opacity",Math.pow(x,st)),de(v,B,"indicatorOpacity","--veloste-indicator-opacity",w);const C=M>.02;C!==c.current&&(c.current=C,document.documentElement.classList.toggle("veloste-panel-open",C),I.recordThreshold("panelOpen",C));const E=u.current?M>Kr:M>$r;E!==u.current&&(u.current=E,document.documentElement.classList.toggle("veloste-light",E),I.recordThreshold("lightPage",E))}const S=h.current?g>jr:g>Gr;S!==h.current&&(h.current=S,I.recordThreshold("leftInteractive",S),window.dispatchEvent(new CustomEvent("veloste:leftInteractive",{detail:{active:S}})));const _=d.current?x>Wr:x>Vr;_!==d.current&&(d.current=_,I.recordThreshold("rightInteractive",_),window.dispatchEvent(new CustomEvent("veloste:rightInteractive",{detail:{active:_}})))}),null}function Qr({smooth:e,children:t}){const s=f.useRef(0),r=f.useRef(0),n=f.useRef(0),i=f.useRef(1),a=f.useRef(0),o=f.useMemo(()=>({pRef:s,pTargetRef:r,smooth:e,sceneRefs:{glow:n,lightBoost:i,overlayBlur:a}}),[e]);return l.jsx(gt.Provider,{value:o,children:t})}function Zr({children:e}){const{pRef:t,pTargetRef:s,smooth:r}=ee(),n=f.useRef(0);return Z((i,a)=>{const o=87*-Math.log(r),u=Math.min(a,1/30),c=t.current,h=s.current,d=h-c,m=n.current;if(Math.abs(d)>1e-4||Math.abs(m)>.001){const p=o*o*d-2*o*m;n.current=m+p*u,t.current=A.clamp(c+n.current*u,-1,1),i.invalidate()}else c!==h&&(t.current=h,n.current=0,i.invalidate());I.recordFrame({dtSeconds:a,pCurrent:t.current,pTarget:s.current})}),l.jsx(l.Fragment,{children:e})}function Jr({ticksToMax:e,notchSize:t,polarity:s,children:r}){const{pTargetRef:n}=ee(),i=Te(a=>a.invalidate);return f.useEffect(()=>{const a=v=>A.clamp(v,-1,1),o=()=>n.current<=-.999999,u=()=>n.current>=.999999,c=v=>-(v/t)*s/e,h=v=>!(v>0&&u()||v<0&&o()),d=(v,B)=>{if(!(v instanceof Element))return!1;const C=v.closest(".about-scroll, .contact-scroll");if(!C||getComputedStyle(C).overflowY==="hidden")return!1;const E=C.scrollHeight-C.clientHeight;return E<=1?!1:B>0?C.scrollTop<E-1:B<0?C.scrollTop>1:!1},m=v=>{const B=v.deltaMode===1?16:v.deltaMode===2?window.innerHeight:1,C=v.deltaY*B;if(d(v.target,C))return;const E=c(C),U=n.current+E,z=a(U),G=h(E);I.recordInput({t:performance.now(),mode:"wheel",deltaP:E,consumed:G,clamped:Math.abs(z-U)>1e-9}),G&&(v.preventDefault(),n.current=z,i())};let p=0,g=!1,x=!1;const M=v=>{v.touches.length===1&&(g=!0,x=!1,p=v.touches[0].clientY)},w=v=>{if(!g||v.touches.length!==1)return;const B=v.touches[0].clientY,C=p-B;if(p=B,x)return;if(d(v.target,C)||!v.cancelable){x=!0;return}const E=c(C),U=n.current+E,z=a(U),G=h(E);I.recordInput({t:performance.now(),mode:"touch",deltaP:E,consumed:G,clamped:Math.abs(z-U)>1e-9}),G&&(v.preventDefault(),n.current=z,i())},b=()=>{g=!1,x=!1},S=v=>{const B=v.detail;if(!B||typeof B.p!="number")return;const C=a(B.p);I.recordInput({t:performance.now(),mode:"api",deltaP:B.p-n.current,consumed:!0,clamped:Math.abs(C-B.p)>1e-9}),n.current=C,i()},_=()=>{const v=window.location.hash;v!=="#about"&&v!=="#contact"||(n.current=a(v==="#about"?-1:1),i())};return _(),window.addEventListener("wheel",m,{passive:!1}),window.addEventListener("touchstart",M,{passive:!0}),window.addEventListener("touchmove",w,{passive:!1}),window.addEventListener("touchend",b,{passive:!0}),window.addEventListener("hashchange",_),window.addEventListener("veloste:setProgress",S),()=>{window.removeEventListener("hashchange",_),window.removeEventListener("wheel",m),window.removeEventListener("touchstart",M),window.removeEventListener("touchmove",w),window.removeEventListener("touchend",b),window.removeEventListener("veloste:setProgress",S)}},[e,t,s,n,i]),l.jsx(l.Fragment,{children:r})}function en({children:e,ticksToMax:t=24,notchSize:s=120,polarity:r=1,smooth:n=.85}){return l.jsx(Qr,{smooth:n,children:l.jsx(Jr,{ticksToMax:t,notchSize:s,polarity:r,children:l.jsx(Zr,{children:e})})})}const Se=2e3,tn={enabled:!1,fpsAvg:0,fpsP95:0,frameTimeAvgMs:0,frameTimeP95Ms:0,worstFrameMs:0,droppedPct:0,longTaskCount:0,longTaskMaxMs:0,wheelPerSec:0,touchPerSec:0,consumedInputPct:0,clampedInputPct:0,maxDeltaP:0,pCurrent:0,pTarget:0,overlayBlur:0,leftOpacity:0,rightOpacity:0,indicatorOpacity:1,sampleCount:0};function sn(){const[e,t]=f.useState(tn);return f.useEffect(()=>{if(!I.enabled)return;const s=window.setInterval(()=>{t(I.getSnapshot(Se))},250),r=window.setInterval(()=>{console.info(`[scroll-debug] ${I.getSummaryLine(Se)}`)},Se);return()=>{window.clearInterval(s),window.clearInterval(r)}},[]),f.useEffect(()=>{if(!I.enabled||typeof PerformanceObserver>"u")return;const s=new PerformanceObserver(r=>{for(const n of r.getEntries())I.recordLongTask(n.duration)});try{s.observe({type:"longtask",buffered:!0})}catch{return}return()=>s.disconnect()},[]),I.enabled?l.jsx("aside",{"aria-live":"off",style:{position:"absolute",top:10,right:10,zIndex:30,pointerEvents:"none",userSelect:"text",background:"rgba(0, 0, 0, 0.65)",color:"#d8f1ff",border:"1px solid rgba(152, 220, 255, 0.35)",borderRadius:8,padding:"8px 10px",font:"11px/1.35 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",minWidth:240,whiteSpace:"pre"},children:[`fps ${e.fpsAvg} | p95 ${e.fpsP95}`,`ft ${e.frameTimeAvgMs}ms | p95 ${e.frameTimeP95Ms}ms`,`drop ${e.droppedPct}% | worst ${e.worstFrameMs}ms`,`long ${e.longTaskCount} | max ${e.longTaskMaxMs}ms`,`wheel ${e.wheelPerSec}/s touch ${e.touchPerSec}/s`,`consume ${e.consumedInputPct}% clamp ${e.clampedInputPct}%`,`max dP ${e.maxDeltaP}`,`p ${e.pCurrent} -> ${e.pTarget}`,`L ${e.leftOpacity}  R ${e.rightOpacity}`,`blur ${e.overlayBlur}  ind ${e.indicatorOpacity}`].join(`
`)}):null}function rn({onOpenWork:e,onCloseWork:t,onPrefetchWork:s}){return f.useEffect(()=>{const r=document.getElementById("home-nav"),n=document.getElementById("work");let i=null;function a(h,d){const m=d.detail.active,p=document.getElementById(h);m?(i=h,p.setAttribute("aria-current","location")):(i===h&&(i=null),p.removeAttribute("aria-current"))}const o=h=>a("about",h),u=h=>a("contact",h);function c(h){if(h.defaultPrevented||h.button!==0||h.metaKey||h.ctrlKey||h.shiftKey||h.altKey||!document.documentElement.classList.contains("scene-ready"))return;const d=h.target instanceof Element?h.target.closest("a"):null;if(!d||!["about","work","contact"].includes(d.id))return;h.preventDefault();const m=!!r.closest("dialog[open]");if(m&&t(),d.id==="work")m||e();else{const p=!m&&i===d.id?0:d.id==="about"?-1:1;window.dispatchEvent(new CustomEvent("veloste:setProgress",{detail:{p}}))}}return r.addEventListener("click",c),n.addEventListener("mouseenter",s),n.addEventListener("focus",s),window.addEventListener("veloste:leftInteractive",o),window.addEventListener("veloste:rightInteractive",u),()=>{r.removeEventListener("click",c),n.removeEventListener("mouseenter",s),n.removeEventListener("focus",s),window.removeEventListener("veloste:leftInteractive",o),window.removeEventListener("veloste:rightInteractive",u),r.querySelector("[aria-current]")?.removeAttribute("aria-current")}},[e,t,s]),null}function nn(){if(typeof window>"u")return 0;const e=window.visualViewport;return e?.height?e.height:window.innerHeight}function an(){f.useEffect(()=>{const e=()=>{const s=nn();document.documentElement.style.setProperty("--vh",`${s*.01}px`)};e(),window.addEventListener("resize",e);const t=window.visualViewport;return t?.addEventListener("resize",e),t?.addEventListener("scroll",e),()=>{window.removeEventListener("resize",e),t?.removeEventListener("resize",e),t?.removeEventListener("scroll",e)}},[])}const xt=()=>St(()=>import("./WorkPane-Ce4UtwAa.js"),__vite__mapDeps([0,1])),on=f.lazy(xt);function ln(){const[e,t]=f.useState(1.5);return f.useEffect(()=>{const s=()=>{const r=window.innerWidth;t(r<480?1.15:r<768?1.35:1.5)};return s(),window.addEventListener("resize",s),()=>window.removeEventListener("resize",s)},[]),e}function cn(){return f.useEffect(()=>(document.documentElement.classList.add("scene-ready"),()=>document.documentElement.classList.remove("scene-ready")),[]),null}const un=D.memo(function({groupRef:t,cssRootRef:s,maxYaw:r,deadZone:n,easePower:i,curvePower:a,groupZ:o,maxDpr:u,toneMappingExposure:c}){return l.jsx(Tt,{className:"logo-canvas",frameloop:"demand",dpr:[1,Math.min(u,typeof window<"u"?window.devicePixelRatio:1)],gl:{alpha:!0,antialias:!1,powerPreference:"high-performance",toneMapping:Ot,toneMappingExposure:c},style:{background:"transparent",touchAction:"none"},camera:{position:[0,0,7],fov:80},children:l.jsx(f.Suspense,{fallback:null,children:l.jsxs(en,{ticksToMax:7,notchSize:48,polarity:1,smooth:.88,children:[l.jsx(Yr,{groupRef:t,cssRootRef:s,maxYaw:r,deadZone:n,easePower:i,curvePower:a}),l.jsx(cn,{}),l.jsx(Ir,{}),l.jsxs("group",{ref:t,position:[0,0,o],children:[l.jsx(fr,{rotation:[0,Math.PI*1.5,0]}),l.jsx(gr,{groupWorldZ:o})]}),l.jsxs(lr,{multisampling:u>1.25?2:0,children:[l.jsx(ur,{intensity:.36,luminanceThreshold:.72,luminanceSmoothing:.18,mipmapBlur:!0}),l.jsx(dr,{offset:.32,darkness:.72})]})]})})})}),dn=()=>{an();const e=f.useRef(null),t=f.useRef(null),s=1,r=A.degToRad(40),n=ln(),i=.15,a=1.5,o=1.6,u={whites:52,highlights:46,shadows:-76,blacks:-86},c=_=>A.clamp(_/100,-1,1),h=1+c(u.whites)*.22+c(u.highlights)*.2-Math.abs(c(u.shadows))*.06-Math.abs(c(u.blacks))*.05,[d,m]=f.useState(!1),[p,g]=f.useState(!1),[x,M]=f.useState(!1),w=f.useCallback(()=>M(!0),[]),b=f.useCallback(()=>M(!1),[]),S=f.useCallback(()=>{xt()},[]);return f.useEffect(()=>{const _=E=>{const F=E.detail.active;m(F)},v=E=>{const F=E.detail.active;g(F)},B=()=>M(!0),C=()=>{const E=window.location.hash;E==="#work"?M(!0):(E==="#about"||E==="#contact")&&M(!1)};return C(),window.addEventListener("veloste:leftInteractive",_),window.addEventListener("veloste:rightInteractive",v),window.addEventListener("veloste:openWork",B),window.addEventListener("hashchange",C),()=>{window.removeEventListener("veloste:leftInteractive",_),window.removeEventListener("veloste:rightInteractive",v),window.removeEventListener("veloste:openWork",B),window.removeEventListener("hashchange",C)}},[]),l.jsxs("div",{className:"logo-wrap",ref:t,children:[l.jsx("div",{className:"bg-text",children:"VELOSTE"}),l.jsx("div",{className:"logo-about-plate","aria-hidden":!0}),l.jsx(un,{groupRef:e,cssRootRef:t,maxYaw:r,deadZone:i,easePower:a,curvePower:o,groupZ:s,maxDpr:n,toneMappingExposure:h}),l.jsx(Ar,{leftInteractive:d,rightInteractive:p}),l.jsx(rn,{onOpenWork:w,onCloseWork:b,onPrefetchWork:S}),x&&l.jsx(f.Suspense,{fallback:null,children:l.jsx(on,{onClose:b})}),l.jsx(sn,{})]})};function rt(){document.documentElement.classList.remove("scene-ready","veloste-light","veloste-panel-open")}function xn(){const e=document.getElementById("root"),t=wt.createRoot(e,{onUncaughtError:rt});e.addEventListener("webglcontextlost",()=>{rt(),t.unmount()},{capture:!0,once:!0}),t.render(l.jsx(f.StrictMode,{children:l.jsx(dn,{})}))}export{xn as mountScene};
