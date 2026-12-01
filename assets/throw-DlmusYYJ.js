import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{n as t,t as n}from"./jsx-runtime-C3cWAN_r.js";/* empty css            *//* empty css                       */import{a as r,c as i,d as a,f as o,g as s,i as c,l,n as u,o as d,p as f,r as p,s as m,t as h,u as g}from"./content-Do9Hx9qB.js";import{t as _}from"./version-BYjtpqAx.js";import{n as v,t as y}from"./github-D_t9GUTT.js";import{n as b,t as x}from"./notes-Dhr7Eb-u.js";import{a as S,c as C,r as w}from"./utils-DXhd7Sog.js";import{a as T,t as E}from"./three.module-CxBI3RDy.js";import{n as D,t as O}from"./opentype.module-YAu4MIfx.js";import{$r as k,A,Ar as j,Dr as M,Dt as N,F as P,Fi as F,Gt as I,Hn as ee,Ja as te,Li as ne,Ni as re,Nr as ie,Qi as ae,Rn as L,Rt as R,St as oe,U as z,Wi as se,Wr as ce,Xt as le,Yt as B,_r as V,an as H,ar as ue,do as de,ea as fe,ft as pe,ir as me,j as he,jr as ge,kr as _e,no as U,oa as ve,on as ye,pa as be,pn as xe,qt as Se,r as Ce,ro as W,rr as we,zi as Te}from"./three.core-BF58tRDi.js";var G=e(t(),1),K=typeof requestAnimationFrame==`function`,Ee=()=>typeof performance<`u`&&performance.now?performance.now():Date.now(),De=K?e=>requestAnimationFrame(e):e=>setTimeout(()=>e(Ee()),16),Oe=K?e=>cancelAnimationFrame(e):e=>clearTimeout(e),q=null,J=0,Y=new Set,X=[],ke=0,Ae=[],je=0,Me=1e5,Ne=class{constructor(e,t){this.fn=e,this.scheduler=t,this.deps=new Set,this.active=!0,this.paused=!1,this.dirty=!1,this.cleanupFn=null,this.children=null,this.downstream=null,this.stale=!1,this.unschedule=null,this.pass=0,this.passRuns=0,q&&(q.children??=[]).push(this)}notify(){this.active&&(this.paused?this.dirty=!0:this.scheduler?this.scheduler(this):this.run())}pause(){this.paused=!0,this.unschedule&&this.unschedule(this)&&(this.dirty=!0)}runQueued(){this.paused?this.dirty=!0:this.run()}resume(){this.paused&&(this.paused=!1,this.dirty&&(this.dirty=!1,this.run()))}run(){if(!this.active)return;this.stopChildren(),this.runCleanup(),this.cleanup();let e=q;q=this;try{let e=this.fn();return typeof e==`function`&&(this.cleanupFn=e),e}finally{q=e,this.active||this.dispose()}}runCleanup(){if(!this.cleanupFn)return;let e=this.cleanupFn;this.cleanupFn=null,Je(e)}cleanup(){this.deps.forEach(e=>e.delete(this)),this.deps.clear()}stopChildren(){if(!this.children)return;let e=this.children;this.children=null,e.forEach(e=>e.stop())}dispose(){this.stopChildren(),this.runCleanup(),this.cleanup()}stop(){this.active&&(this.active=!1,this.unschedule&&this.unschedule(this),this.dispose())}};function Pe(e){q&&q.active&&(e.add(q),q.deps.add(e))}function Fe(e,t=`effect threw`){typeof console<`u`&&console.error(`[guspira] ${t}:`,e)}function Ie(){J++,je++;try{for(;ke<X.length;){let e=X[ke++];if(Y.delete(e),!e.downstream||e.stale){if(e.pass!==je&&(e.pass=je,e.passRuns=0),++e.passRuns>Me)throw Le(),Error(`[guspira] reactive update never settled — an effect is very likely writing a signal it also reads. Use peek() to read without subscribing, or untrack().`);try{e.notify()}catch(e){Fe(e)}}}Le()}finally{J--}}function Le(){Y.clear(),X.length=0,ke=0;for(let e of Ae)e.stale=!1;Ae.length=0}function Re(e){let t=[e];for(;t.length;){let e=t.pop();e.stale||(e.stale=!0,Ae.push(e),e.downstream.forEach(e=>{e.downstream&&!e.stale&&t.push(e)}))}}function ze(e){if(e.size!==0){J++;try{e.forEach(e=>{e.downstream&&Re(e),Y.has(e)||(Y.add(e),X.push(e))})}finally{J--,J===0&&Ie()}}}function Be(e,t){return Object.is(e,t)?!0:Array.isArray(e)&&Array.isArray(t)&&e.length===t.length?e.every((e,n)=>Object.is(e,t[n])):!1}function Ve(e){let t=e,n=new Set,r=()=>(Pe(n),t);return r.set=e=>{Be(t,e)||(t=e,ze(n))},r.update=e=>r.set(e(t)),r.peek=()=>t,r.isSignal=!0,r.target=r,{sig:r,subscribers:n}}function He(e){return Ve(e).sig}function Ue(e=null){let t=new Set,n=null,r=!1,i=()=>{if(n=null,r)return 0;let e=[...t];t.clear();for(let t of e)try{t.runQueued()}catch(e){Fe(e)}return e.length};return{schedule:a=>{t.add(a),e&&!n&&!r&&(n=e(i))},unschedule:e=>t.delete(e),flush:i,get size(){return t.size},clear(){t.clear(),n&&n(),n=null},pause(){r=!0,n&&n(),n=null},resume(){r&&(r=!1,t.size&&i())},get paused(){return r}}}var We=Ue(e=>{let t=De(e);return()=>Oe(t)});function Ge(e,t={}){let{scheduler:n,lazy:r=!1}=t,i=new Ne(e,n?typeof n==`function`?n:e=>n.schedule(e):void 0);n&&typeof n.unschedule==`function`&&(i.unschedule=e=>n.unschedule(e)),r||i.run();let a=()=>i.stop();return a.stop=()=>i.stop(),a.run=()=>i.run(),a.pause=()=>i.pause(),a.resume=()=>i.resume(),a}function Ke(e){return Ge(e,{scheduler:We})}function qe(e){J++;try{return e()}finally{J--,J===0&&Ie()}}function Je(e){let t=q;q=null;try{return e()}finally{q=t}}var Ye=(e,t,n)=>e+(t-e)*n;function Xe(e,t=400,n=e=>e,r=Ye){let i=He(e),a=He(e),o=e,s=e,c=null,l=null,u=()=>{l!==null&&Oe(l),l=null,c=null},d=e=>{c===null&&(c=e);let a=Math.min(Math.max(0,e-c)/t,1);i.set(a<1?r(o,s,n(a)):s),a<1?l=De(d):u()},f=()=>i();f.peek=i.peek,f.isSignal=!0;let p=()=>a();return p.peek=a.peek,p.isSignal=!0,p.set=e=>f.set(e),p.update=e=>f.update(e),f.target=p,f.set=e=>{r===Ye&&(typeof e!=`number`||!isFinite(e))?Fe(Error(`tweened() interpolates numbers; got ${String(e)}`),`write refused`):e!==s&&(u(),o=i.peek(),s=e,a.set(e),t===0?i.set(s):(c=Ee(),l=De(d)))},f.update=e=>f.set(e(a.peek())),f.reset=e=>{u(),o=e,s=e,a.set(e),i.set(e)},Object.defineProperties(f,{duration:{get:()=>t,set:e=>{t=Math.max(0,e)}},easing:{get:()=>n,set:e=>{n=typeof e==`function`?e:e=>e}}}),f}var Ze=e=>e<0?0:e>1?1:e,Qe=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,$e=e=>e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055,et=e=>typeof e==`string`&&/^#[0-9a-f]{6}$/i.test(e);function tt(e){return[parseInt(e.slice(1,3),16)/255,parseInt(e.slice(3,5),16)/255,parseInt(e.slice(5,7),16)/255]}function nt(e){return`#${e.map(e=>Math.round(Ze(e)*255).toString(16).padStart(2,`0`)).join(``)}`}function rt([e,t,n]){let r=Qe(e),i=Qe(t),a=Qe(n),o=Math.cbrt(.4122214708*r+.5363325363*i+.0514459929*a),s=Math.cbrt(.2119034982*r+.6806995451*i+.1073969566*a),c=Math.cbrt(.0883024619*r+.2817188376*i+.6299787005*a);return[.2104542553*o+.793617785*s-.0040720468*c,1.9779984951*o-2.428592205*s+.4505937099*c,.0259040371*o+.7827717662*s-.808675766*c]}function it([e,t,n]){let r=(e+.3963377774*t+.2158037573*n)**3,i=(e-.1055613458*t-.0638541728*n)**3,a=(e-.0894841775*t-1.291485548*n)**3;return[$e(Ze(4.0767416621*r-3.3077115913*i+.2309699292*a)),$e(Ze(-1.2684380046*r+2.6097574011*i-.3413193965*a)),$e(Ze(-.0041960863*r-.7034186147*i+1.707614701*a))]}function at(e,t,n){if(n<=0)return e;if(n>=1)return t;let r=rt(e),i=rt(t);return it([r[0]+(i[0]-r[0])*n,r[1]+(i[1]-r[1])*n,r[2]+(i[2]-r[2])*n])}function ot(e,t,n){return n<=0?e:n>=1?t:nt(at(tt(e),tt(t),n))}var st=(e,t)=>Array.isArray(t)?Array.isArray(e)&&e.length===t.length&&e.every((e,n)=>st(e,t[n])):Array.isArray(e)?!1:typeof t==`number`?typeof e==`number`&&(Number.isFinite(e)||!Number.isFinite(t)):et(t)?et(e):typeof e==typeof t;function ct(e,t){if(typeof t==`number`){let t=parseFloat(e);return isFinite(t)?t:void 0}if(typeof t==`boolean`)return e===`true`||e===`1`?!0:e===`false`||e===`0`?!1:void 0;if(Array.isArray(t)){let n=e.split(`,`).map(e=>parseFloat(e));return n.length!==t.length||n.some(e=>!isFinite(e))?void 0:n}return e}function lt(e){try{let t=JSON.parse(localStorage.getItem(e));return t&&typeof t==`object`&&!Array.isArray(t)?t:{}}catch{return{}}}function ut(e,t){try{return localStorage.setItem(e,JSON.stringify(t)),!0}catch{return!1}}function dt(e,t={}){let{storageKey:n=null,exclude:r=[],url:i=!1,migrate:a=null,delay:o=250,ease:s=null}=t,c=typeof s==`number`?{duration:s}:s,l=Object.keys(e),u=l.filter(e=>!r.includes(e)),d=n?lt(n):{};if(a&&(d=a(d)||d),i&&typeof location<`u`){let t=Array.isArray(i)?i:l,n=new URLSearchParams(location.search);for(let r of t){if(!n.has(r))continue;let t=ct(n.get(r),e[r]);t!==void 0&&(d[r]=t)}}let f=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),p=e=>Array.isArray(e)&&e.length>0&&e.every(e=>typeof e==`number`),m=(t,n)=>{if(!c)return He(n);let{duration:r=400,easing:i,only:a=null,skip:o=[],interpolate:s={}}=c;if(a&&!a.includes(t)||o.includes(t))return He(n);let l=s[t],u=e[t];return l?Xe(n,r,i,l):typeof u==`number`?Xe(n,r,i):et(u)?Xe(n,r,i,ot):p(u)?Xe(n,r,i,f):He(n)},h={};for(let t of l)h[t]=m(t,t in d&&st(d[t],e[t])?d[t]:e[t]);let g=(e=u)=>{let t={};for(let n of e)t[n]=h[n].target();return t},_=t=>{if(!t||typeof t!=`object`)return[];let n=[];return qe(()=>{for(let[r,i]of Object.entries(t))r in h&&st(i,e[r])&&(h[r].set(i),n.push(r))}),n},v=(t=l)=>{qe(()=>t.forEach(t=>h[t].set(e[t])))},y=t=>String(h[t].target())===String(e[t]),b=null,x=()=>{},S=()=>{};if(n){x=()=>{clearTimeout(b),b=null,ut(n,g(u.filter(e=>!y(e))))};let e=()=>{clearTimeout(b),b=setTimeout(x,o)},t=!1,r=Je(()=>u.map(n=>Ge(()=>{h[n].target(),t&&e()})));t=!0;let i=()=>{b!==null&&x()},a=typeof addEventListener==`function`;a&&addEventListener(`pagehide`,i),S=()=>{clearTimeout(b),b=null,r.forEach(e=>e()),a&&removeEventListener(`pagehide`,i)}}let C={$defaults:e,$keys:l,$persisted:u,$snapshot:g,$apply:_,$reset:v,$flush:x,$stop:S,$ease:e=>{for(let t of l)h[t].target!==h[t]&&(h[t].duration=e)},$clear:()=>{if(clearTimeout(b),b=null,n)try{localStorage.removeItem(n)}catch{}},$toQuery:()=>{let e=new URLSearchParams;for(let t of u){if(y(t))continue;let n=h[t].target();e.set(t,Array.isArray(n)?n.join(`,`):String(n))}return e.toString()}};for(let[e,t]of Object.entries(C))Object.defineProperty(h,e,{value:t,enumerable:!1});return h}async function ft(e,t){return new Promise((n,r)=>{let i=new D;i.setDataType(R);let a=new E(t);a.compileEquirectangularShader(),i.load(e,e=>{n(a.fromEquirectangular(e).texture)})})}new oe(16777215,3).position.set(3,6,3),new le(16777215,16777215,2).position.set(0,50,0);var pt={ambient:null,directional:[],hemisphere:[],point:[]};function mt(e,t=pt){return t.ambient=null,t.directional.length=0,t.hemisphere.length=0,t.point.length=0,e.traverse(e=>{e instanceof Ce?t.ambient=e:e instanceof oe?t.directional.push(e):e instanceof ie?t.point.push(e):e instanceof le&&t.hemisphere.push(e)}),t}var ht=class extends F{constructor(e){super({vertexShader:e.vertexShader??`
precision highp float;

uniform mat4 modelMatrix;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform mat3 normalMatrix;

in vec3 position;
in vec3 normal;
in vec2 uv;
in float thickness;

out vec3 vPosition;
out vec3 vViewPosition;
out vec3 vWorldPosition;
out vec3 vNormal;
out vec3 vObjectNormal;
out vec2 vUv;
out vec4 vClipCurrent;
out vec4 vClipPrevious;
out float vThickness;

uniform mat4 previousModelViewMatrix;

void main() {
    vUv = uv;
    vPosition = position;
    vObjectNormal = normalize(normal);
    vThickness = thickness;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPosition;
    vClipCurrent = gl_Position;
    vClipPrevious = projectionMatrix * previousModelViewMatrix * vec4(position, 1.0);
} `,fragmentShader:(e.fragmentShader??`
precision highp float;

#define PI 3.141592653589793
#define RECIPROCAL_PI 0.3183098861837907
#define EPSILON 1e-6
#define saturate( a ) clamp( a, 0.0, 1.0 )

struct DirectionalLight { vec3 direction; vec3 color; };
struct HemisphereLight { vec3 direction; vec3 skyColor; vec3 groundColor; };
struct PointLightSource { vec3 position; vec3 color; float distance; float decay; };

uniform mat4 viewMatrix;
uniform bool hasEnvMap;

uniform vec3 color; 


uniform bool hasRoughnessMap;
uniform float roughness;
uniform float roughnessScale;
uniform float specularAA;
uniform sampler2D roughnessMap;

uniform float metalness;

uniform bool hasNormalMap;
uniform sampler2D normalMap;
uniform vec2 normalScale;


#define MAX_DIR_LIGHTS 4
#define MAX_HEMI_LIGHTS 2
#define MAX_POINT_LIGHTS 4
uniform DirectionalLight directionalLights[MAX_DIR_LIGHTS];
uniform HemisphereLight hemisphereLights[MAX_HEMI_LIGHTS];
uniform PointLightSource pointLights[MAX_POINT_LIGHTS];
uniform int numDirectionalLights;
uniform int numHemisphereLights;
uniform int numPointLights;

uniform vec3 ambientLightColor;
uniform vec3 cameraPosition; 

uniform sampler2D envMap; 
uniform float envMapIntensity;
// PMREM constants - calculated from texture dimensions
uniform float cubeUV_maxMip;
uniform float cubeUV_texelWidth;
uniform float cubeUV_texelHeight;

uniform mat3 normalMatrix;

in vec3 vPosition;
in vec3 vViewPosition;
in vec3 vWorldPosition;
in vec3 vNormal;
in vec3 vObjectNormal;
in vec2 vUv;
in vec4 vClipCurrent;
in vec4 vClipPrevious;
in float vThickness;

uniform vec3 sssColor;
uniform float sssStrength;
uniform float sssPower;
uniform float sssDistortion;
uniform float sssDensity;

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 fragPosition;
layout(location = 2) out vec4 fragNormal;
layout(location = 3) out vec4 fragVelocity;
layout(location = 4) out vec4 fragPointLight;

float getDistanceAttenuation(float lightDistance, float cutoffDistance, float decayExponent) {
    float distanceFalloff = 1.0 / max(pow(lightDistance, decayExponent), 0.01);
    if (cutoffDistance > 0.0) {
        float t = clamp(1.0 - pow(lightDistance / cutoffDistance, 4.0), 0.0, 1.0);
        distanceFalloff *= t * t;
    }
    return distanceFalloff;
}

vec3 F_Schlick(float u, vec3 f0) { return f0 + (vec3(1.0) - f0) * pow(1.0 - u, 5.0); }


float D_GGX(float NdotH, float alpha) {
    float a2 = alpha * alpha;
    float f = (NdotH * NdotH) * (a2 - 1.0) + 1.0;
    return a2 / (PI * f * f);
}

float V_GGX_SmithCorrelated(float alpha, float dotNV, float dotNL) {
    float a2 = alpha * alpha;
    float gv = dotNL * sqrt(dotNV * dotNV * (1.0 - a2) + a2);
    float gl = dotNV * sqrt(dotNL * dotNL * (1.0 - a2) + a2);
    return 0.5 / max(gv + gl, EPSILON);
}

vec2 EnvBRDFApprox(float roughness, float NoV) {
    vec4 c0 = vec4(-1.0, -0.0275, -0.572, 0.022);
    vec4 c1 = vec4(1.0, 0.0425, 1.04, -0.04);
    vec4 r = roughness * c0 + c1;
    float a004 = min(r.x * r.x, exp2(-9.28 * NoV)) * r.x + r.y;
    vec2 AB = vec2(-1.04, 1.04) * a004 + r.zw;
    return AB;
}

// ============== Three.js PMREM Sampling (exact copy from cube_uv_reflection_fragment.glsl.js) ==============
#define cubeUV_minMipLevel 4.0
#define cubeUV_minTileSize 16.0

float getFace( vec3 direction ) {
    vec3 absDirection = abs( direction );
    float face = - 1.0;
    if ( absDirection.x > absDirection.z ) {
        if ( absDirection.x > absDirection.y )
            face = direction.x > 0.0 ? 0.0 : 3.0;
        else
            face = direction.y > 0.0 ? 1.0 : 4.0;
    } else {
        if ( absDirection.z > absDirection.y )
            face = direction.z > 0.0 ? 2.0 : 5.0;
        else
            face = direction.y > 0.0 ? 1.0 : 4.0;
    }
    return face;
}

vec2 getUV( vec3 direction, float face ) {
    vec2 uv;
    if ( face == 0.0 ) {
        uv = vec2( direction.z, direction.y ) / abs( direction.x );
    } else if ( face == 1.0 ) {
        uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
    } else if ( face == 2.0 ) {
        uv = vec2( - direction.x, direction.y ) / abs( direction.z );
    } else if ( face == 3.0 ) {
        uv = vec2( - direction.z, direction.y ) / abs( direction.x );
    } else if ( face == 4.0 ) {
        uv = vec2( - direction.x, direction.z ) / abs( direction.y );
    } else {
        uv = vec2( direction.x, direction.y ) / abs( direction.z );
    }
    return 0.5 * ( uv + 1.0 );
}

vec3 bilinearCubeUV( sampler2D envMapSampler, vec3 direction, float mipInt ) {
    float face = getFace( direction );
    float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
    mipInt = max( mipInt, cubeUV_minMipLevel );
    float faceSize = exp2( mipInt );
    
    highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
    
    if ( face > 2.0 ) {
        uv.y += faceSize;
        face -= 3.0;
    }
    
    uv.x += face * faceSize;
    uv.x += filterInt * 3.0 * cubeUV_minTileSize;
    uv.y += 4.0 * ( exp2( cubeUV_maxMip ) - faceSize );
    
    uv.x *= cubeUV_texelWidth;
    uv.y *= cubeUV_texelHeight;

    return texture( envMapSampler, uv ).rgb;
}

#define cubeUV_r0 1.0
#define cubeUV_m0 - 2.0
#define cubeUV_r1 0.8
#define cubeUV_m1 - 1.0
#define cubeUV_r4 0.4
#define cubeUV_m4 2.0
#define cubeUV_r5 0.305
#define cubeUV_m5 3.0
#define cubeUV_r6 0.21
#define cubeUV_m6 4.0

float roughnessToMip( float roughness ) {
    float mip = 0.0;
    if ( roughness >= cubeUV_r1 ) {
        mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
    } else if ( roughness >= cubeUV_r4 ) {
        mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
    } else if ( roughness >= cubeUV_r5 ) {
        mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
    } else if ( roughness >= cubeUV_r6 ) {
        mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
    } else {
        mip = - 2.0 * log2( 1.16 * roughness );
    }
    return mip;
}

vec4 textureCubeUV( sampler2D envMapSampler, vec3 sampleDir, float roughness ) {
    float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, cubeUV_maxMip );
    float mipF = fract( mip );
    float mipInt = floor( mip );
    
    vec3 color0 = bilinearCubeUV( envMapSampler, sampleDir, mipInt );
    if ( mipF == 0.0 ) {
        return vec4( color0, 1.0 );
    } else {
        vec3 color1 = bilinearCubeUV( envMapSampler, sampleDir, mipInt + 1.0 );
        return vec4( mix( color0, color1, mipF ), 1.0 );
    }
}
// ============== End PMREM Sampling ==============

void calculateLight(vec3 L, vec3 lightColor, vec3 geometryNormal, vec3 viewDir, vec3 f0, float alpha, float metalnessFactor, vec3 diffuseReflectance, inout vec3 reflectedLight, inout vec3 diffuseLight) {
    vec3 H = normalize(L + viewDir);
    float NdotL = clamp(dot(geometryNormal, L), 0.0, 1.0);
    float NdotV = clamp(abs(dot(geometryNormal, viewDir)), 0.0, 1.0);
    float NdotH = clamp(dot(geometryNormal, H), 0.0, 1.0);
    float VdotH = clamp(dot(viewDir, H), 0.0, 1.0);
    if (NdotL > 0.0) {
        vec3 F = F_Schlick(VdotH, f0);
        float D = D_GGX(NdotH, alpha);
        float V = V_GGX_SmithCorrelated(alpha, NdotV, NdotL);
        vec3 specular = F * (D * V);
        vec3 kD = (vec3(1.0) - F) * (1.0 - metalnessFactor);
        vec3 diffuse = diffuseReflectance * RECIPROCAL_PI;
        reflectedLight += specular * lightColor * NdotL;
        diffuseLight += diffuse * lightColor * NdotL;
    }
}

vec3 shade(in vec3 worldPosition, in vec3 worldNormal, in vec2 uv, in vec4 diffuseColor, in float roughness, in float metalness, out vec3 pointContribution) {
   
    float metalnessFactor = metalness;
    float roughnessFactor = max(roughness, 0.0525);
    float alpha = roughnessFactor * roughnessFactor;

    vec3 f0 = vec3(0.04);
    f0 = mix(f0, diffuseColor.rgb, metalnessFactor);
    vec3 diffuseReflectance = diffuseColor.rgb * (1.0 - metalnessFactor);

    vec3 geometryNormal = worldNormal; 
    vec3 viewDir = normalize(cameraPosition - worldPosition);

    vec3 reflectedLight = vec3(0.0);
    vec3 diffuseLight = vec3(0.0);

    vec3 subsurface = vec3(0.0);
    float transmit = exp(-max(vThickness, 0.0) * sssDensity);

    for(int i = 0; i < MAX_DIR_LIGHTS; i++) {
        if (i >= numDirectionalLights) break;
        vec3 L = normalize(directionalLights[i].direction);
        calculateLight(L, directionalLights[i].color, geometryNormal, viewDir, f0, alpha, metalnessFactor, diffuseReflectance, reflectedLight, diffuseLight);

        if (sssStrength > 0.0) {
            vec3 back = normalize(-L - geometryNormal * sssDistortion);
            float wrap = clamp(dot(geometryNormal, L) * 0.5 + 0.5, 0.0, 1.0);
            float through = pow(clamp(dot(viewDir, back), 0.0, 1.0), sssPower);
            subsurface += directionalLights[i].color * (through + wrap * 0.25) * transmit;
        }
    }

    pointContribution = vec3(0.0);
    for(int i = 0; i < MAX_POINT_LIGHTS; i++) {
        if (i >= numPointLights) break;
        vec3 toLight = pointLights[i].position - worldPosition;
        float lightDistance = length(toLight);
        vec3 L = toLight / max(lightDistance, EPSILON);
        vec3 lightColor = pointLights[i].color * getDistanceAttenuation(lightDistance, pointLights[i].distance, pointLights[i].decay);

        vec3 pReflected = vec3(0.0);
        vec3 pDiffuse = vec3(0.0);
        calculateLight(L, lightColor, geometryNormal, viewDir, f0, alpha, metalnessFactor, diffuseReflectance, pReflected, pDiffuse);
        reflectedLight += pReflected;
        diffuseLight += pDiffuse;
        pointContribution += pReflected + pDiffuse;

        if (sssStrength > 0.0) {
            vec3 back = normalize(-L - geometryNormal * sssDistortion);
            float wrap = clamp(dot(geometryNormal, L) * 0.5 + 0.5, 0.0, 1.0);
            float through = pow(clamp(dot(viewDir, back), 0.0, 1.0), sssPower);
            vec3 sss = lightColor * (through + wrap * 0.25) * transmit;
            subsurface += sss;
            pointContribution += sss * sssColor * sssStrength * diffuseColor.rgb;
        }
    }

    vec3 indirectSpecular = vec3(0.0);
    vec3 indirectDiffuse = vec3(0.0);

    // Hemisphere/ambient lights - simple Lambertian diffuse (no multi-scattering)
    vec3 ambientIrradiance = ambientLightColor;
    for(int i = 0; i < MAX_HEMI_LIGHTS; i++) {
        if (i >= numHemisphereLights) break;
        float weight = 0.5 * dot(geometryNormal, normalize(hemisphereLights[i].direction)) + 0.5;
        ambientIrradiance += mix(hemisphereLights[i].groundColor, hemisphereLights[i].skyColor, weight);
    }
    // Simple Lambert BRDF for ambient/hemisphere
    indirectDiffuse = ambientIrradiance * diffuseReflectance * RECIPROCAL_PI;
    
    if (hasEnvMap) {
        float NdotV = clamp(abs(dot(geometryNormal, viewDir)), 0.0, 1.0);
        
        // Reflection vector - bend toward normal for rough surfaces (Three.js getIBLRadiance)
        vec3 worldReflectVec = reflect(-viewDir, geometryNormal);
        worldReflectVec = normalize(mix(worldReflectVec, geometryNormal, roughnessFactor * roughnessFactor));
        
        // Sample prefiltered radiance
        vec3 radiance = textureCubeUV(envMap, worldReflectVec, roughnessFactor).rgb;
        radiance *= envMapIntensity;

        // Environment diffuse irradiance
        // Three.js getIBLIrradiance returns: PI * envMapColor * envMapIntensity
        // Then RE_IndirectSpecular divides by PI, so net effect is: envMapColor * envMapIntensity
        vec3 iblIrradiance = textureCubeUV(envMap, geometryNormal, 1.0).rgb;
        iblIrradiance *= envMapIntensity;
        // Note: NOT dividing by PI here since PMREM irradiance is already properly scaled
        
        // DFG approximation (split-sum approximation)
        vec2 fab = EnvBRDFApprox(roughnessFactor, NdotV);
        
        // Single scattering term
        float specularF90 = 1.0;
        vec3 FssEss = f0 * fab.x + specularF90 * fab.y;
        
        // Multi-scattering compensation (Fdez-Aguera's approach)
        float Ess = fab.x + fab.y;
        float Ems = 1.0 - Ess;
        vec3 Favg = f0 + (1.0 - f0) * 0.047619; // 1/21
        vec3 Fms = FssEss * Favg / (1.0 - Ems * Favg);
        
        // Total scattering
        vec3 singleScattering = FssEss;
        vec3 multiScattering = Fms * Ems;
        vec3 totalScattering = singleScattering + multiScattering;
        
        // IBL diffuse - reduced by total scattering for energy conservation
        vec3 iblDiffuse = diffuseReflectance * (1.0 - max(max(totalScattering.r, totalScattering.g), totalScattering.b));
        
        // IBL contribution with multi-scattering
        // Use iblIrradiance directly (Three.js: PI * sample / PI = sample)
        indirectSpecular = radiance * singleScattering + multiScattering * iblIrradiance;
        indirectDiffuse += iblDiffuse * iblIrradiance;
    }

    vec3 outgoingLight = reflectedLight + diffuseLight + indirectDiffuse + indirectSpecular;
    outgoingLight += subsurface * sssColor * sssStrength * diffuseColor.rgb;
    return outgoingLight;
}

`)+e.main,uniforms:{color:{value:e.uniforms.color},roughness:{value:e.uniforms.roughness},metalness:{value:e.uniforms.metalness},previousModelViewMatrix:{value:new me},sssColor:{value:new z(16751211)},sssStrength:{value:0},sssPower:{value:3},sssDistortion:{value:.35},sssDensity:{value:14},hasRoughnessMap:{value:e.uniforms.hasRoughnessMap},roughnessMap:{value:e.uniforms.roughnessMap},roughnessScale:{value:e.uniforms.roughnessScale??1},specularAA:{value:e.uniforms.specularAA??1},hasNormalMap:{value:e.uniforms.hasNormalMap},normalMap:{value:e.uniforms.normalMap},normalScale:{value:e.uniforms.normalScale??new U(1,1)},ambientLightColor:{value:new z(0)},hemisphereLights:{value:[{direction:new W(0,1,0),skyColor:new z(0),groundColor:new z(0)},{direction:new W(0,1,0),skyColor:new z(0),groundColor:new z(0)}]},hasEnvMap:{value:!1},envMap:{value:null},envMapIntensity:{value:1},cubeUV_maxMip:{value:8},cubeUV_texelWidth:{value:1/768},cubeUV_texelHeight:{value:1/1024},directionalLights:{value:[{direction:new W(0,1,0),color:new z(0)},{direction:new W(0,1,0),color:new z(0)},{direction:new W(0,1,0),color:new z(0)},{direction:new W(0,1,0),color:new z(0)}]},pointLights:{value:Array.from({length:4},()=>({position:new W,color:new z(0),distance:0,decay:2}))},numDirectionalLights:{value:0},numHemisphereLights:{value:0},numPointLights:{value:0},...e.customUniforms},glslVersion:I})}set envMap(e){let t=e.height/4,n=Math.log2(t),r=1/(3*2**n),i=1/(4*2**n);this.uniforms.envMap.value=e,this.uniforms.cubeUV_maxMip.value=n,this.uniforms.cubeUV_texelWidth.value=r,this.uniforms.cubeUV_texelHeight.value=i,this.uniforms.hasEnvMap.value=!0,this.needsUpdate=!0}syncLights(e){this.ambientLight=e.ambient,this.directionalLights=e.directional.slice(0,4),this.pointLights=e.point.slice(0,4);let t=this.uniforms.hemisphereLights.value,n=Math.min(e.hemisphere.length,t.length);for(let r=0;r<t.length;r++){let i=t[r],a=r<n?e.hemisphere[r]:null;a?(i.direction.copy(a.position).normalize(),i.skyColor.copy(a.color).multiplyScalar(a.intensity),i.groundColor.copy(a.groundColor).multiplyScalar(a.intensity)):(i.direction.set(0,1,0),i.skyColor.setScalar(0),i.groundColor.setScalar(0))}this.uniforms.numHemisphereLights.value=n,this.syncLightValues(),this.syncPointLights()}syncLightValues(){this.ambientLight&&this.uniforms.ambientLightColor.value.copy(this.ambientLight.color).multiplyScalar(this.ambientLight.intensity);let e=this.uniforms.directionalLights.value,t=this.directionalLights;if(t){for(let n=0;n<t.length;n++)e[n].direction.copy(t[n].position).normalize(),e[n].color.copy(t[n].color).multiplyScalar(t[n].intensity);this.uniforms.numDirectionalLights.value=t.length}}syncPointLights(){let e=this.uniforms.pointLights.value,t=this.pointLights;if(t){for(let n=0;n<t.length;n++){let r=t[n],i=e[n];r.getWorldPosition(i.position),i.color.copy(r.color).multiplyScalar(r.intensity),i.distance=r.distance,i.decay=r.decay}this.uniforms.numPointLights.value=t.length}}},gt={Linear:function(e){return e},InQuad:function(e){return e*e},OutQuad:function(e){return e*(2-e)},InOutQuad:function(e){return(e*=2)<1?.5*e*e:-.5*(--e*(e-2)-1)},InCubic:function(e){return e*e*e},OutCubic:function(e){return--e*e*e+1},InOutCubic:function(e){return(e*=2)<1?.5*e*e*e:.5*((e-=2)*e*e+2)},InQuart:function(e){return e*e*e*e},OutQuart:function(e){return 1- --e*e*e*e},InOutQuart:function(e){return(e*=2)<1?.5*e*e*e*e:.5*((e-=2)*e*e*e-2)},InQuint:function(e){return e*e*e*e*e},OutQuint:function(e){return--e*e*e*e*e+1},InOutQuint:function(e){return(e*=2)<1?.5*e*e*e*e*e:.5*((e-=2)*e*e*e*e+2)},InSine:function(e){return 1-Math.cos(e*Math.PI/2)},OutSine:function(e){return Math.sin(e*Math.PI/2)},InOutSine:function(e){return .5*(1-Math.cos(Math.PI*e))},InBounce:function(e){return 1-_t(1-e)},OutBounce:function(e){return e<.36363636363636365?7.5625*e*e:e<.7272727272727273?(e-=.5454545454545454,7.5625*e*e+.75):e<.9090909090909091?(e-=.8181818181818182,7.5625*e*e+.9375):(e-=.9545454545454546,7.5625*e*e+.984375)},InOutBounce:function(e){return e<.5?gt.InBounce(e*2)*.5:gt.OutBounce(e*2-1)*.5+.5},InElastic:function(e,t=1,n=0){var r=1.70158;return e==0?0:e==1?1:(n||=.3,t<1?(t=1,r=n/4):r=n/(2*Math.PI)*Math.asin(1/t),-(t*2**(10*--e)*Math.sin((e-r)*(Math.PI*2)/n)))},OutElastic:function(e,t=1,n=0){var r=1.70158;return e==0?0:e==1?1:(n||=.3,t<1?(t=1,r=n/4):r=n/(2*Math.PI)*Math.asin(1/t),t*2**(-10*e)*Math.sin((e-r)*(Math.PI*2)/n)+1)},InOutElastic:function(e,t,n){var r;return e=e/2-1,e===0||e===1?e:(n||=.44999999999999996,t?r=n/(Math.PI*2)*Math.asin(1/t):(t=1,r=n/4),t*2**(10*e)*Math.sin((e-r)*(Math.PI*2)/n)/-2)},InExpo:function(e){return 2**(10*(e-1))},OutExpo:function(e){return-(2**(-10*e))+1},InOutExpo:function(e){return e==0?0:e==1?1:(e/=.5)<1?.5*2**(10*(e-1)):.5*(-(2**(-10*--e))+2)},InCirc:function(e){return-1*(Math.sqrt(1-e*e)-1)},OutCirc:function(e){return--e,Math.sqrt(1-e*e)},InOutCirc:function(e){return(e/=.5)<1?-.5*(Math.sqrt(1-e*e)-1):.5*(Math.sqrt(1-(e-=2)*e)+1)},InBack:function(e,t){return!t&&t!==0&&(t=1.70158),1*e*e*((t+1)*e-t)},OutBack:function(e,t){return!t&&t!==0&&(t=1.70158),--e,e*e*((t+1)*e+t)+1},InOutBack:function(e,t=1.70158){return(e/=.5)<1?.5*(e*e*(((t*=1.525)+1)*e-t)):.5*((e-=2)*e*(((t*=1.525)+1)*e+t)+2)}},_t=gt.OutBounce;function vt(e,t,n,r){let i=e+r,a=Math.abs(t)-(n-r),o=Math.max(i,0),s=Math.max(a,0);return Math.min(Math.max(i,a),0)+Math.sqrt(o*o+s*s)-r}function yt(e,t,n){let r=Math.abs(e);if(n<=1e-9)return r>=t-1e-6?1:-1;let i=r-(t-n),a=Math.max(n*1e-4,1e-7);return i<=a?-1:i>=n-a?1:i/n}function bt(e,t,n,r,i){let a=yt(e,t,n),o=e>=0?1:-1;if(a===-1)return[r,i,0];if(a===1)return[0,0,o];let s=a,c=Math.sqrt(Math.max(1-s*s,0));return[c*r,c*i,s*o]}function xt(e,t,n,r,i){let a=yt(e,t,n),o=e>=0?1:-1;if(a===-1)return[r,i,0];if(a===1)return[0,0,o];let s=Math.SQRT1_2;return[s*r,s*i,s*o]}function St(e,t,n,r){let i=e,a=Math.abs(t)-n;return Math.max(Math.max(i,a),(i+a+r)*Math.SQRT1_2)}async function Ct(e){let t=await fetch(e);if(!t.ok)throw Error(`could not load font ${e}: ${t.status}`);return O(await t.arrayBuffer())}function wt(e,t){let n=[],r=null,i=0,a=0,o=(e,t)=>{r&&r.length>=6&&n.push(r),r=[e,t],i=e,a=t},s=(e,t)=>{r&&(r.push(e,t),i=e,a=t)};for(let c of e)if(c.type===`M`)o(c.x,-c.y);else if(c.type===`L`)s(c.x,-c.y);else if(c.type===`Q`){let e=i,n=a,r=c.x1,o=-c.y1,l=c.x,u=-c.y;for(let i=1;i<=t;i++){let a=i/t,c=1-a;s(c*c*e+2*c*a*r+a*a*l,c*c*n+2*c*a*o+a*a*u)}}else if(c.type===`C`){let e=i,n=a,r=c.x1,o=-c.y1,l=c.x2,u=-c.y2,d=c.x,f=-c.y;for(let i=1;i<=t;i++){let a=i/t,c=1-a;s(c*c*c*e+3*c*c*a*r+3*c*a*a*l+a*a*a*d,c*c*c*n+3*c*c*a*o+3*c*a*a*u+a*a*a*f)}}else c.type===`Z`&&(r&&r.length>=6&&n.push(r),r=null);return r&&r.length>=6&&n.push(r),n}var Tt={capHeight:1.4,curveSteps:10},Et=class{constructor(e,t,n={}){let r={...Tt,...n},i=wt(e.charToGlyph(t).getPath(0,0,e.unitsPerEm).commands,Math.max(1,Math.round(r.curveSteps))),a=e.tables.os2&&e.tables.os2.sCapHeight||e.ascender,o=r.capHeight/a,s=1/0,c=-1/0;for(let e of i)for(let t=0;t<e.length;t+=2)e[t]<s&&(s=e[t]),e[t]>c&&(c=e[t]);let l=-.5*(s+c),u=-.5*a;this.char=t,this.contours=[];for(let e of i){let t=[];for(let n=0;n<e.length;n+=2){let r=(e[n]+l)*o,i=(e[n+1]+u)*o,a=t[t.length-1];if(a){let e=r-a.x,t=i-a.y;if(e*e+t*t<1e-14)continue}t.push({x:r,y:i})}for(;t.length>1;){let e=t[0],n=t[t.length-1],r=e.x-n.x,i=e.y-n.y;if(r*r+i*i>=1e-14)break;t.pop()}t.length>=3&&this.contours.push(t)}this.offsetX=l,this.unitScale=o,this.unitCap=a;let d=0;for(let e of this.contours)for(let t of e){let e=Math.max(Math.abs(t.x),Math.abs(t.y));e>d&&(d=e)}this.halfExtent=d;let f=[];for(let e of i){let t=e.length/2;for(let n=0;n<t;n++){let r=(n+1)%t,i=(e[n*2]+l)*o,a=(e[n*2+1]+u)*o,s=(e[r*2]+l)*o,c=(e[r*2+1]+u)*o,d=s-i,p=c-a;d*d+p*p<1e-14||f.push(i,a,s,c)}}this.raw=new Float32Array(f),this.rawCount=this.raw.length;let p=.002,m=[],h=[],g=[];for(let e=0;e<this.rawCount;e+=4){let t=this.raw[e],n=this.raw[e+1],r=this.raw[e+2]-t,i=this.raw[e+3]-n,a=Math.sqrt(r*r+i*i),o=Math.max(1,Math.ceil(a/.012)),s=-i/a,c=r/a;for(let e=0;e<o;e++){let a=e/o,l=(e+1)/o,u=t+r*a,d=n+i*a,f=t+r*l,_=n+i*l,v=.5*(u+f),y=.5*(d+_),b=this.windingInside(v+p*s,y+p*c);if(b===this.windingInside(v-p*s,y-p*c))continue;let x=b?-1:1;m.push(u,d,f,_),h.push(x*s,x*c),g.push(+(e===0),+(e===o-1))}}this.segments=new Float32Array(m),this.normals=new Float32Array(h),this.corners=new Uint8Array(g),this.count=this.segments.length,this.segCount=this.count/4;let _=1/0,v=-1/0,y=1/0,b=-1/0;for(let e=0;e<this.rawCount;e+=2)this.raw[e]<_&&(_=this.raw[e]),this.raw[e]>v&&(v=this.raw[e]),this.raw[e+1]<y&&(y=this.raw[e+1]),this.raw[e+1]>b&&(b=this.raw[e+1]);this.bounds={minX:_,maxX:v,minY:y,maxY:b};let x=[];for(let e=0;e<72;e++){let t=y+(b-y)*e/71;for(let e=0;e<72;e++){let n=_+(v-_)*e/71,r=-this.distance(n,t);r>0&&x.push(r)}}x.sort((e,t)=>e-t),this.thickness=x.length?Math.max(x[Math.floor(.25*(x.length-1))],.001):.001}windingInside(e,t){let n=this.raw,r=this.rawCount,i=0;for(let a=0;a<r;a+=4){let r=n[a],o=n[a+1],s=n[a+2]-r,c=n[a+3]-o,l=s*(t-o)-(e-r)*c;o<=t?n[a+3]>t&&l>0&&i++:n[a+3]<=t&&l<0&&i--}return i!==0}distance(e,t){let n=this.segments,r=this.count,i=1/0;for(let a=0;a<r;a+=4){let r=n[a],o=n[a+1],s=n[a+2]-r,c=n[a+3]-o,l=e-r,u=t-o,d=s*s+c*c,f=d>0?(l*s+u*c)/d:0;f<0?f=0:f>1&&(f=1);let p=l-s*f,m=u-c*f,h=p*p+m*m;h<i&&(i=h)}return(this.windingInside(e,t)?-1:1)*Math.sqrt(i)}distanceGradient(e,t,n){let r=this.segments,i=this.count,a=1/0,o=0,s=0,c=0,l=0;for(let n=0;n<i;n+=4){let i=r[n],u=r[n+1],d=r[n+2]-i,f=r[n+3]-u,p=e-i,m=t-u,h=d*d+f*f,g=h>0?(p*d+m*f)/h:0;g<0?g=0:g>1&&(g=1);let _=p-d*g,v=m-f*g,y=_*_+v*v;y<a&&(a=y,o=_,s=v,c=n>>2,l=g)}let u=this.windingInside(e,t)?-1:1,d=Math.sqrt(a);if(u<0&&d>1e-9){let a=l<=0&&this.corners[c*2]===1,f=l>=1&&this.corners[c*2+1]===1;if(a||f){let a=this.normals[c*2],l=this.normals[c*2+1],p=(e-r[c*4])*a+(t-r[c*4+1])*l,m=a,h=l,g=f?r[c*4+2]:r[c*4],_=f?r[c*4+3]:r[c*4+1];for(let n=0;n<i;n+=4){let i=n>>2;if(i===c)continue;let a=Math.abs(r[n]-g)<1e-6&&Math.abs(r[n+1]-_)<1e-6,o=Math.abs(r[n+2]-g)<1e-6&&Math.abs(r[n+3]-_)<1e-6;if(!a&&!o)continue;let s=this.normals[i*2],l=this.normals[i*2+1],u=(e-r[n])*s+(t-r[n+1])*l;u<p&&(p=u,m=s,h=l)}if(p<0&&m*o+h*s<0)return n[0]=u*d,n[1]=m,n[2]=h,n}}let f=d>1e-9?u/d:0;return n[0]=u*d,n[1]=o*f,n[2]=s*f,n}roundLimit(e){return Math.min(e,this.thickness)}extruded(e,t,n=`round`){let r=Math.max(0,Math.min(t,1))*this.roundLimit(e);if(n===`bevel`){let t=(t,n)=>St(t,n,e,r);return t.grad=(t,n,i)=>xt(t,e,r,n,i),t.halfDepth=e,t.halfExtent=this.halfExtent,t}let i=(t,n)=>vt(t,n,e,r);return i.grad=(t,n,i)=>bt(t,e,r,n,i),i.halfDepth=e,i.halfExtent=this.halfExtent,i}};function Dt(e,t,n={}){return new de(e,t,{wrapS:n.wrapS??1001,wrapT:n.wrapT??1001,minFilter:n.minFilter??1006,magFilter:n.magFilter??1006,format:n.format??1023,type:n.type??1009,stencilBuffer:n.stencilBuffer??!1,depthBuffer:n.depthBuffer??!0,colorSpace:n.colorSpace??``,count:n.count??1})}var Ot=class{constructor(e,t={}){this.shader=e,this.orthoScene=new fe,this.fbo=Dt(1,1,t),this.orthoCamera=new M(1/-2,1/2,1/2,1/-2,1e-5,1e3),this.orthoQuad=new ue(new ge(1,1),this.shader),this.orthoScene.add(this.orthoQuad)}get texture(){return this.fbo.texture}render(e,t=!1){e.setRenderTarget(t?null:this.fbo),e.render(this.orthoScene,this.orthoCamera),e.setRenderTarget(null)}setSize(e,t){this.fbo.setSize(e,t),this.orthoQuad.scale.set(e,t,1),this.orthoCamera.left=-e/2,this.orthoCamera.right=e/2,this.orthoCamera.top=t/2,this.orthoCamera.bottom=-t/2,this.orthoCamera.updateProjectionMatrix()}dispose(){this.fbo.dispose(),this.orthoQuad.geometry.dispose()}},kt=class{constructor(e,t={}){this.shader=e,this.orthoScene=new fe,this.fbo=Dt(1,1,t),this.fbos=[this.fbo,this.fbo.clone()],this.currentFBO=0,this.orthoCamera=new M(1/-2,1/2,1/2,1/-2,1e-5,1e3),this.orthoQuad=new ue(new ge(1,1),this.shader),this.orthoQuad.scale.set(1,1,1),this.orthoScene.add(this.orthoQuad)}render(e,t){t||e.setRenderTarget(this.fbos[1-this.currentFBO]),e.render(this.orthoScene,this.orthoCamera),e.setRenderTarget(null),this.currentFBO=1-this.currentFBO}get current(){return this.fbos[this.currentFBO]}get prev(){return this.fbos[1-this.currentFBO]}get texture(){return this.current.texture}setSize(e,t){this.orthoQuad.scale.set(e,t,1),this.fbos[0].setSize(e,t),this.fbos[1].setSize(e,t),this.orthoQuad.scale.set(e,t,1),this.orthoCamera.left=-e/2,this.orthoCamera.right=e/2,this.orthoCamera.top=t/2,this.orthoCamera.bottom=-t/2,this.orthoCamera.updateProjectionMatrix()}},At=`
precision highp float;

in vec3 position;
in vec2 uv;

uniform vec2 resolution;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

out vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. );
}
`,jt=`precision highp float;

uniform sampler2D inputTexture;
uniform vec2 direction;
uniform vec2 texelSize;
uniform int taps;
uniform float prefilter;
uniform float threshold;

in vec2 vUv;

out vec4 color;

float gaussianPdf(float x, float sigma) {
  return 0.39894 * exp(-0.5 * x * x / (sigma * sigma)) / sigma;
}

vec3 fetch(vec2 uv) {
  vec3 c = texture(inputTexture, uv).rgb;
  if (prefilter > 0.5 && threshold > 0.0) {
    float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c *= smoothstep(threshold, threshold + threshold * 0.5 + 0.05, luma);
  }
  return c;
}

void main() {
  float sigma = float(taps) / 3.0;
  float weight = gaussianPdf(0.0, sigma);
  vec3 sum = fetch(vUv) * weight;
  float total = weight;

  for (int i = 1; i < 12; i++) {
    if (i >= taps) break;
    float x = float(i);
    float w = gaussianPdf(x, sigma);
    vec2 offset = direction * texelSize * x;
    sum += (fetch(vUv + offset) + fetch(vUv - offset)) * w;
    total += 2.0 * w;
  }

  color = vec4(sum / total, 1.0);
}`,Mt=[3,5,7,9,11],Nt=new F({uniforms:{inputTexture:{value:null},direction:{value:new U(1,0)},texelSize:{value:new U(1,1)},taps:{value:3},prefilter:{value:0},threshold:{value:0}},vertexShader:At,fragmentShader:jt,glslVersion:I}),Pt=class{constructor(e=5,t={}){this.threshold=0,this.levels=e,this.blurPasses=[],this.sizes=[],this.width=1,this.height=1;for(let e=0;e<this.levels;e++)this.blurPasses.push(new kt(Nt,{format:k,...t})),this.sizes.push(new U(1,1))}setSize(e,t){this.width=e,this.height=t;let n=e,r=t;for(let e=0;e<this.levels;e++)n=Math.max(1,Math.round(n/2)),r=Math.max(1,Math.round(r/2)),this.sizes[e].set(n,r),this.blurPasses[e].setSize(n,r)}set source(e){Nt.uniforms.inputTexture.value=e}render(e){let t=Nt.uniforms;t.threshold.value=this.threshold;for(let n=0;n<this.levels;n++){let r=this.blurPasses[n],i=this.sizes[n];t.texelSize.value.set(1/i.x,1/i.y),t.taps.value=Mt[Math.min(n,Mt.length-1)],t.prefilter.value=+(n===0),t.direction.value.set(1,0),r.render(e),t.prefilter.value=0,t.inputTexture.value=r.current.texture,t.direction.value.set(0,1),r.render(e),t.inputTexture.value=r.current.texture}}},Ft=`precision highp float;

in vec3 position;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

out float vDepth;

void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`,It=`precision highp float;

in float vDepth;

out vec4 fragColor;

void main() {
  fragColor = vec4(vDepth, 0.0, 0.0, 1.0);
}`,Lt=[[`beauty`,`Beauty`],[`albedo`,`Albedo`],[`normals`,`Normals`],[`position`,`Position`],[`depth`,`Depth`],[`ao`,`Occlusion`],[`shadow`,`Shadow`],[`velocity`,`Velocity`],[`cursorlight`,`Cursor Light`],[`cursorshadow`,`Cursor Shadow`]];new Map(Lt.map(([e],t)=>[e,t]));var Rt=e=>`VIEW_${e.toUpperCase()}`,zt=Lt.map(([e],t)=>`#define ${Rt(e)} ${t}`).join(`
`),Bt=`precision highp float;

${zt}

uniform sampler2D colorMap;
uniform sampler2D positionMap;
uniform sampler2D normalMap;
uniform vec3 backgroundSky;
uniform vec3 backgroundGround;
uniform mat4 cameraProjectionInverse;
uniform vec3 aoColor;
uniform float bias;
uniform float radius;
uniform float strength;
uniform vec2 attenuation;
uniform sampler2D shadowMap;
uniform mat4 shadowViewMatrix;
uniform mat4 shadowProjectionMatrix;
uniform mat4 viewMatrixInverse;
uniform vec3 shadowColor;
uniform float shadowRadius;
uniform float shadowBias;
uniform float shadowStrength;
uniform sampler2D velocityMap;
uniform sampler2D pointLightMap;
uniform int debugView;
uniform vec2 depthRange;
uniform float fogDensity;
uniform mat4 cameraProjection;
uniform vec3 pointLightPosition;
uniform float pointShadowStrength;
uniform float pointShadowBias;
uniform float pointShadowThickness;
uniform float pointShadowSoftness;
uniform sampler2D blueNoise;
uniform int blueNoiseSize;
uniform int pointShadowSteps;
uniform int pointShadowRays;

in vec2 vUv;

out vec4 fragColor;

#define M_PI 3.1415926535897932384626433832795

float sampleBuffer(vec3 position, vec3 normal, vec2 uv) {
  vec4 probe = texture(positionMap, uv);
  if (probe.w <= 0.0) return 0.0;

  vec3 dir = probe.xyz - position;
  float intensity = max(dot(normalize(dir), normal) - bias, 0.0);
  float dist = length(dir);
  float factor = 1.0 / (attenuation.x + attenuation.y * dist);

  return intensity * factor;
}

float random(vec2 n, float offset) {
  return 0.5 - fract(sin(dot(n.xy + vec2(offset, 0.0), vec2(12.9898, 78.233))) * 43758.5453);
}

const vec2 POISSON[12] = vec2[12](
  vec2(-0.326, -0.406), vec2(-0.840, -0.074), vec2(-0.696, 0.457),
  vec2(-0.203, 0.621), vec2(0.962, -0.195), vec2(0.473, -0.480),
  vec2(0.519, 0.767), vec2(0.185, -0.893), vec2(0.507, 0.064),
  vec2(0.896, 0.412), vec2(-0.322, -0.933), vec2(-0.792, -0.598)
);

vec3 backgroundAt(vec2 uv) {
  vec4 ray = cameraProjectionInverse * vec4(uv * 2.0 - 1.0, -1.0, 1.0);
  vec3 dir = normalize(mat3(viewMatrixInverse) * (ray.xyz / ray.w));
  return mix(
    backgroundGround,
    backgroundSky,
    dir.y * 0.5 + 0.5
  );
}

float fogAt(vec3 viewPosition) {
  if (fogDensity <= 0.0) return 0.0;
  float depth = -viewPosition.z;
  float f = fogDensity * depth;
  return 1.0 - exp(-f * f);
}

vec3 shadowTint(float lit, float strength) {
  return mix(shadowColor, vec3(1.0), mix(1.0, clamp(lit, 0.0, 1.0), strength));
}

vec2 blueNoiseAt(vec2 p) {
  return texelFetch(blueNoise, ivec2(p) % blueNoiseSize, 0).rg;
}

float pointShadowRay(vec3 origin, vec3 target, float jitter) {
  vec3 toTarget = target - origin;
  float dist = length(toTarget);
  if (dist < 1e-4) return 0.0;
  vec3 L = toTarget / dist;

  for (int i = 1; i <= 32; i++) {
    if (i > pointShadowSteps) break;

    float t = ((float(i) - 1.0 + jitter) / float(pointShadowSteps)) * dist;
    vec3 p = origin + L * t;

    vec4 clip = cameraProjection * vec4(p, 1.0);
    if (clip.w <= 0.0) break;
    vec2 sampleUv = clip.xy / clip.w * 0.5 + 0.5;
    if (sampleUv.x < 0.0 || sampleUv.x > 1.0 || sampleUv.y < 0.0 || sampleUv.y > 1.0) break;

    vec4 scene = texture(positionMap, sampleUv);
    if (scene.w <= 0.0) continue;

    float delta = scene.z - p.z;
    if (delta > pointShadowBias && delta < pointShadowThickness) {
      return 1.0;
    }
  }

  return 0.0;
}

float pointOcclusion(vec3 viewPosition, vec3 viewNormal) {
  if (pointShadowStrength <= 0.0 || pointShadowSteps <= 0) return 0.0;

  vec3 toLight = pointLightPosition - viewPosition;
  float dist = length(toLight);
  if (dist < 1e-4) return 0.0;

  vec3 L = toLight / dist;
  if (dot(viewNormal, L) <= 0.0) return 0.0;

  vec2 noise = blueNoiseAt(gl_FragCoord.xy);
  float jitter = noise.y;
  vec3 origin = viewPosition + viewNormal * pointShadowBias;

  vec3 helper = abs(L.z) < 0.99 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
  vec3 tx = normalize(cross(helper, L));
  vec3 ty = cross(L, tx);

  float angle = noise.x * 6.2831853;

  int rays = pointShadowSoftness < 1e-4 ? 1 : clamp(pointShadowRays, 1, 8);
  float spread = rays > 1 ? pointShadowSoftness : 0.0;
  float occluded = 0.0;

  for (int r = 0; r < 8; r++) {
    if (r >= rays) break;

    float t = (float(r) + 0.5) / float(rays);
    float a = angle + float(r) * 2.39996323;
    vec2 d = vec2(cos(a), sin(a)) * sqrt(t) * spread;
    vec3 target = pointLightPosition + tx * d.x + ty * d.y;

    occluded += pointShadowRay(origin, target, jitter);
  }

  return clamp(occluded / float(rays), 0.0, 1.0);
}

float shadowFactor(vec3 viewPosition, vec3 viewNormal, vec2 uv) {
  vec3 worldPos = (viewMatrixInverse * vec4(viewPosition, 1.0)).xyz;
  vec3 worldNormal = normalize(mat3(viewMatrixInverse) * viewNormal);

  vec4 lightView = shadowViewMatrix * vec4(worldPos + worldNormal * shadowBias, 1.0);
  float depth = -lightView.z;

  vec4 clip = shadowProjectionMatrix * lightView;
  vec3 ndc = clip.xyz / clip.w;
  vec2 shadowUv = ndc.xy * 0.5 + 0.5;

  if (shadowUv.x < 0.0 || shadowUv.x > 1.0 || shadowUv.y < 0.0 || shadowUv.y > 1.0) {
    return 1.0;
  }

  vec2 texel = 1.0 / vec2(textureSize(shadowMap, 0));
  float angle = random(uv, 7.0) * 6.2831853;
  float ca = cos(angle);
  float sa = sin(angle);

  float lit = 0.0;
  for (int i = 0; i < 12; i++) {
    vec2 o = POISSON[i];
    vec2 r = vec2(o.x * ca - o.y * sa, o.x * sa + o.y * ca);
    float stored = texture(shadowMap, shadowUv + r * texel * shadowRadius).r;
    lit += (stored <= 0.0 || stored >= depth) ? 1.0 : 0.0;
  }

  return lit / 12.0;
}

void main() {
  vec4 color = texture(colorMap, vUv);
  vec4 posDepth = texture(positionMap, vUv);

  if (debugView == VIEW_ALBEDO) {
    fragColor = vec4(color.rgb, 1.0);
    return;
  }
  if (debugView == VIEW_NORMALS) {
    fragColor = vec4(normalize(texture(normalMap, vUv).xyz) * 0.5 + 0.5, 1.0);
    return;
  }
  if (debugView == VIEW_POSITION) {
    fragColor = vec4(fract(abs(posDepth.xyz)), 1.0);
    return;
  }
  if (debugView == VIEW_DEPTH) {
    if (posDepth.w == 0.0) {
      fragColor = vec4(0.0, 0.0, 0.0, 1.0);
      return;
    }
    float span = max(depthRange.y - depthRange.x, 1e-4);
    float d = clamp((length(posDepth.xyz) - depthRange.x) / span, 0.0, 1.0);
    fragColor = vec4(vec3(1.0 - d), 1.0);
    return;
  }
  if (debugView == VIEW_VELOCITY) {
    fragColor = vec4(abs(texture(velocityMap, vUv).xy) * 20.0, 0.0, 1.0);
    return;
  }
  if (debugView == VIEW_CURSORLIGHT) {
    fragColor = vec4(texture(pointLightMap, vUv).rgb, 1.0);
    return;
  }
  if (debugView == VIEW_CURSORSHADOW) {
    if (posDepth.w == 0.0) {
      fragColor = vec4(0.0, 0.0, 0.0, 1.0);
      return;
    }
    vec3 n9 = normalize(texture(normalMap, vUv).xyz);
    float occ9 = pointOcclusion(posDepth.xyz, n9);
    fragColor = vec4(shadowTint(1.0 - occ9, pointShadowStrength), 1.0);
    return;
  }

  if (posDepth.w == 0.0) {
    fragColor = vec4(backgroundAt(vUv), 1.0);
    return;
  }

  if (posDepth.w < 0.0) {
    fragColor = vec4(color.rgb, 1.0);
    return;
  }

  vec2 inc = 1.0 / vec2(textureSize(colorMap, 0));
  vec3 position = posDepth.xyz;
  vec3 normal = normalize(texture(normalMap, vUv).xyz);
  float aoAngle = blueNoiseAt(gl_FragCoord.xy + vec2(23.0, 29.0)).x * 6.2831853;
  vec2 randVec = vec2(cos(aoAngle), sin(aoAngle));

  float kRadius = radius * (1.0 - abs(posDepth.w));

  vec2 k[4];
  k[0] = vec2(0.0, 1.0);
  k[1] = vec2(1.0, 0.0);
  k[2] = vec2(0.0, -1.0);
  k[3] = vec2(-1.0, 0.0);

  const float v = M_PI / 4.0;
  float occlusion = 0.0;

  for (int i = 0; i < 4; ++i) {
    vec2 k1 = reflect(k[i], randVec);
    vec2 k2 = vec2(k1.x * v - k1.y * v, k1.x * v + k1.y * v);
    k1 *= inc;
    k2 *= inc;

    occlusion += sampleBuffer(position, normal, vUv + k1 * kRadius);
    occlusion += sampleBuffer(position, normal, vUv + k2 * kRadius * 0.75);
    occlusion += sampleBuffer(position, normal, vUv + k1 * kRadius * 0.5);
    occlusion += sampleBuffer(position, normal, vUv + k2 * kRadius * 0.25);
  }

  occlusion = clamp(occlusion / 16.0, 0.0, 1.0);

  vec3 tint = mix(vec3(1.0), aoColor, clamp(occlusion * strength, 0.0, 1.0));

  float lit = shadowFactor(position, normal, vUv);
  vec3 shade = shadowTint(lit, shadowStrength);

  if (debugView == VIEW_AO) {
    fragColor = vec4(vec3(1.0 - clamp(occlusion * strength, 0.0, 1.0)), 1.0);
    return;
  }
  if (debugView == VIEW_SHADOW) {
    fragColor = vec4(vec3(mix(1.0, lit, shadowStrength)), 1.0);
    return;
  }

  vec3 pointLit = texture(pointLightMap, vUv).rgb;
  vec3 base = max(color.rgb - pointLit, vec3(0.0));

  vec3 pShade = vec3(1.0);
  if (dot(pointLit, vec3(0.2126, 0.7152, 0.0722)) > 0.002) {
    pShade = shadowTint(
      1.0 - pointOcclusion(position, normal),
      pointShadowStrength
    );
  }

  vec3 shaded = (base * shade + pointLit * pShade) * tint;
  fragColor = vec4(mix(shaded, backgroundAt(vUv), fogAt(position)), 1.0);
}`,Vt=1.9;function Ht(e){let t=Math.min(Math.floor(e/2),9),n=t*2+1,r=new Float32Array(n*n),i=2*Vt*Vt;for(let e=-t;e<=t;e++)for(let a=-t;a<=t;a++)r[(e+t)*n+(a+t)]=Math.exp(-(a*a+e*e)/i);return{kernel:r,radius:t,span:n}}function Ut(e,t,n,r,i,a,o){let s=a%t,c=a/t|0;for(let a=-r;a<=r;a++){let l=(c+a+t)%t*t,u=(a+r)*i;for(let i=-r;i<=r;i++)e[l+(s+i+t)%t]+=o*n[u+(i+r)]}}function Wt(e,t,n,r,i){let a=-1,o=i?-1/0:1/0;for(let s=0;s<n*n;s++){if(t[s]!==r)continue;let n=e[s];(i?n>o:n<o)&&(o=n,a=s)}return a}function Gt(e,t=1){let n=e*e,{kernel:r,radius:i,span:a}=Ht(e),o=new Float32Array(n),s=new Uint8Array(n),c=new Int32Array(n).fill(-1),l=t>>>0||1,u=()=>(l^=l<<13,l^=l>>>17,l^=l<<5,(l>>>0)%16777215/16777215),d=0,f=Math.max(1,Math.round(n/10));for(;d<f;){let t=u()*n|0;s[t]||(s[t]=1,Ut(o,e,r,i,a,t,1),d++)}for(;;){let t=Wt(o,s,e,1,!0);s[t]=0,Ut(o,e,r,i,a,t,-1);let n=Wt(o,s,e,0,!1);if(n===t){s[t]=1,Ut(o,e,r,i,a,t,1);break}s[n]=1,Ut(o,e,r,i,a,n,1)}let p=s.slice(),m=o.slice();for(let t=d-1;t>=0;t--){let n=Wt(o,s,e,1,!0);s[n]=0,Ut(o,e,r,i,a,n,-1),c[n]=t}s.set(p),o.set(m);for(let t=d;t<n;t++){let n=Wt(o,s,e,0,!1);s[n]=1,Ut(o,e,r,i,a,n,1),c[n]=t}let h=new Uint8Array(n);for(let e=0;e<n;e++)h[e]=Math.min(255,Math.floor(c[e]/n*256));return h}var Kt=`precision highp float;

${zt}

uniform sampler2D sceneMap;
uniform sampler2D velocityMap;
uniform sampler2D bloom0;
uniform sampler2D bloom1;
uniform sampler2D bloom2;
uniform sampler2D bloom3;
uniform sampler2D bloom4;
uniform float bloomStrength;
uniform float bloomRadius;
uniform sampler2D blueNoise;
uniform int blueNoiseSize;
uniform float vignette;
uniform float dither;
uniform int debugView;
uniform float shutter;
uniform float maxVelocity;
uniform float samples;
uniform float toneMappingExposure;

in vec2 vUv;

out vec4 fragColor;

vec3 RRTAndODTFit(vec3 v) {
  vec3 a = v * (v + 0.0245786) - 0.000090537;
  vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
  return a / b;
}

vec3 ACESFilmicToneMapping(vec3 color) {
  const mat3 ACESInputMat = mat3(
    0.59719, 0.07600, 0.02840,
    0.35458, 0.90834, 0.13383,
    0.04823, 0.01566, 0.83777
  );
  const mat3 ACESOutputMat = mat3(
    1.60475, -0.10208, -0.00327,
    -0.53108, 1.10813, -0.07276,
    -0.07367, -0.00605, 1.07602
  );
  color *= toneMappingExposure / 0.6;
  color = ACESInputMat * color;
  color = RRTAndODTFit(color);
  color = ACESOutputMat * color;
  return clamp(color, vec3(0.0), vec3(1.0));
}

vec3 linearToSRGB(vec3 value) {
  return mix(
    pow(value, vec3(0.41666)) * 1.055 - vec3(0.055),
    value * 12.92,
    vec3(lessThanEqual(value, vec3(0.0031308)))
  );
}

vec2 dilatedVelocity(vec2 uv, vec2 texel) {
  vec2 best = textureLod(velocityMap, uv, 0.0).xy;
  float bestLen = dot(best, best);

  for (int i = 0; i < 8; i++) {
    float a = (float(i) / 8.0) * 6.2831853;
    vec2 o = vec2(cos(a), sin(a)) * texel * 6.0;
    vec2 v = textureLod(velocityMap, uv + o, 0.0).xy;
    float l = dot(v, v);
    if (l > bestLen) {
      bestLen = l;
      best = v;
    }
  }

  return best;
}

float interleavedGradient(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

float blueNoiseAt(vec2 p) {
  return texelFetch(blueNoise, ivec2(p) % blueNoiseSize, 0).g;
}

float bloomFactor(float factor) {
  return mix(factor, 1.2 - factor, bloomRadius);
}

void main() {
  if (debugView != VIEW_BEAUTY) {
    fragColor = vec4(texture(sceneMap, vUv).rgb, 1.0);
    return;
  }

  vec2 centred = vUv - 0.5;

  vec2 texel = 1.0 / vec2(textureSize(sceneMap, 0));
  vec2 velocity = shutter > 0.0 ? dilatedVelocity(vUv, texel) * shutter : vec2(0.0);

  float len = length(velocity);
  if (len > maxVelocity) velocity *= maxVelocity / len;

  float pixels = length(velocity / texel);
  int count = int(clamp(pixels, 1.0, samples));

  float jitter = blueNoiseAt(gl_FragCoord.xy);
  vec3 sum = vec3(0.0);
  float total = 0.0;

  for (int i = 0; i < 32; i++) {
    if (i >= count) break;
    float t = (float(i) + jitter) / float(count) - 0.5;
    sum += textureLod(sceneMap, vUv + velocity * t, 0.0).rgb;
    total += 1.0;
  }

  vec3 color = sum / max(total, 1.0);

  if (bloomStrength > 0.0) {
    vec3 b = bloomFactor(1.0) * texture(bloom0, vUv).rgb;
    b += bloomFactor(0.8) * texture(bloom1, vUv).rgb;
    b += bloomFactor(0.6) * texture(bloom2, vUv).rgb;
    b += bloomFactor(0.4) * texture(bloom3, vUv).rgb;
    b += bloomFactor(0.2) * texture(bloom4, vUv).rgb;
    color += (b / 3.0) * bloomStrength;
  }

  if (vignette > 0.0) {
    float edge = length(centred) * 2.0;
    color *= mix(1.0, smoothstep(1.5, 0.35, edge), vignette);
  }

  vec3 graded = linearToSRGB(ACESFilmicToneMapping(color));
  graded += (interleavedGradient(gl_FragCoord.xy) - 0.5) * dither / 255.0;
  fragColor = vec4(graded, 1.0);
}`,qt=`precision highp float;

uniform sampler2D inputTexture;
uniform float aberration;
uniform vec2 resolution;

in vec2 vUv;

out vec4 fragColor;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 brownConradyDistortion(vec2 uv, float px) {
  uv = uv * 2.0 - 1.0;
  float r2 = dot(uv, uv);
  float k = px * 2.0 / resolution.y;
  uv *= 1.0 + k * r2 - 0.25 * k * r2 * r2;
  return uv * 0.5 + 0.5;
}

vec3 spectrumOffset(float t) {
  float t0 = 3.0 * t - 1.5;
  return clamp(vec3(-t0, 1.0 - abs(t0), t0), 0.0, 1.0);
}

void main() {
  float stepsiz = ${(1/11).toFixed(8)};
  float t = hash12(gl_FragCoord.xy) * stepsiz;

  vec3 sumcol = vec3(0.0);
  vec3 sumw = vec3(0.0);

  for (int i = 0; i < 12; i++) {
    vec3 w = spectrumOffset(t);
    sumw += w;
    float px = mix(-aberration, aberration, t);
    vec2 duv = clamp(brownConradyDistortion(vUv, px), 0.0, 1.0);
    sumcol += w * texture(inputTexture, duv).rgb;
    t += stepsiz;
  }

  fragColor = vec4(sumcol / sumw, 1.0);
}`,Jt=`precision highp float;

uniform sampler2D inputTexture;
uniform float fxaa;

in vec2 vUv;

out vec4 fragColor;

const vec3 LUMA = vec3(0.299, 0.587, 0.114);
const float SPAN_MAX = 8.0;
const float REDUCE_MUL = 0.125;
const float REDUCE_MIN = 0.0078125;
const float EDGE_THRESHOLD = 0.166;
const float EDGE_THRESHOLD_MIN = 0.0833;

void main() {
  vec3 middle = texture(inputTexture, vUv).rgb;

  if (fxaa <= 0.0) {
    fragColor = vec4(middle, 1.0);
    return;
  }

  vec2 texel = 1.0 / vec2(textureSize(inputTexture, 0));
  vec3 nw = texture(inputTexture, vUv + vec2(-1.0, -1.0) * texel).rgb;
  vec3 ne = texture(inputTexture, vUv + vec2(1.0, -1.0) * texel).rgb;
  vec3 sw = texture(inputTexture, vUv + vec2(-1.0, 1.0) * texel).rgb;
  vec3 se = texture(inputTexture, vUv + vec2(1.0, 1.0) * texel).rgb;

  float lNW = dot(nw, LUMA);
  float lNE = dot(ne, LUMA);
  float lSW = dot(sw, LUMA);
  float lSE = dot(se, LUMA);
  float lM = dot(middle, LUMA);

  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  if (lMax - lMin < max(EDGE_THRESHOLD_MIN, lMax * EDGE_THRESHOLD)) {
    fragColor = vec4(middle, 1.0);
    return;
  }

  vec2 dir = vec2(
    -((lNW + lNE) - (lSW + lSE)),
    (lNW + lSW) - (lNE + lSE)
  );
  float reduce = max((lNW + lNE + lSW + lSE) * 0.25 * REDUCE_MUL, REDUCE_MIN);
  float scale = 1.0 / (min(abs(dir.x), abs(dir.y)) + reduce);
  dir = clamp(dir * scale, -SPAN_MAX, SPAN_MAX) * texel;

  vec3 inner = 0.5 * (
    texture(inputTexture, vUv + dir * (1.0 / 3.0 - 0.5)).rgb +
    texture(inputTexture, vUv + dir * (2.0 / 3.0 - 0.5)).rgb
  );
  vec3 outer = inner * 0.5 + 0.25 * (
    texture(inputTexture, vUv + dir * -0.5).rgb +
    texture(inputTexture, vUv + dir * 0.5).rgb
  );

  float lOuter = dot(outer, LUMA);
  vec3 aa = (lOuter < lMin || lOuter > lMax) ? inner : outer;
  fragColor = vec4(mix(middle, aa, fxaa), 1.0);
}`,Yt=64;function Xt(){let e=4096,t=Gt(Yt,2654435761),n=Gt(Yt,2246822507),r=new Uint8Array(e*2);for(let i=0;i<e;i++)r[i*2]=t[i],r[i*2+1]=n[i];let i=new pe(r,Yt,Yt,re,te);return i.wrapS=i.wrapT=se,i.minFilter=i.magFilter=V,i.needsUpdate=!0,i}var Zt=Xt(),Qt=class{constructor(){this.renderTarget=Dt(1,1,{count:5,minFilter:V,magFilter:V});let e=[B,B,B,B,B];this.renderTarget.textures.forEach((t,n)=>{t.minFilter=V,t.magFilter=V,t.type=e[n]}),this.shadowFBO=Dt(2048,2048,{minFilter:V,magFilter:V,format:Te,type:R}),this.depthMaterial=new F({vertexShader:Ft,fragmentShader:It,glslVersion:I}),this.shadowCamera=new M(-3,3,3,-3,.1,30),this.shadowDistance=4,this.lightDirection=new W(3,6,3).normalize(),this.shadowCenter=new W,this.clearColor=new z,this.shadowExtent=2.2,this.color=this.renderTarget.textures[0],this.positions=this.renderTarget.textures[1],this.normals=this.renderTarget.textures[2],this.velocity=this.renderTarget.textures[3],this.pointLightMap=this.renderTarget.textures[4],this.shader=new F({uniforms:{colorMap:{value:this.color},positionMap:{value:this.positions},normalMap:{value:this.normals},backgroundSky:{value:new z(0)},backgroundGround:{value:new z(0)},cameraProjectionInverse:{value:new me},aoColor:{value:new z(2764602)},bias:{value:.05},radius:{value:20},strength:{value:1},attenuation:{value:new U(1,10)},shadowMap:{value:this.shadowFBO.texture},shadowViewMatrix:{value:new me},shadowProjectionMatrix:{value:new me},viewMatrixInverse:{value:new me},shadowColor:{value:new z(7370896)},shadowRadius:{value:3},shadowBias:{value:.01},shadowStrength:{value:.6},velocityMap:{value:this.velocity},debugView:{value:0},depthRange:{value:new U(1,6)},fogDensity:{value:0},pointLightMap:{value:this.pointLightMap},cameraProjection:{value:new me},pointLightPosition:{value:new W},pointShadowStrength:{value:.85},pointShadowBias:{value:.012},pointShadowThickness:{value:.35},pointShadowSteps:{value:16},pointShadowSoftness:{value:.25},pointShadowRays:{value:4},blueNoise:{value:Zt},blueNoiseSize:{value:Yt}},vertexShader:At,fragmentShader:Bt,glslVersion:I}),this.pass=new Ot(this.shader,{type:B}),this.aberrationShader=new F({uniforms:{inputTexture:{value:this.pass.texture},aberration:{value:12},resolution:{value:new U(1,1)}},vertexShader:At,fragmentShader:qt,glslVersion:I}),this.aberrationPass=new Ot(this.aberrationShader,{type:B}),this.bloom=new Pt(5,{type:B}),this.blurShader=new F({uniforms:{sceneMap:{value:this.pass.texture},blueNoise:{value:Zt},blueNoiseSize:{value:Yt},velocityMap:{value:this.velocity},debugView:{value:0},bloom0:{value:null},bloom1:{value:null},bloom2:{value:null},bloom3:{value:null},bloom4:{value:null},bloomStrength:{value:.4},bloomRadius:{value:.5},vignette:{value:.35},dither:{value:1},shutter:{value:.5},maxVelocity:{value:.06},samples:{value:16},toneMappingExposure:{value:1}},vertexShader:At,fragmentShader:Kt,glslVersion:I}),this.blurPass=new Ot(this.blurShader),this.fxaaShader=new F({uniforms:{inputTexture:{value:this.blurPass.texture},fxaa:{value:1}},vertexShader:At,fragmentShader:Jt,glslVersion:I}),this.fxaaPass=new Ot(this.fxaaShader)}setLight(e,t,n){this.lightDirection.set(e,t,n).normalize()}fitShadow(e,t){let n=Math.max(t,.001);this.shadowCenter.copy(e),this.shadowExtent=n;let r=this.shadowCamera;r.left=-n,r.right=n,r.top=n,r.bottom=-n,r.near=.01,r.far=2*n+this.shadowDistance*n,r.updateProjectionMatrix()}updateShadow(e,t){let n=this.shadowCamera;n.position.copy(this.lightDirection).multiplyScalar(this.shadowExtent*(1+this.shadowDistance)).add(this.shadowCenter),n.lookAt(this.shadowCenter),n.updateMatrixWorld(!0),n.updateProjectionMatrix();let r=this.shader.uniforms;r.shadowViewMatrix.value.copy(n.matrixWorldInverse),r.shadowProjectionMatrix.value.copy(n.projectionMatrix);let i=t.overrideMaterial;t.overrideMaterial=this.depthMaterial,e.setRenderTarget(this.shadowFBO),e.setClearColor(0,1),e.clear(),e.render(t,n),e.setRenderTarget(null),t.overrideMaterial=i}setSize(e,t,n){let r=Math.round(e*n),i=Math.round(t*n);this.renderTarget.setSize(r,i),this.pass.setSize(r,i),this.aberrationPass.setSize(r,i),this.blurPass.setSize(r,i),this.fxaaPass.setSize(r,i),this.bloom.setSize(Math.round(e),Math.round(t)),this.aberrationShader.uniforms.inputTexture.value=this.pass.texture,this.fxaaShader.uniforms.inputTexture.value=this.blurPass.texture,this.aberrationShader.uniforms.resolution.value.set(e,t)}render(e,t,n){let r=e.getClearColor(this.clearColor),i=e.getClearAlpha();this.updateShadow(e,t),n.updateMatrixWorld(),this.shader.uniforms.viewMatrixInverse.value.copy(n.matrixWorld),this.shader.uniforms.cameraProjection.value.copy(n.projectionMatrix),this.shader.uniforms.cameraProjectionInverse.value.copy(n.projectionMatrixInverse),e.setRenderTarget(this.renderTarget),e.setClearColor(0,0),e.clear(),e.render(t,n),e.setRenderTarget(null),e.setClearColor(r,i),this.pass.render(e);let a=this.pass.texture;this.aberrationShader.uniforms.aberration.value>0&&(this.aberrationShader.uniforms.inputTexture.value=a,this.aberrationPass.render(e),a=this.aberrationPass.texture);let o=this.blurShader.uniforms;if(o.bloomStrength.value>0){this.bloom.source=a,this.bloom.render(e);for(let e=0;e<5;e++)o[`bloom${e}`].value=this.bloom.blurPasses[e].texture}o.sceneMap.value=a,this.fxaaShader.uniforms.fxaa.value>0?(this.blurPass.render(e),this.fxaaPass.render(e,!0)):this.blurPass.render(e,!0)}dispose(){this.renderTarget.dispose(),this.shadowFBO.dispose(),this.depthMaterial.dispose(),this.pass.dispose(),this.blurPass.dispose()}},$t=.01,en=class e{constructor(e){this.ammo=e,this.bodies=[];let t=new e.btDefaultCollisionConfiguration;this.dispatcher=new e.btCollisionDispatcher(t),this.broadphase=new e.btDbvtBroadphase,this.solver=new e.btSequentialImpulseConstraintSolver,this.world=new e.btDiscreteDynamicsWorld(this.dispatcher,this.broadphase,this.solver,t),this.world.setGravity(new e.btVector3(0,0,0)),this.transform=new e.btTransform,this.vec=new e.btVector3(0,0,0),this.vec2=new e.btVector3(0,0,0),this.clusterStrength=0,this.clusterRadius=.35,this.clusterSettle=.5,this.contacts=[],this.cooldown=new Map,this.minImpulse=.02,this.contactCooldown=.08,this.clock=0,this.idleStrength=0,this.homeStrength=2.5,this.homeTorque=1.5,this.damping=.05,this.bounce=.35,this.gravity={x:0,y:0,z:0}}static async create(t){let n=await t();return new e(n)}makeShape(e,t,n){let r=this.ammo,i=new r.btCompoundShape,a=new r.btTransform;a.setIdentity();for(let o of e){let e=new r.btConvexHullShape;for(let r of o)for(let i of[-t,t])this.vec.setValue(r.x*n,r.y*n,i*n),e.addPoint(this.vec,!0);e.setMargin(.002),i.addChildShape(a,e)}return r.destroy(a),i}makeSphere(e){return new this.ammo.btSphereShape(e)}drive(e,t,n){let r=n,i=2*Math.sqrt(r);e.body.getMotionState().getWorldTransform(this.transform);let a=this.transform.getOrigin(),o=e.body.getLinearVelocity();e.body.activate(),this.vec.setValue(e.mass*((t.x-a.x())*r-o.x()*i),e.mass*((t.y-a.y())*r-o.y()*i),e.mass*((t.z-a.z())*r-o.z()*i)),e.body.applyCentralForce(this.vec)}remove(e){let t=this.bodies.indexOf(e);t<0||(this.world.removeRigidBody(e.body),this.bodies.splice(t,1))}addBody(e,t,n,r=!1){let i=this.ammo,a=new i.btVector3(0,0,0);n>0&&t.calculateLocalInertia(n,a);let o=n>0?(a.x()+a.y()+a.z())/3:1,s=new i.btTransform;s.setIdentity(),s.setOrigin(new i.btVector3(e.position.x,e.position.y,e.position.z));let c=new i.btDefaultMotionState(s),l=new i.btRigidBodyConstructionInfo(n,c,t,a),u=new i.btRigidBody(l);u.setUserIndex(this.bodies.length+1),u.setDamping(this.damping,this.damping),u.setRestitution(this.bounce),u.setFriction(.5),u.setActivationState(4),this.world.addRigidBody(u);let d={body:u,object:e,motionState:c,mass:n,shape:t,inertia:o,radius:e.userData?.bodyRadius??.1,phase:[Math.random()*6.2831853,Math.random()*6.2831853,Math.random()*6.2831853],home:{x:e.position.x,y:e.position.y,z:e.position.z},driven:r};return this.bodies.push(d),i.destroy(l),d}applyForces(){let e=1;if(this.clusterStrength>0&&this.clusterSettle>0){let t=0;for(let e of this.bodies){let n=e.body.getLinearVelocity();t+=Math.sqrt(n.x()*n.x()+n.y()*n.y()+n.z()*n.z())}t/=Math.max(this.bodies.length,1),e=Math.min(t/this.clusterSettle,1),e*=e}for(let t of this.bodies){if(t.driven)continue;t.body.getMotionState().getWorldTransform(this.transform);let n=this.transform.getOrigin(),r=n.x(),i=n.y(),a=n.z(),o=0,s=0,c=0;if(this.homeStrength>0){let e=this.homeStrength,n=2*Math.sqrt(e),l=t.body.getLinearVelocity();o+=t.mass*((t.home.x-r)*e-l.x()*n),s+=t.mass*((t.home.y-i)*e-l.y()*n),c+=t.mass*((t.home.z-a)*e-l.z()*n)}if(this.clusterStrength>0){let t=Math.sqrt(r*r+i*i+a*a);if(t>1e-5){let n=-this.clusterStrength*e*Math.max(t-this.clusterRadius,0);o+=r/t*n,s+=i/t*n,c+=a/t*n}}if(this.idleStrength>0){let e=this.clock,n=t.phase,r=this.idleStrength*t.mass;o+=r*Math.sin(e*.83+n[0])*Math.sin(e*.29+n[1]),s+=r*Math.sin(e*.97+n[1])*Math.sin(e*.37+n[2]),c+=r*Math.sin(e*.71+n[2])*Math.sin(e*.23+n[0])}if((o!==0||s!==0||c!==0)&&(t.body.activate(),this.vec.setValue(o,s,c),t.body.applyCentralForce(this.vec)),this.homeTorque>0){let e=this.transform.getRotation(),n=-e.x(),r=-e.y(),i=-e.z(),a=e.w();a<0&&(n=-n,r=-r,i=-i,a=-a);let o=Math.sqrt(n*n+r*r+i*i),s=this.homeTorque,c=2*Math.sqrt(s),l=t.body.getAngularVelocity(),u=0,d=0,f=0;if(o>1e-6){let e=2*Math.atan2(o,a);u=n/o*e,d=r/o*e,f=i/o*e}t.body.activate(),this.vec2.setValue(t.inertia*(u*s-l.x()*c),t.inertia*(d*s-l.y()*c),t.inertia*(f*s-l.z()*c)),t.body.applyTorque(this.vec2)}if(this.idleStrength>0){let e=this.clock,n=t.phase,r=this.idleStrength*t.inertia*1.5;t.body.activate(),this.vec2.setValue(r*Math.sin(e*.61+n[2]),r*Math.sin(e*.79+n[0]),r*Math.sin(e*.53+n[1])),t.body.applyTorque(this.vec2)}}}eachInRange(e,t,n,r){for(let i of this.bodies){i.body.getMotionState().getWorldTransform(this.transform);let a=this.transform.getOrigin(),o=a.x()-e.x,s=a.y()-e.y,c=a.z()-e.z,l=Math.sqrt(o*o+s*s+c*c),u=this.falloff(l,t,n);u<$t||(i.body.activate(),r(i,o,s,c,l,u))}}push(e,t,n,r,i=`soft`){this.eachInRange(e,r,i,(e,r,i,a,o,s)=>{let c=n*s;this.vec.setValue((r*.5+t.x)*c,(i*.5+t.y)*c,(a*.5+t.z)*c),e.body.applyCentralImpulse(this.vec)})}setMass(e,t){let n=Math.max(t,.001);if(Math.abs(n-e.mass)<1e-6)return;let r=new this.ammo.btVector3(0,0,0);e.shape.calculateLocalInertia(n,r),e.body.setMassProps(n,r),e.body.updateInertiaTensor(),e.body.activate(),e.mass=n,e.inertia=(r.x()+r.y()+r.z())/3,this.ammo.destroy(r)}setMasses(e){for(let t=0;t<e.length&&t<this.bodies.length;t++)this.setMass(this.bodies[t],e[t])}pull(e,t,n){if(t<=0)return;let r=t,i=2*Math.sqrt(r);for(let t of this.bodies){t.body.getMotionState().getWorldTransform(this.transform);let a=this.transform.getOrigin(),o=t.body.getLinearVelocity(),s=e.x-a.x(),c=e.y-a.y(),l=e.z-a.z(),u=Math.sqrt(s*s+c*c+l*l);if(u>1e-5){let e=Math.max(u-n,0)/u;s*=e,c*=e,l*=e}t.body.activate(),this.vec.setValue(t.mass*(s*r-o.x()*i),t.mass*(c*r-o.y()*i),t.mass*(l*r-o.z()*i)),t.body.applyCentralForce(this.vec)}}falloff(e,t,n){let r=e/Math.max(t,1e-5);if(n===`sharp`)return Math.exp(-2*r*r);if(n===`point`){let e=Math.max(0,1-r);return e*e*3}return 1/(1+r*r)}burst(e,t,n,r,i=`soft`,a=1){this.eachInRange(e,r,i,(e,r,i,o,s,c)=>{let l=Math.max(s,1e-5),u=-r/l,d=-i/l,f=-o/l,p=n*c,m=Math.min(l,e.radius)*a;this.vec.setValue((t.x*.75-u*.25)*p,(t.y*.75-d*.25)*p,(t.z*.75-f*.25)*p),this.vec2.setValue(u*m,d*m,f*m),e.body.applyImpulse(this.vec,this.vec2)})}setGravity(e,t,n){let r=this.gravity;(e!==r.x||t!==r.y||n!==r.z)&&(r.x=e,r.y=t,r.z=n,this.vec.setValue(e,t,n),this.world.setGravity(this.vec))}configure(e){if(this.homeStrength=e.homeStrength,this.homeTorque=e.homeTorque,this.idleStrength=e.idleStrength,this.clusterStrength=e.clusterStrength,this.clusterRadius=e.clusterRadius,this.clusterSettle=e.clusterSettle,e.damping!==this.damping){this.damping=e.damping;for(let e of this.bodies)e.body.setDamping(this.damping,this.damping)}if(e.bounce!==this.bounce){this.bounce=e.bounce;for(let e of this.bodies)e.body.setRestitution(this.bounce)}}collectContacts(){this.contacts.length=0;let e=this.dispatcher.getNumManifolds();for(let t=0;t<e;t++){let e=this.dispatcher.getManifoldByIndexInternal(t),n=e.getNumContacts();if(n===0)continue;let r=0,i=0,a=0,o=0;for(let t=0;t<n;t++){let n=e.getContactPoint(t),s=n.getAppliedImpulse();if(s>r){r=s;let e=n.get_m_positionWorldOnB();i=e.x(),a=e.y(),o=e.z()}}if(r<this.minImpulse)continue;let s=e.getBody0().getUserIndex(),c=e.getBody1().getUserIndex(),l=s<c?s*4096+c:c*4096+s,u=this.cooldown.get(l)??-1e9;this.clock-u<this.contactCooldown||(this.cooldown.set(l,this.clock),this.contacts.push({impulse:r,a:s,b:c,x:i,y:a,z:o}))}return this.contacts}stats(e){let t=0,n=0,r=0,i=0,a=0,o=0;for(let e of this.bodies){let s=e.body.getLinearVelocity(),c=e.body.getAngularVelocity(),l=s.x(),u=s.y(),d=s.z(),f=c.x(),p=c.y(),m=c.z(),h=l*l+u*u+d*d,g=f*f+p*p+m*m,_=Math.sqrt(h);t+=_,n+=Math.sqrt(g),r+=.5*(e.mass*h+e.inertia*g),_>i&&(i=_),e.body.isActive()&&o++;let v=e.object.position,y=v.x-e.home.x,b=v.y-e.home.y,x=v.z-e.home.z,S=Math.sqrt(y*y+b*b+x*x);S>a&&(a=S)}let s=Math.max(this.bodies.length,1);e.bodies=this.bodies.length,e.awake=o,e.speed=t/s,e.spin=n/s,e.maxSpeed=i,e.maxDrift=a,e.energy=r,e.contacts=this.contacts.length,e.manifolds=this.dispatcher.getNumManifolds();let c=0;for(let e of this.contacts)e.impulse>c&&(c=e.impulse);return e.impulse=c,e}velocities(e){for(let t=0;t<this.bodies.length;t++){let n=this.bodies[t],r=n.body.getLinearVelocity(),i=n.body.getAngularVelocity(),a=n.object.position,o=r.x(),s=r.y(),c=r.z(),l=i.x(),u=i.y(),d=i.z(),f=e[t];f||(f={speed:0,spin:0,pitch:1,x:0,y:0,z:0,vx:0,vy:0,vz:0},e[t]=f),f.speed=Math.sqrt(o*o+s*s+c*c),f.spin=Math.sqrt(l*l+u*u+d*d),f.x=a.x,f.y=a.y,f.z=a.z,f.vx=o,f.vy=s,f.vz=c}return e.length=this.bodies.length,e}step(e){this.clock+=e,this.applyForces(),this.world.stepSimulation(Math.min(e,1/30),4,1/120),this.collectContacts();for(let e of this.bodies){e.body.getMotionState().getWorldTransform(this.transform);let t=this.transform.getOrigin(),n=this.transform.getRotation();e.object.position.set(t.x(),t.y(),t.z()),e.object.quaternion.set(n.x(),n.y(),n.z(),n.w())}}dispose(){for(let e of this.bodies)this.world.removeRigidBody(e.body);this.bodies.length=0}},tn=`

vec3 triplanarWeights(in vec3 n, float sharpness) {
  vec3 w = pow( abs( n ), vec3( sharpness ) );
  return w / max( w.x + w.y + w.z, 1e-6 );
}

vec4 triplanarTexture(in vec3 position, in vec3 n, in sampler2D map, float texScale, float sharpness) { 

  vec3 blend_weights = triplanarWeights( n, sharpness );

  vec2 coord1 = position.yz * texScale;
  vec2 coord2 = position.zx * texScale;
  vec2 coord3 = position.xy * texScale;

  vec4 col1 = texture( map, coord1 );  
  vec4 col2 = texture( map, coord2 );  
  vec4 col3 = texture( map, coord3 ); 

  vec4 blended_color = col1 * blend_weights.xxxx +  
                       col2 * blend_weights.yyyy +  
                       col3 * blend_weights.zzzz; 

  return blended_color;
}

vec3 triplanarNormal(in vec3 position, in vec3 n, in sampler2D map, float texScale, vec2 normalScale, float sharpness) {

  vec3 blend_weights = triplanarWeights( n, sharpness );

  vec4 sx = texture( map, position.yz * texScale );
  vec4 sy = texture( map, position.zx * texScale );
  vec4 sz = texture( map, position.xy * texScale );

  vec3 nx = vec3( sx.xy * 2. - 1., sx.z );
  vec3 ny = vec3( sy.xy * 2. - 1., sy.z );
  vec3 nz = vec3( sz.xy * 2. - 1., sz.z );

  nx.xy *= normalScale;
  ny.xy *= normalScale;
  nz.xy *= normalScale;

  nx = vec3( nx.xy + n.yz, abs( nx.z ) * n.x );
  ny = vec3( ny.xy + n.zx, abs( ny.z ) * n.y );
  nz = vec3( nz.xy + n.xy, abs( nz.z ) * n.z );

  return normalize(
    nx.zxy * blend_weights.x +
    ny.yzx * blend_weights.y +
    nz.xyz * blend_weights.z
  );
}


uniform mat3 viewMatrixInverse;
uniform float texScale;
uniform float blendSharpness;
uniform vec3 rimColor;
uniform float rimStrength;
uniform float rimPower;
uniform float cameraNear;
uniform float cameraFar;

float viewDepth(float dist) {
    return clamp((dist - cameraNear) / (cameraFar - cameraNear), 1e-3, 1.0);
}

vec3 rotateFromTo(vec3 a, vec3 b, vec3 v) {
    vec3 axis = cross(a, b);
    float s = length(axis);
    float c = dot(a, b);
    if (s < 1e-6) return c < 0.0 ? -v : v;
    axis /= s;
    return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c);
}

float filterRoughness(vec3 normal, float roughness) {
    if (specularAA <= 0.0) return roughness;
    vec3 dndu = dFdx(normal);
    vec3 dndv = dFdy(normal);
    float variance = 0.25 * (dot(dndu, dndu) + dot(dndv, dndv));
    float kernel = min(2.0 * variance * specularAA, 0.18);
    return sqrt(clamp(roughness * roughness + kernel, 0.0, 1.0));
}

void main() { 

    vec3 worldNormal = normalize(viewMatrixInverse * vNormal);
    vec3 matNormal = normalize(vObjectNormal);

    float r = roughness;
    float m = metalness;

    if (hasNormalMap) {
        vec3 perturbed = triplanarNormal(vPosition, matNormal, normalMap, texScale, normalScale, blendSharpness);
        worldNormal = normalize(rotateFromTo(matNormal, worldNormal, perturbed));
    }
    if (hasRoughnessMap) {
        vec4 texColor = triplanarTexture(vPosition, matNormal, roughnessMap, texScale, blendSharpness);
        r = clamp(r + (texColor.r - 0.5) * roughnessScale, 0.0, 1.0);
    }
    vec4 diffuseColor = vec4(color, 1.0);

    r = filterRoughness(worldNormal, r);

    vec3 pointContribution;
    vec3 outgoingLight = shade(vWorldPosition, worldNormal, vUv, diffuseColor, r, m, pointContribution);

    if (rimStrength > 0.0) {
        vec3 toEye = normalize(cameraPosition - vWorldPosition);
        float rim = pow(1.0 - clamp(dot(worldNormal, toEye), 0.0, 1.0), rimPower);
        outgoingLight += rimColor * rim * rimStrength;
    }

    fragColor = vec4(outgoingLight, 1.0);
    fragPointLight = vec4(pointContribution, 1.0);

    vec3 viewPosition = -vViewPosition;
    fragPosition = vec4(viewPosition, viewDepth(length(viewPosition)));
    fragNormal = vec4(normalize(mat3(viewMatrix) * worldNormal), 1.0);

    vec2 nowNdc = vClipCurrent.xy / vClipCurrent.w;
    vec2 wasNdc = vClipPrevious.xy / vClipPrevious.w;
    fragVelocity = vec4((nowNdc - wasNdc) * 0.5, 0.0, 1.0);
}
`,nn=`
uniform float cameraNear;
uniform float cameraFar;

void main() {
    fragColor = vec4(color, 1.0);

    vec3 viewPosition = -vViewPosition;
    fragPosition = vec4(viewPosition, -clamp((length(viewPosition) - cameraNear) / (cameraFar - cameraNear), 1e-3, 1.0));
    fragNormal = vec4(normalize(vNormal), 1.0);
    vec2 nowNdc = vClipCurrent.xy / vClipCurrent.w;
    vec2 wasNdc = vClipPrevious.xy / vClipPrevious.w;
    fragVelocity = vec4((nowNdc - wasNdc) * 0.5, 0.0, 1.0);
    fragPointLight = vec4(0.0);
}
`;function rn(e,t){return new ht({main:nn,uniforms:{color:new z(t),roughness:1,metalness:0},customUniforms:{cameraNear:{value:e.near},cameraFar:{value:e.far}}})}function an(e,t=16777215){return new ht({main:tn,uniforms:{color:new z(t),roughness:.2,metalness:.5,normalMap:null,hasNormalMap:!1,normalScale:new U(.5,.5),roughnessMap:null,hasRoughnessMap:!1,roughnessScale:1,specularAA:1},customUniforms:{viewMatrixInverse:{value:new we},texScale:{value:1},blendSharpness:{value:4},cameraNear:{value:e.near},cameraFar:{value:e.far},rimColor:{value:new z(0)},rimStrength:{value:0},rimPower:{value:3}}})}(function(){var e=typeof self==`object`&&self.self===self&&self||typeof global==`object`&&global.global===global&&global||this,t=function(e){if(e instanceof t)return e;if(!(this instanceof t))return new t(e);this._wrapped=e};typeof exports<`u`&&!exports.nodeType?(typeof module<`u`&&!module.nodeType&&module.exports&&(exports=module.exports=t),exports.Maf=t):e.Maf=t,t.VERSION=`1.0.0`,t.PI=Math.PI,t.TAU=2*t.PI,t.clamp=function(e,t,n){return Math.min(n,Math.max(t,e))},t.step=function(e,t){return t<e?0:1},t.smoothStep=function(e,n,r){var i=t.clamp((r-e)/(n-e),0,1);return i*i*(3-2*i)},t.deg2Rad=function(e){return e*Math.PI/180},t.toRadians=t.deg2Rad,t.rad2Deg=function(e){return e*180/Math.PI},t.toDegrees=t.rad2Deg,t.clamp01=function(e){return t.clamp(e,0,1)},t.mix=function(e,t,n){return n<=0?e:n>=1?t:e+n*(t-e)},t.lerp=t.mix,t.inverseMix=function(e,t,n){return(n-e)/(t-e)},t.inverseLerp=t.inverseMix,t.mixUnclamped=function(e,t,n){return n<=0?e:n>=1?t:e+n*(t-e)},t.lerpUnclamped=t.mixUnclamped,t.fract=function(e){return e-Math.floor(e)},t.frac=t.fract,t.isPowerOfTwo=function(e){return!(e-1&e)},t.closestPowerOfTwo=function(e){return 2**Math.round(Math.log(e)/Math.log(2))},t.nextPowerOfTwo=function(e){return 2**Math.ceil(Math.log(e)/Math.log(2))},t.mod=function(e,t){return(e%t+t)%t},t.deltaAngle=function(e,n){var r=t.mod(n-e,360);return r>180&&(r=Math.abs(r-360)),r},t.deltaAngleDeg=t.deltaAngle,t.deltaAngleRad=function(e,n){return t.toRadians(t.deltaAngle(t.toDegrees(e),t.toDegrees(n)))},t.lerpAngle=function(e,n,r){var i=t.deltaAngle(e,n);return t.mod(e+t.lerp(0,i,r),360)},t.lerpAngleDeg=t.lerpAngle,t.lerpAngleRad=function(e,n,r){return t.toRadians(t.lerpAngleDeg(t.toDegrees(e),t.toDegrees(n),r))},t.gammaToLinearSpace=function(e){return e**2.2},t.linearToGammaSpace=function(e){return e**(1/2.2)},t.map=function(e,t,n,r,i){return e===t?n:n+(i-e)*(r-n)/(t-e)},t.scale=t.map,t.almostIdentity=function(e,t,n){if(e>t)return e;var r=2*n-t,i=2*t-3*n,a=e/t;return(r*a+i)*a*a+n},t.impulse=function(e,t){var n=e*t;return n*Math.exp(1-n)},t.cubicPulse=function(e,t,n){return n=Math.abs(n-e),n>t?0:(n/=t,1-n*n*(3-2*n))},t.expStep=function(e,t,n){return Math.exp(-t*e**+n)},t.parabola=function(e,t){return(4*e*(1-e))**t},t.powerCurve=function(e,t,n){return(t+n)**+(t+n)/(t**+t*n**+n)*e**+t*(1-e)**n},t.latLonToCartesian=function(e,n){n+=180,e=t.clamp(e,-85,85);var r=t.toRadians(90-e),i=t.toRadians(180-n);return{x:Math.sin(r)*Math.cos(i),y:Math.cos(r),z:Math.sin(r)*Math.sin(i)}},t.cartesianToLatLon=function(e,t,n){var r=Math.sqrt(e*e+t*t+n*n);return{lat:Math.asin(n/r),lon:Math.atan2(t,e)}},t.randomInRange=function(e,t){return e+Math.random()*(t-e)},t.intRandomInRange=(e,n)=>Math.floor(t.randomInRange(e,n)),t.randomElement=function(e){return e[t.intRandomInRange(0,e.length)]},t.norm=function(e,t,n){return(e-t)/(n-t)},t.hash=function(e){return t.fract((1+Math.cos(e))*415.92653)},t.noise2d=function(e,n){var r=t.hash(e*37),i=t.hash(n*57);return t.fract(r+i)},t.smoothMin=function(e,t,n){var r=Math.exp(-n*e)+Math.exp(-n*t);return-Math.log(r)/n},t.smoothMax=function(e,t,n){return Math.log(Math.exp(e)+Math.exp(t))/n},t.almost=function(e,t){return Math.abs(e-t)<1e-4}})();var on=window.Maf,sn=class{constructor(e,t,n,r,i,a,o,s,c,l){this.renderer=e,this.shader=t,this.orthoScene=new fe,this.fbo=new de(n,r,{wrapS:c||1e3,wrapT:l||1e3,minFilter:o,magFilter:s,format:i||1023,type:a||1009}),this.orthoCamera=new M(n/-2,n/2,r/2,r/-2,1e-5,1e3);var u=new ge(1,1,1);this.orthoQuad=new ue(u,this.shader),this.orthoQuad.scale.set(n,r,1),this.orthoScene.add(this.orthoQuad)}get texture(){return this.fbo.texture}render(){this.renderer.setRenderTarget(this.fbo),this.renderer.render(this.orthoScene,this.orthoCamera),this.renderer.setRenderTarget(null)}setSize(e,t){this.orthoQuad.scale.set(e,t,1),this.fbo.setSize(e,t),this.orthoCamera.left=-e/2,this.orthoCamera.right=e/2,this.orthoCamera.top=t/2,this.orthoCamera.bottom=-t/2,this.orthoCamera.updateProjectionMatrix()}},cn=`precision highp float;
in vec3 position;
in vec2 uv;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

out vec2 vUv;
out vec3 vPosition;

void main() {
  vUv = uv;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  vPosition = mvPosition.xyz;
  gl_Position = projectionMatrix * mvPosition;
}`,ln=`precision highp float;

uniform sampler2D depth;

in vec2 vUv;

out vec4 fragColor;


vec4 heightToNormal(sampler2D heightMap, vec2 uv, float strength, float invertR, float invertG, float invertH, int type) {
  vec2 texelSize = 1.0 / vec2(textureSize(heightMap, 0));

  // Sample 3x3 neighborhood
  float tl = texture(heightMap, uv + vec2(-texelSize.x,  texelSize.y)).r * invertH;
  float t  = texture(heightMap, uv + vec2( 0.0,          texelSize.y)).r * invertH;
  float tr = texture(heightMap, uv + vec2( texelSize.x,  texelSize.y)).r * invertH;
  float l  = texture(heightMap, uv + vec2(-texelSize.x,  0.0        )).r * invertH;
  float r  = texture(heightMap, uv + vec2( texelSize.x,  0.0        )).r * invertH;
  float bl = texture(heightMap, uv + vec2(-texelSize.x, -texelSize.y)).r * invertH;
  float b  = texture(heightMap, uv + vec2( 0.0,         -texelSize.y)).r * invertH;
  float br = texture(heightMap, uv + vec2( texelSize.x, -texelSize.y)).r * invertH;

  float dx, dy;
  if (type == 0) { // Sobel
    dx = (tr + 2.0*r + br) - (tl + 2.0*l + bl);
    dy = (tl + 2.0*t + tr) - (bl + 2.0*b + br);
  } else { // Scharr
    dx = (tr*3.0 + r*10.0 + br*3.0) - (tl*3.0 + l*10.0 + bl*3.0);
    dy = (tl*3.0 + t*10.0 + tr*3.0) - (bl*3.0 + b*10.0 + br*3.0);
  }

  vec3 n = normalize(vec3(dx * invertR, dy * invertG, strength));
  return vec4(n.xy * 0.5 + 0.5, n.z, texture(heightMap, uv).a);
}


void main() {
  vec4 n = heightToNormal(depth, vUv, 1., -1., -1., 1., 0);
  fragColor = n;
}`,un=64,dn=1.3,fn=.25,pn=.6136,mn=20,hn=new Map,gn=4630/262144,_n=256,vn=16384,yn=new WeakMap;function bn(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function xn(e,t){let n=yn.get(e);n||(n=new Map,yn.set(e,n));let r=n.get(t);if(r)return r;if(e.charToGlyph(t).index<=0){let e={texture:null,extent:0,unitCap:0,empty:!0};return n.set(t,e),e}let i=new Et(e,t,{capHeight:1,curveSteps:6}),a=i.halfExtent*dn,o=new Uint8Array(4096);for(let e=0;e<un;e++){let t=((e+.5)/un*2-1)*a;for(let n=0;n<un;n++){let r=((n+.5)/un*2-1)*a,s=i.distance(r,t)/(a*fn),c=Math.round(255*(.5-.5*s));o[e*un+n]=c<0?0:c>255?255:c}}let s=new pe(o,un,un,Te);s.minFilter=L,s.magFilter=L,s.generateMipmaps=!1,s.needsUpdate=!0;let c={texture:s,extent:a,unitCap:i.unitCap/e.unitsPerEm,empty:!1};return n.set(t,c),c}function Sn(e,t,n){let r=e*Math.sqrt(pn/Math.max(t,1)),i=r/Math.SQRT2,a=Math.max(1,Math.ceil(e/i)),o=new Int32Array(a*a).fill(-1),s=[],c=[],l=t=>(t%e+e)%e,u=(e,t)=>o[(t%a+a)%a*a+(e%a+a)%a],d=(t,n)=>{let a=Math.floor(t/i),o=Math.floor(n/i);for(let i=-2;i<=2;i++)for(let c=-2;c<=2;c++){let l=u(a+c,o+i);if(l<0)continue;let d=Math.abs(s[l*2]-t),f=Math.abs(s[l*2+1]-n);if(d>e*.5&&(d=e-d),f>e*.5&&(f=e-f),d*d+f*f<r*r)return!1}return!0},f=(e,t)=>{let n=s.length/2;s.push(e,t),c.push(n),o[Math.floor(t/i)*a+Math.floor(e/i)]=n};for(f(n()*e,n()*e);c.length;){let e=Math.floor(n()*c.length),t=c[e],i=!1;for(let e=0;e<mn;e++){let e=n()*on.TAU,a=r*(1+n()),o=l(s[t*2]+Math.cos(e)*a),c=l(s[t*2+1]+Math.sin(e)*a);if(d(o,c)){f(o,c),i=!0;break}}i||(c[e]=c[c.length-1],c.pop())}return s}function Cn(e,t){let n=t*e*e*gn,r=Math.round(n/_n)*_n;return Math.min(r,vn)}function wn(e,t){let n=`${e}:${t}`,r=hn.get(n);return r||(r=Sn(e,t,bn(2654435761)),hn.set(n,r)),r}function Tn(e,t,n,r,i){if(e.empty)return 0;let a=bn(t),o=(e,t)=>e+a()*(t-e),s=n/16*e.unitCap,c=0,l=wn(n,Cn(n,r.density)),u=a()*n,d=a()*n,f=Math.floor(a()*8);for(let t=0;t<l.length/2;t++){let a=l[t*2],p=l[t*2+1];if(f&1&&(a=n-a),f&2&&(p=n-p),f&4){let e=a;a=p,p=e}let m=(a+u)%n,h=(p+d)%n,g=o(0,on.TAU),_=o(r.size[0],r.size[1]),v=2*e.extent*s*_,y=.5*v,b=o(.15,.6)*r.opacity;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let r=m+t*n,a=h+e*n;if(r+y<0||r-y>n||a+y<0||a-y>n)continue;let o=c*5;if(o+5>i.length)return console.warn(`stamp buffer full at ${c} instances; raise the StampPass capacity`),c;i[o]=r,i[o+1]=a,i[o+2]=g,i[o+3]=v,i[o+4]=b,c++}}return c}function En(e,t){return new sn(e,new F({uniforms:{depth:{value:t}},vertexShader:cn,fragmentShader:ln,glslVersion:I}),1,1)}var Dn=`precision highp float;

in vec3 position;
in vec2 uv;
in vec4 stamp;
in float stampAlpha;

uniform vec2 resolution;

out vec2 vUv;
out float vAlpha;

void main() {
  float c = cos(stamp.z);
  float s = sin(stamp.z);
  vec2 p = position.xy * stamp.w;
  p = vec2(p.x * c - p.y * s, p.x * s + p.y * c);
  p += stamp.xy;

  vUv = uv;
  vAlpha = stampAlpha;
  gl_Position = vec4((p / resolution) * 2.0 - 1.0, 0.0, 1.0);
}`,On=`precision highp float;

uniform sampler2D sdf;

in vec2 vUv;
in float vAlpha;

out vec4 color;

void main() {
  float d = texture(sdf, vUv).r;
  float w = max(0.5 * fwidth(d), 1e-4);
  float coverage = smoothstep(0.5 - w, 0.5 + w, d);
  if (coverage <= 0.0) discard;
  color = vec4(1.0, 1.0, 1.0, coverage * vAlpha);
}`,kn=6e3,An=9,jn=class{constructor(e,t=kn*An){this.renderer=e,this.data=new Float32Array(t*5);let n=new H;n.setAttribute(`position`,new A(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),n.setAttribute(`uv`,new A(new Float32Array([0,0,1,0,1,1,0,1]),2)),n.setIndex([0,1,2,0,2,3]);let r=new ye(this.data,5);r.setUsage(N),n.setAttribute(`stamp`,new xe(r,4,0)),n.setAttribute(`stampAlpha`,new xe(r,1,4)),this.buffer=r,this.material=new F({uniforms:{sdf:{value:null},resolution:{value:new U(1,1)}},vertexShader:Dn,fragmentShader:On,glslVersion:I,transparent:!0,depthTest:!1,depthWrite:!1}),this.mesh=new ue(n,this.material),this.mesh.frustumCulled=!1,this.camera=new P,this.clear=new z}paint(e,t,n,r){let i=this.renderer,a=e.width,o=Tn(t,n,a,r,this.data);this.material.uniforms.sdf.value=t.texture,this.material.uniforms.resolution.value.set(a,a),this.buffer.needsUpdate=!0,this.mesh.geometry.instanceCount=o,i.getClearColor(this.clear);let s=i.getClearAlpha(),c=i.getRenderTarget();return i.setRenderTarget(e),i.setClearColor(0,1),i.clear(!0,!1,!1),o>0&&i.render(this.mesh,this.camera),i.setRenderTarget(c),i.setClearColor(this.clear,s),o}};function Z(e,t,n){return e+(t-e)*n}var Mn=class extends he{constructor(e,t=!1,n=!1,r=1e6){super(),this.maxPolyCount=r,this.vlist=new Float32Array(36),this.nlist=new Float32Array(36),this.clist=new Float32Array(36),this.enableUvs=t,this.enableColors=n,this.init(e)}init(e,t){this.resolution=e,this.isolation=0,this.size=e,this.sizeZ=t??e,this.size2=this.size*this.size,this.size3=this.size2*this.sizeZ,this.halfsize=this.size/2,this.halfsizeZ=this.sizeZ/2,this.delta=2/this.size,this.deltaZ=2/this.sizeZ,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;let n=this.maxPolyCount*3;this.positionArray=new Float32Array(n*3);let r=new A(this.positionArray,3);r.setUsage(N),this.setAttribute(`position`,r),this.normalArray=new Float32Array(n*3);let i=new A(this.normalArray,3);if(i.setUsage(N),this.setAttribute(`normal`,i),this.enableUvs){this.uvArray=new Float32Array(n*2);let e=new A(this.uvArray,2);e.setUsage(N),this.setAttribute(`uv`,e)}if(this.enableColors){this.colorArray=new Float32Array(n*3);let e=new A(this.colorArray,3);e.setUsage(N),this.setAttribute(`color`,e)}}VIntX(e,t,n,r,i,a,o,s,c,l){let u=(n-o)/(s-o),d=this.normal_cache;this.vlist[t+0]=r+u*this.delta,this.vlist[t+1]=i,this.vlist[t+2]=a,this.nlist[t+0]=Z(d[e+0],d[e+3],u),this.nlist[t+1]=Z(d[e+1],d[e+4],u),this.nlist[t+2]=Z(d[e+2],d[e+5],u),this.clist[t+0]=Z(this.palette[c*3+0],this.palette[l*3+0],u),this.clist[t+1]=Z(this.palette[c*3+1],this.palette[l*3+1],u),this.clist[t+2]=Z(this.palette[c*3+2],this.palette[l*3+2],u)}VIntY(e,t,n,r,i,a,o,s,c,l){let u=(n-o)/(s-o),d=this.normal_cache;this.vlist[t+0]=r,this.vlist[t+1]=i+u*this.delta,this.vlist[t+2]=a;let f=e+this.yd*3;this.nlist[t+0]=Z(d[e+0],d[f+0],u),this.nlist[t+1]=Z(d[e+1],d[f+1],u),this.nlist[t+2]=Z(d[e+2],d[f+2],u),this.clist[t+0]=Z(this.palette[c*3+0],this.palette[l*3+0],u),this.clist[t+1]=Z(this.palette[c*3+1],this.palette[l*3+1],u),this.clist[t+2]=Z(this.palette[c*3+2],this.palette[l*3+2],u)}VIntZ(e,t,n,r,i,a,o,s,c,l){let u=(n-o)/(s-o),d=this.normal_cache;this.vlist[t+0]=r,this.vlist[t+1]=i,this.vlist[t+2]=a+u*this.deltaZ;let f=e+this.zd*3;this.nlist[t+0]=Z(d[e+0],d[f+0],u),this.nlist[t+1]=Z(d[e+1],d[f+1],u),this.nlist[t+2]=Z(d[e+2],d[f+2],u),this.clist[t+0]=Z(this.palette[c*3+0],this.palette[l*3+0],u),this.clist[t+1]=Z(this.palette[c*3+1],this.palette[l*3+1],u),this.clist[t+2]=Z(this.palette[c*3+2],this.palette[l*3+2],u)}compNorm(e){let t=e*3;this.normal_cache[t]===0&&(this.normal_cache[t+0]=this.field[e-1]-this.field[e+1],this.normal_cache[t+1]=this.field[e-this.yd]-this.field[e+this.yd],this.normal_cache[t+2]=this.field[e-this.zd]-this.field[e+this.zd])}polygonize(e,t,n,r,i){let a=r+1,o=r+this.yd,s=r+this.zd,c=a+this.yd,l=a+this.zd,u=r+this.yd+this.zd,d=a+this.yd+this.zd,f=0,p=this.field[r],m=this.field[a],h=this.field[o],g=this.field[c],_=this.field[s],v=this.field[l],y=this.field[u],b=this.field[d];p<i&&(f|=1),m<i&&(f|=2),h<i&&(f|=8),g<i&&(f|=4),_<i&&(f|=16),v<i&&(f|=32),y<i&&(f|=128),b<i&&(f|=64);let x=Nn[f];if(x===0)return 0;let S=this.delta,C=e+S,w=t+S,T=n+this.deltaZ;x&1&&(this.compNorm(r),this.compNorm(a),this.VIntX(r*3,0,i,e,t,n,p,m,r,a)),x&2&&(this.compNorm(a),this.compNorm(c),this.VIntY(a*3,3,i,C,t,n,m,g,a,c)),x&4&&(this.compNorm(o),this.compNorm(c),this.VIntX(o*3,6,i,e,w,n,h,g,o,c)),x&8&&(this.compNorm(r),this.compNorm(o),this.VIntY(r*3,9,i,e,t,n,p,h,r,o)),x&16&&(this.compNorm(s),this.compNorm(l),this.VIntX(s*3,12,i,e,t,T,_,v,s,l)),x&32&&(this.compNorm(l),this.compNorm(d),this.VIntY(l*3,15,i,C,t,T,v,b,l,d)),x&64&&(this.compNorm(u),this.compNorm(d),this.VIntX(u*3,18,i,e,w,T,y,b,u,d)),x&128&&(this.compNorm(s),this.compNorm(u),this.VIntY(s*3,21,i,e,t,T,_,y,s,u)),x&256&&(this.compNorm(r),this.compNorm(s),this.VIntZ(r*3,24,i,e,t,n,p,_,r,s)),x&512&&(this.compNorm(a),this.compNorm(l),this.VIntZ(a*3,27,i,C,t,n,m,v,a,l)),x&1024&&(this.compNorm(c),this.compNorm(d),this.VIntZ(c*3,30,i,C,w,n,g,b,c,d)),x&2048&&(this.compNorm(o),this.compNorm(u),this.VIntZ(o*3,33,i,e,w,n,h,y,o,u)),f<<=4;let E,D,O,k=0,A=0;for(;Pn[f+A]!=-1;)E=f+A,D=E+1,O=E+2,this.posnormtriv(this.vlist,this.nlist,this.clist,3*Pn[E],3*Pn[D],3*Pn[O]),A+=3,k++;return k}posnormtriv(e,t,n,r,i,a){let o=this.count*3;if(this.positionArray[o+0]=e[r],this.positionArray[o+1]=e[r+1],this.positionArray[o+2]=e[r+2],this.positionArray[o+3]=e[i],this.positionArray[o+4]=e[i+1],this.positionArray[o+5]=e[i+2],this.positionArray[o+6]=e[a],this.positionArray[o+7]=e[a+1],this.positionArray[o+8]=e[a+2],this.normalArray[o+0]=t[r+0],this.normalArray[o+1]=t[r+1],this.normalArray[o+2]=t[r+2],this.normalArray[o+3]=t[i+0],this.normalArray[o+4]=t[i+1],this.normalArray[o+5]=t[i+2],this.normalArray[o+6]=t[a+0],this.normalArray[o+7]=t[a+1],this.normalArray[o+8]=t[a+2],this.enableUvs){let t=this.count*2;this.uvArray[t+0]=e[r+0],this.uvArray[t+1]=e[r+2],this.uvArray[t+2]=e[i+0],this.uvArray[t+3]=e[i+2],this.uvArray[t+4]=e[a+0],this.uvArray[t+5]=e[a+2]}this.enableColors&&(this.colorArray[o+0]=n[r+0],this.colorArray[o+1]=n[r+1],this.colorArray[o+2]=n[r+2],this.colorArray[o+3]=n[i+0],this.colorArray[o+4]=n[i+1],this.colorArray[o+5]=n[i+2],this.colorArray[o+6]=n[a+0],this.colorArray[o+7]=n[a+1],this.colorArray[o+8]=n[a+2]),this.count+=3}setCell(e,t,n,r){let i=this.size2*n+this.size*t+e;this.field[i]=r}getCell(e,t,n){let r=this.size2*n+this.size*t+e;return this.field[r]}getIndex(e,t,n){let r=this.size;return this.size2*n+r*t+e}reset(){for(let e=0;e<this.size3;e++)this.normal_cache[e*3]=0,this.field[e]=0,this.palette[e*3]=this.palette[e*3+1]=this.palette[e*3+2]=0}build(){if(!this.invalidated)return;this.invalidated=!1,this.count=0;let e=this.size-2,t=this.sizeZ-2;for(let n=1;n<t;n++){let t=this.size2*n,r=(n-this.halfsizeZ)/this.halfsizeZ;for(let n=1;n<e;n++){let i=t+this.size*n,a=(n-this.halfsize)/this.halfsize;for(let t=1;t<e;t++){let e=(t-this.halfsize)/this.halfsize,n=i+t;this.polygonize(e,a,r,n,this.isolation)}}}for(let e=this.count*3;e<this.positionArray.length;e++)this.positionArray[e]=0;return this.getAttribute(`position`).needsUpdate=!0,this.getAttribute(`normal`).needsUpdate=!0,this.enableUvs&&(this.getAttribute(`uv`).needsUpdate=!0),this.enableColors&&(this.getAttribute(`color`).needsUpdate=!0),this.count/3>this.maxPolyCount&&console.warn(`THREE.MarchingCubesGeometry: Geometry buffers too small for rendering. Please create an instance with a higher poly count.`),this.count}},Nn=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),Pn=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]),Fn=8,In=8,Ln=5,Rn=class{constructor(e=96,t=2e5){this.normalSmooth=0,this.geometry=new Mn(e,!1,!1,t)}smoothGradients(e,t){let n=[this._gradX,this._gradY];this._gradXS&&this._gradXS.length===e*e||(this._gradXS=new Float32Array(e*e),this._gradYS=new Float32Array(e*e),this._tmpX=new Float32Array(e*e),this._tmpY=new Float32Array(e*e));let r=this._gradXS,i=this._gradYS,a=this._tmpX,o=this._tmpY,s=e-1,c=Math.max(1,Math.round(t));for(let t=0;t<e;t++){let r=t*e;for(let t=0;t<e;t++){let e=0,i=0;for(let a=-c;a<=c;a++){let o=r+Math.min(Math.max(t+a,0),s);e+=n[0][o],i+=n[1][o]}let l=2*c+1;a[r+t]=e/l,o[r+t]=i/l}}for(let t=0;t<e;t++){let n=t*e;for(let l=0;l<e;l++){let u=0,d=0;for(let n=-c;n<=c;n++){let r=Math.min(Math.max(t+n,0),s)*e+l;u+=a[r],d+=o[r]}let f=2*c+1;r[n+l]=u/f,i[n+l]=d/f}}}setResolution(e){this.resolution=e}fitExtent(e){let t=1-Ln/(this.resolution??this.geometry.size);return!e||t<=0?1:Math.max(1,e/t)}fitGrid(e,t=1){let n=this.geometry,r=this.resolution??n.size,i=e?Math.max(In,Math.ceil(r*e/t)+Fn):r;return(n.size!==r||n.sizeZ!==i)&&n.init(r,i),i*t/r}updateExtruded(e,t){let n=this.fitExtent(t.halfExtent),r=this.fitGrid(t.halfDepth,n),i=this.geometry,a=i.size,o=i.sizeZ,s=i.halfsize,c=i.halfsizeZ;i.reset(),this._profile&&this._profile.length===a*a||(this._profile=new Float32Array(a*a),this._gradX=new Float32Array(a*a),this._gradY=new Float32Array(a*a));let l=this._profile,u=this._gradX,d=this._gradY,f=[0,0,0];for(let t=0;t<a;t++){let r=(t-s)/s*n,i=t*a;for(let t=0;t<a;t++)e((t-s)/s*n,r,f),l[i+t]=f[0],u[i+t]=f[1],d[i+t]=f[2]}for(let e=0;e<o;e++){let n=(e-c)/c*r,o=i.size2*e;for(let e=0;e<a;e++){let r=o+a*e,s=e*a;for(let e=0;e<a;e++)i.field[r+e]=-t(l[s+e],n)}}this.normalSmooth>0&&this.smoothGradients(a,1+this.normalSmooth*2),i.invalidated=!0;let p=i.build();if(i.setDrawRange(0,p),r!==1||n!==1){let e=i.attributes.position.array;for(let t=0;t<p*3;t+=3)e[t]*=n,e[t+1]*=n,e[t+2]*=r;i.attributes.position.needsUpdate=!0}return t.grad&&this.rebuildNormals(p,t,e,n),i.computeBoundingSphere(),p}rebuildNormals(e,t,n,r=1){let i=this.geometry,a=i.size,o=i.halfsize,s=this._gradX,c=this._gradY,l=this.normalSmooth,u=l>0?this._gradXS:null,d=l>0?this._gradYS:null,f=i.attributes.position.array,p=i.attributes.normal.array,m=a-1,h=[0,0,0],g=f.length/3;i.attributes.thickness&&i.attributes.thickness.count===g||i.setAttribute(`thickness`,new A(new Float32Array(g),1));let _=i.attributes.thickness.array,v=this._profile;for(let i=0;i<e*3;i+=3){let e=Math.min(Math.max(f[i]/r*o+o,0),m),g=Math.min(Math.max(f[i+1]/r*o+o,0),m),y=Math.min(e|0,m-1),b=Math.min(g|0,m-1),x=e-y,S=g-b,C=b*a+y,w=C+1,T=C+a,E=T+1,D=(1-x)*(1-S),O=x*(1-S),k=(1-x)*S,A=x*S;_[i/3]=Math.max(0,-(v[C]*D+v[w]*O+v[T]*k+v[E]*A));let j=s[C]*D+s[w]*O+s[T]*k+s[E]*A,M=c[C]*D+c[w]*O+c[T]*k+c[E]*A,N=Math.sqrt(j*j+M*M);if(N<.9?(n(f[i],f[i+1],h),j=h[1],M=h[2]):(j/=N,M/=N),u){let e=u[C]*D+u[w]*O+u[T]*k+u[E]*A,t=d[C]*D+d[w]*O+d[T]*k+d[E]*A,n=Math.sqrt(e*e+t*t);if(n>.25){let r=j+(e/n-j)*l,i=M+(t/n-M)*l,a=Math.sqrt(r*r+i*i);a>1e-6&&(j=r/a,M=i/a)}}let P=t.grad(f[i+2],j,M),F=Math.sqrt(P[0]*P[0]+P[1]*P[1]+P[2]*P[2]);F>1e-9?(p[i]=P[0]/F,p[i+1]=P[1]/F,p[i+2]=P[2]/F):(F=Math.sqrt(p[i]*p[i]+p[i+1]*p[i+1]+p[i+2]*p[i+2])||1,p[i]/=F,p[i+1]/=F,p[i+2]/=F)}i.attributes.normal.needsUpdate=!0,i.attributes.thickness.needsUpdate=!0}update(e){let t=this.geometry,n=t.size,r=t.halfsize;t.reset();for(let i=0;i<n;i++){let a=(i-r)/r,o=t.size2*i;for(let i=0;i<n;i++){let s=(i-r)/r,c=o+n*i;for(let i=0;i<n;i++){let n=(i-r)/r;t.field[c+i]=-e(n,s,a)}}}this.normalSmooth>0&&this.smoothGradients(n,1+this.normalSmooth*2),t.invalidated=!0;let i=t.build();return t.setDrawRange(0,i),t.computeBoundingSphere(),i}};function zn(e){let t=0;for(let n=0;n<e.length;n++){let r=(n+1)%e.length;t+=e[n].x*e[r].y-e[r].x*e[n].y}return .5*t}function Bn(e){let t=1/0,n=-1/0,r=1/0,i=-1/0;for(let a of e)a.x<t&&(t=a.x),a.x>n&&(n=a.x),a.y<r&&(r=a.y),a.y>i&&(i=a.y);return{minX:t,maxX:n,minY:r,maxY:i}}function Vn(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let o=n[i],s=n[a];o.y>t!=s.y>t&&e<(s.x-o.x)*(t-o.y)/(s.y-o.y)+o.x&&(r=!r)}return r}function Hn(e){let t=0,n=e.length;for(let r=0;r<n;r++){let i=e[r],a=e[(r+1)%n],o=e[(r+2)%n],s=(a.x-i.x)*(o.y-a.y)-(a.y-i.y)*(o.x-a.x);if(Math.abs(s)<1e-12)continue;let c=s>0?1:-1;if(t===0)t=c;else if(c!==t)return!1}return!0}function Un(e){let t=[],n=[];for(let r of e){if(r.length<3)continue;let e=zn(r);if(Math.abs(e)<1e-12)continue;let i={points:r,area:Math.abs(e),bounds:Bn(r)};e<0?t.push(i):n.push(i)}let r=t.map(e=>({outer:e.points,holes:[]}));for(let e of n){let n=-1,i=1/0;for(let r=0;r<t.length;r++){let a=t[r],o=e.points[0];a.area<i&&Vn(o.x,o.y,a.points)&&(n=r,i=a.area)}n>=0&&r[n].holes.push(e.points)}return r}function Wn(e,t,n){for(let r=0;r<e.length;r++){let i=e[r],a=e[(r+1)%e.length];for(let o=0;o<t.length;o++){if(t[o]!==a||t[(o+1)%t.length]!==i)continue;let s=[];for(let t=0;t<=r;t++)s.push(e[t]);for(let e=2;e<t.length;e++)s.push(t[(o+e)%t.length]);for(let t=r+1;t<e.length;t++)s.push(e[t]);return s.length>n||!Hn(s)?null:s}}return null}function Gn(e,t){let n=e.map(e=>e.slice()),r=!0;for(;r;){r=!1;for(let e=0;e<n.length;e++)if(n[e])for(let i=e+1;i<n.length;i++){if(!n[i])continue;let a=Wn(n[e],n[i],t);a&&(n[e]=a,n[i]=null,r=!0)}}return n.filter(Boolean)}function Kn(e,t={}){let n=t.merge!==!1,r=t.maxVerts??10,i=Un(e.contours),a=[];for(let e of i){let t=e.outer.map(e=>new U(e.x,e.y)),i=e.holes.map(e=>e.map(e=>new U(e.x,e.y))),o=ve.triangulateShape(t,i),s=t.concat(...i),c=o.map(e=>[s[e[0]],s[e[1]],s[e[2]]]),l=n?Gn(c,r):c;for(let e of l)e.length>=3&&a.push(e)}return a}var qn={capHeight:1.4,depth:.32,round:1,edge:`round`,curveSteps:10,resolution:72,lineSpacing:1.15,matchWidth:!0,matchDepth:!1,recenter:!0,colliderSteps:2,normalSmooth:0,fit:.92};function Jn(e,t){let n=[],r=0,i=null,a=1/0,o=-1/0;for(let s of t){let t=e.charToGlyph(s);if(i&&(r+=e.getKerningValue(i,t)),t.index>0&&s!==` `){let e=t.getBoundingBox();isFinite(e.x1)&&e.x2>e.x1&&(a=Math.min(a,r+e.x1),o=Math.max(o,r+e.x2)),n.push({char:s,pen:r})}r+=t.advanceWidth,i=t}return isFinite(a)||(a=0,o=0),{glyphs:n,width:r,inkWidth:o-a,inkCenter:.5*(a+o)}}var Yn=null;function Xn(e){return Yn&&Yn.geometry.size===e||(Yn=new Rn(e)),Yn}function Zn(e,t,n,r,i){let a=new Map,o=[],s=0,c=0;for(let l=0;l<t.length;l++){let u=t[l],d=r.matchWidth&&u.inkWidth>0?n/u.inkWidth:1;l>0&&(c-=r.lineSpacing*r.capHeight*d);let f=r.matchDepth&&d>0?r.depth/d:r.depth;for(let t of u.glyphs){let n=`${t.char}:${f.toFixed(6)}`,p=a.get(n);if(!p){let o=new Et(e,t.char,{capHeight:r.capHeight,curveSteps:r.curveSteps}),c=.5*f,l=o.roundLimit(c),u=r.matchDepth?Math.min(1,r.round*o.roundLimit(.5*r.depth)/(d*(l||1))):r.round,m=o.extruded(c,u,r.edge),h=i.updateExtruded((e,t,n)=>o.distanceGradient(e,t,n),m);p={profile:o,pieces:Kn(new Et(e,t.char,{capHeight:r.capHeight,curveSteps:Math.max(2,Math.round(r.colliderSteps))}),{merge:!0}),radius:l*u,count:h,pos:i.geometry.attributes.position.array.slice(0,h*3),nrm:i.geometry.attributes.normal.array.slice(0,h*3),thk:i.geometry.attributes.thickness.array.slice(0,h)},a.set(n,p),s++}let m=p.profile,h=(t.pen-m.offsetX-u.inkCenter)*d*m.unitScale,g=c+.5*r.capHeight*d,_=p.count,v=new Float32Array(_*3),y=new Float32Array(_*3),b=new Float32Array(_);for(let e=0;e<_;e++)b[e]=p.thk[e]*d;for(let e=0;e<_*3;e+=3)v[e]=p.pos[e]*d+h,v[e+1]=p.pos[e+1]*d+g,v[e+2]=p.pos[e+2]*d,y[e]=p.nrm[e],y[e+1]=p.nrm[e+1],y[e+2]=p.nrm[e+2];o.push({char:t.char,line:l,pos:v,nrm:y,thk:b,count:_,scale:d,round:p.radius*d,pieces:p.pieces,tx:h,ty:g,halfDepth:.5*f*d})}}return{chunks:o,meshed:s}}function Qn(e,t){let n=1/0,r=-1/0,i=1/0,a=-1/0;for(let t of e)for(let e=0;e<t.pos.length;e+=3)t.pos[e]<n&&(n=t.pos[e]),t.pos[e]>r&&(r=t.pos[e]),t.pos[e+1]<i&&(i=t.pos[e+1]),t.pos[e+1]>a&&(a=t.pos[e+1]);let o=Math.max(r-n,a-i);return{cx:.5*(n+r),cy:.5*(i+a),k:o>0?2*t/o:1}}function $n(e,t,n,r,i){let a=[];for(let o of e){let e=0,s=0,c=0,l=0;for(let i=0;i<o.pos.length;i+=3)o.pos[i]=(o.pos[i]-t)*r,o.pos[i+1]=(o.pos[i+1]-n)*r,o.pos[i+2]*=r,e+=o.pos[i],s+=o.pos[i+1],c+=o.pos[i+2],l++;let u=e/l,d=s/l,f=c/l;if(i)for(let e=0;e<o.pos.length;e+=3)o.pos[e]-=u,o.pos[e+1]-=d,o.pos[e+2]-=f;for(let e=0;e<o.thk.length;e++)o.thk[e]*=r;let p=new he;p.setAttribute(`position`,new A(o.pos,3)),p.setAttribute(`normal`,new A(o.nrm,3)),p.setAttribute(`thickness`,new A(o.thk,1)),p.computeBoundingSphere();let m=+!!i,h=o.pieces.map(e=>e.map(e=>({x:(e.x*o.scale+o.tx-t)*r-u*m,y:(e.y*o.scale+o.ty-n)*r-d*m}))),g=0;for(let e of h){let t=0;for(let n=0;n<e.length;n++){let r=(n+1)%e.length;t+=e[n].x*e[r].y-e[r].x*e[n].y}g+=Math.abs(t)*.5}a.push({char:o.char,line:o.line,scale:o.scale,round:o.round,pieces:h,halfDepth:o.halfDepth*r,volume:g*2*o.halfDepth*r,geometry:p,triangles:o.count/3,center:[u,d,f]})}return a}function er(e,t,n={}){let r={...qn,...n},i=Xn(Math.round(r.resolution));i.normalSmooth=r.normalSmooth??0;let a=t.map(t=>Jn(e,t)),o=Math.max(...a.map(e=>e.inkWidth)),{chunks:s,meshed:c}=Zn(e,a,o,r,i),{cx:l,cy:u,k:d}=Qn(s,r.fit);return{letters:$n(s,l,u,d,r.recenter),meshed:c,lineWidths:a.map(e=>e.inkWidth),lineScales:a.map(e=>r.matchWidth&&e.inkWidth>0?o/e.inkWidth:1),fitScale:d}}function tr(e){let{renderer:t,camera:n,scene:r,group:i,physics:a,font:o,params:s}=e,{revision:c,rebuild:l,statBuild:u,tint:d,bgLight:f}=e,p=new we,m=null,h=[],g=[],_=-1,v=0,y=[];function b(e){i.remove(e),e.geometry.dispose(),e.material.dispose()}function x(e){e.albedo.dispose(),e.normal.fbo.dispose(),e.normal.shader.dispose()}function S(e){let n=g[e];if(n)return n;let r=Dt(512,512,{wrapS:se,wrapT:se,depthBuffer:!1,minFilter:ee});r.texture.generateMipmaps=!0,r.texture.anisotropy=t.capabilities.getMaxAnisotropy();let i=En(t,r.texture);return i.setSize(512,512),i.fbo.texture.wrapS=i.fbo.texture.wrapT=se,i.fbo.texture.minFilter=ee,i.fbo.texture.generateMipmaps=!0,i.fbo.texture.anisotropy=t.capabilities.getMaxAnisotropy(),n={albedo:r,normal:i},g[e]=n,n}Ke(()=>{l(),performance.now(),v=s.depth.peek();let e=er(o,[s.line1.peek(),s.line2.peek()],{capHeight:s.capHeight.peek(),depth:v,round:s.round.peek(),edge:s.edge.peek(),curveSteps:Math.round(s.curveSteps.peek()),resolution:Math.round(s.resolution.peek()),lineSpacing:s.lineSpacing.peek(),matchWidth:s.matchWidth.peek(),matchDepth:s.matchDepth.peek(),normalSmooth:s.normalSmooth.peek()});for(let e of h)b(e);h.length=0,a.dispose();let t=mt(r),u=0;for(let r of e.letters){let a=new ue(r.geometry,an(n));a.userData.char=r.char,a.userData.line=r.line,a.userData.home=r.center,a.userData.texScale=1/(r.scale*e.fitScale),a.position.set(r.center[0],r.center[1],r.center[2]),a.userData.pieces=r.pieces,a.userData.halfDepth=r.halfDepth,a.userData.bodyRadius=r.geometry.boundingSphere?r.geometry.boundingSphere.radius:.1,a.userData.volume=Math.max(r.volume,1e-6),a.updateMatrixWorld(!0),a.material.uniforms.previousModelViewMatrix.value.multiplyMatrices(n.matrixWorldInverse,a.matrixWorld),a.material.syncLights(t),m&&(a.material.envMap=m),i.add(a),h.push(a),u+=r.triangles}let f=1e-6;for(let e of h)f=Math.max(f,e.userData.volume);let p=s.massVariation.peek();for(let e of h){let t=e.userData.volume/f;e.userData.volumeRatio=t;let n=a.makeShape(e.userData.pieces,e.userData.halfDepth,1);a.addBody(e,n,t**+p)}_=p,d.hue=NaN,c.set(c.peek()+1)});let C=new jn(t);Ke(()=>{c();let e={density:s.stampDensity(),size:s.stampSize(),opacity:s.stampOpacity()},t=Math.round(s.seed());for(;g.length>h.length;)x(g.pop());performance.now();let n=0;for(let r=0;r<h.length;r++){let i=h[r],a=S(r),s=xn(o,i.userData.char);n+=C.paint(a.albedo,s,t+r*2654435761,e),a.normal.render();let c=i.material.uniforms;c.normalMap.value=a.normal.fbo.texture,c.hasNormalMap.value=!0,c.roughnessMap.value=a.albedo.texture}});function w(e){let t=s.hueSpread(),r=s.saturation(),i=s.lightness(),a=Math.max(h.length,1),o=s.wireframe(),c=s.roughness(),l=s.stampRoughness(),u=s.metalness(),m=s.texScale(),g=s.blendSharpness(),_=s.normalStrength(),v=s.specularAA(),y=s.envMapIntensity(),b=s.sss(),x=s.sssPower(),S=s.sssDistortion(),C=s.sssDensity(),w=s.rim(),T=s.rimPower();p.setFromMatrix4(n.matrixWorld);let E=e!==d.hue||t!==d.spread||r!==d.sat||i!==d.light||a!==d.count;E&&(d.hue=e,d.spread=t,d.sat=r,d.light=i,d.count=a);for(let n=0;n<h.length;n++){let s=h[n];s.material.wireframe!==o&&(s.material.wireframe=o);let d=s.material.uniforms;E&&(d.color.value.setHSL((e+t*n/a)%1,r,i),d.sssColor.value.setHSL((e+.04)%1,.85,.6)),d.roughness.value=c,d.hasRoughnessMap.value=l!==0,d.roughnessScale.value=l,d.metalness.value=u,d.texScale.value=m*s.userData.texScale,d.blendSharpness.value=g,d.normalScale.value.setScalar(_),d.specularAA.value=v,d.envMapIntensity.value=y,d.sssStrength.value=b,d.sssPower.value=x,d.sssDistortion.value=S,d.sssDensity.value=C,d.rimColor.value.copy(f),d.rimStrength.value=w,d.rimPower.value=T,d.viewMatrixInverse.value.copy(p)}}function T(e){if(e!==_&&h.length){y.length=0;for(let t of h)y.push(t.userData.volumeRatio**+e);a.setMasses(y),_=e}}function E(e){m=e;for(let t of h)t.material.envMap=e}return{letters:h,get depth(){return v},updateMaterials:w,syncMasses:T,setEnvMap:E}}var nr={seed:1337,hue:.05,stampDensity:.58,stampOpacity:1,stampRoughness:.5,stampSize:[.36,.36],texScale:1,blendSharpness:4,normalStrength:.2,roughness:.65,metalness:.44,resolution:72,pixelRatio:2,line1:`THREE.JS`,line2:`CONF`,lineSpacing:1.15,matchWidth:!0,matchDepth:!0,wireframe:!1,physics:!0,returnHome:8,returnSpin:.77,idle:.3,attract:25,attractSpin:.1,attractBurst:2.5,cluster:5,clusterRadius:.16,clusterSettle:.5,hoverStrength:.12,tilt:.6,tiltShake:1,hoverRadius:.35,holdPull:14,holdRadius:.6,clickStrength:40,clickRadius:.5,clickSpin:1,cursorLight:!0,cursorLightIntensity:6,cursorLightRange:8,cursorLightOffset:.025,lightPhysics:!0,lightMass:.4,lightFollow:60,keyColor:`#c237c7`,keyIntensity:3,backlight:1,skyColor:`#b8ba79`,groundColor:`#da1325`,skyIntensity:2,rim:1.2,rimPower:2,cursorLightColor:`#ec3b06`,cursorShadow:1,cursorShadowSteps:12,cursorShadowThickness:1.9,cursorShadowSoftness:.11,cursorShadowRays:5,debugView:`beauty`,showStats:!0,debugColliders:!1,debugVelocity:!1,debugSpin:!1,debugForces:!1,debugContacts:!1,debugHome:!1,debugVectorScale:.25,sound:!0,volume:1,swishLevel:1,spinLevel:1,impactLevel:1,soundTone:1,pauseFade:.35,spatial:.89,doppler:1,hrtf:!1,reverb:.5,reverbSize:3.5,lightSphere:1,drone:1,droneTone:1,impactDecay:.7,impactPitch:1.6,massVariation:.6,damping:.05,bounce:.35,pitchBySize:.6,falloff:`soft`,clickBuildup:1.17,buildupDecay:1.6,shutter:.5,blurSamples:16,maxBlur:.06,bloom:.4,bloomRadius:.5,bloomThreshold:0,chromatic:12,vignette:.35,dither:1,fxaa:1,specularAA:1,fogDensity:.02,sss:.6,sssPower:3,sssDistortion:.35,sssDensity:14,envMapIntensity:1,exposure:1,hueSpread:1,saturation:.7,lightness:.5,aoRadius:20,aoStrength:1.22,aoBias:.05,shadowStrength:.66,shadowRadius:3,shadowBias:.001,capHeight:1.4,depth:.6,round:1,normalSmooth:.5,edge:`round`,curveSteps:10},rr={low:{pixelRatio:1,resolution:48,curveSteps:4,normalSmooth:0,cursorShadow:0,cursorShadowRays:1,cursorShadowSteps:6,shutter:0,blurSamples:4,bloom:0,chromatic:0,hrtf:!1},medium:{pixelRatio:1.5,resolution:56,curveSteps:6,normalSmooth:.5,cursorShadow:1,cursorShadowRays:3,cursorShadowSteps:8,shutter:.5,blurSamples:8,bloom:.4,chromatic:0,hrtf:!1},high:{pixelRatio:2,resolution:72,curveSteps:10,normalSmooth:.5,cursorShadow:1,cursorShadowRays:5,cursorShadowSteps:12,shutter:.5,blurSamples:16,bloom:.4,chromatic:12,hrtf:!1},ultra:{pixelRatio:2,resolution:128,curveSteps:14,normalSmooth:.5,cursorShadow:1,cursorShadowRays:8,cursorShadowSteps:20,shutter:.5,blurSamples:32,bloom:.5,chromatic:12,hrtf:!0}},ir={sunrise:{hue:.05,hueSpread:1,saturation:.7,lightness:.5,roughness:.65,metalness:.44,envMapIntensity:1,sss:.6,sssPower:3,sssDistortion:.35,sssDensity:14,stampDensity:.58,stampSize:[.36,.36],stampRoughness:.5,stampOpacity:1,texScale:1,normalStrength:.2,keyColor:`#ffffff`,keyIntensity:3,backlight:1,skyColor:`#3385ff`,groundColor:`#080076`,skyIntensity:2,rim:1.2,rimPower:2,cursorLightColor:`#e04f00`,cursorLightIntensity:6,cursorLightRange:8,cursorLightOffset:.025,cursorShadowSoftness:.11,bloom:.4,bloomRadius:.5,bloomThreshold:0,chromatic:12,vignette:.35,fogDensity:.02,exposure:1},noir:{hue:0,hueSpread:0,saturation:0,lightness:.55,roughness:.35,metalness:.1,envMapIntensity:.4,sss:0,sssPower:3,sssDistortion:.35,sssDensity:14,stampDensity:.9,stampSize:[.2,.5],stampRoughness:.8,stampOpacity:1,texScale:1.4,normalStrength:.3,keyColor:`#ffffff`,keyIntensity:6,backlight:.35,skyColor:`#040406`,groundColor:`#000000`,skyIntensity:.5,rim:.5,rimPower:4,cursorLightColor:`#cfd6e6`,cursorLightIntensity:9,cursorLightRange:5,cursorLightOffset:.025,cursorShadowSoftness:0,bloom:.15,bloomRadius:.35,bloomThreshold:0,chromatic:0,vignette:.8,fogDensity:.03,exposure:1.05},neon:{hue:.78,hueSpread:.45,saturation:1,lightness:.55,roughness:.25,metalness:.7,envMapIntensity:1.6,sss:1.6,sssPower:2,sssDistortion:.6,sssDensity:8,stampDensity:.45,stampSize:[.5,.5],stampRoughness:-.6,stampOpacity:1,texScale:.8,normalStrength:.28,keyColor:`#3a5cff`,keyIntensity:2,backlight:1,skyColor:`#02000b`,groundColor:`#000001`,skyIntensity:1.2,rim:3.2,rimPower:1.6,cursorLightColor:`#ff1e8c`,cursorLightIntensity:14,cursorLightRange:6,cursorLightOffset:.025,cursorShadowSoftness:.11,bloom:1.1,bloomRadius:.85,bloomThreshold:0,chromatic:34,vignette:.55,fogDensity:.028,exposure:1},candy:{hue:.92,hueSpread:.8,saturation:.72,lightness:.58,roughness:.5,metalness:0,envMapIntensity:.7,sss:1.3,sssPower:1.8,sssDistortion:.6,sssDensity:12,stampDensity:.7,stampSize:[.25,.45],stampRoughness:.3,stampOpacity:.8,texScale:1.2,normalStrength:.22,keyColor:`#fff3e0`,keyIntensity:2.4,backlight:.8,skyColor:`#ffb1d6`,groundColor:`#32a6ff`,skyIntensity:1.9,rim:1.6,rimPower:2.5,cursorLightColor:`#ffd166`,cursorLightIntensity:5,cursorLightRange:8,cursorLightOffset:.025,cursorShadowSoftness:.11,bloom:.55,bloomRadius:.65,bloomThreshold:.6,chromatic:6,vignette:.3,fogDensity:.014,exposure:1},chrome:{hue:.55,hueSpread:.06,saturation:.1,lightness:.6,roughness:.08,metalness:1,envMapIntensity:2.4,sss:0,sssPower:3,sssDistortion:.35,sssDensity:14,stampDensity:.3,stampSize:[.6,.6],stampRoughness:.35,stampOpacity:.6,texScale:.7,normalStrength:.1,keyColor:`#ffffff`,keyIntensity:4,backlight:.6,skyColor:`#58779a`,groundColor:`#030408`,skyIntensity:2.4,rim:.8,rimPower:3,cursorLightColor:`#ffffff`,cursorLightIntensity:8,cursorLightRange:7,cursorLightOffset:.025,cursorShadowSoftness:.11,bloom:.6,bloomRadius:.4,bloomThreshold:.75,chromatic:10,vignette:.3,fogDensity:.018,exposure:1},clay:{hue:.04,hueSpread:.12,saturation:.45,lightness:.5,roughness:.95,metalness:0,envMapIntensity:.5,sss:.3,sssPower:4,sssDistortion:.25,sssDensity:20,stampDensity:1.3,stampSize:[.18,.55],stampRoughness:.15,stampOpacity:1,texScale:1.6,normalStrength:.5,keyColor:`#ffe6c9`,keyIntensity:3.4,backlight:.5,skyColor:`#957c5f`,groundColor:`#110905`,skyIntensity:1.8,rim:.6,rimPower:3,cursorLightColor:`#ff9d4d`,cursorLightIntensity:5,cursorLightRange:7,cursorLightOffset:.025,cursorShadowSoftness:.11,bloom:.2,bloomRadius:.4,bloomThreshold:0,chromatic:4,vignette:.4,fogDensity:.022,exposure:1},mellow:{hue:.05,hueSpread:1,saturation:.7,lightness:.5,roughness:.65,metalness:.44,envMapIntensity:1,sss:.6,sssPower:3,sssDistortion:.35,sssDensity:14,stampDensity:.58,stampSize:[.36,.36],stampRoughness:.5,stampOpacity:1,texScale:1,normalStrength:.2,keyColor:`#c237c7`,keyIntensity:3,backlight:1,skyColor:`#b8ba79`,groundColor:`#da1325`,skyIntensity:2,rim:1.2,rimPower:2,cursorLightColor:`#ec3b06`,cursorLightIntensity:6,cursorLightRange:8,cursorLightOffset:.025,cursorShadowSoftness:.11,bloom:.4,bloomRadius:.5,bloomThreshold:0,chromatic:12,vignette:.35,fogDensity:.02,exposure:1},moss:{hue:.2,hueSpread:.22,saturation:.7,lightness:.38,roughness:.8,metalness:.05,envMapIntensity:.6,sss:.9,sssPower:2.5,sssDistortion:.5,sssDensity:10,stampDensity:.85,stampSize:[.15,.65],stampRoughness:.4,stampOpacity:.9,texScale:1.3,normalStrength:.32,keyColor:`#fff4d0`,keyIntensity:2.6,backlight:.7,skyColor:`#569532`,groundColor:`#010502`,skyIntensity:1.1,rim:1.4,rimPower:2.2,cursorLightColor:`#ffd45e`,cursorLightIntensity:6,cursorLightRange:7,cursorLightOffset:.025,cursorShadowSoftness:.11,bloom:.4,bloomRadius:.55,bloomThreshold:.4,chromatic:8,vignette:.55,fogDensity:.022,exposure:.92},autumn:{hue:.98,hueSpread:.22,saturation:.8,lightness:.42,roughness:.72,metalness:.1,envMapIntensity:.8,sss:1.1,sssPower:2,sssDistortion:.55,sssDensity:9,stampDensity:1,stampSize:[.14,.7],stampRoughness:.35,stampOpacity:.95,texScale:1.45,normalStrength:.38,keyColor:`#ffd9a0`,keyIntensity:2.8,backlight:.9,skyColor:`#b1460f`,groundColor:`#060100`,skyIntensity:1.05,rim:2,rimPower:2,cursorLightColor:`#ff7a1c`,cursorLightIntensity:7,cursorLightRange:7,cursorLightOffset:.025,cursorShadowSoftness:.11,bloom:.45,bloomRadius:.7,bloomThreshold:.7,chromatic:10,vignette:.52,fogDensity:.024,exposure:.94}},ar={settled:{damping:.05,bounce:.35,massVariation:.6,returnHome:8,returnSpin:.77,idle:.3,hoverStrength:.12,hoverRadius:.35,holdPull:14,holdRadius:.6,clickStrength:40,clickRadius:.5,clickSpin:1,falloff:`soft`,clickBuildup:1.17,buildupDecay:1.6,cluster:5,clusterRadius:.16,clusterSettle:.5},rubber:{damping:.02,bounce:.95,massVariation:.75,returnHome:6,returnSpin:1.2,idle:.35,hoverStrength:.2,hoverRadius:.4,holdPull:12,holdRadius:.7,clickStrength:30,clickRadius:.7,clickSpin:1.4,falloff:`soft`,clickBuildup:1.3,buildupDecay:1.4,cluster:2.5,clusterRadius:.3,clusterSettle:.7},syrup:{damping:.55,bounce:.02,massVariation:.35,returnHome:3,returnSpin:.4,idle:.15,hoverStrength:.08,hoverRadius:.5,holdPull:18,holdRadius:.5,clickStrength:22,clickRadius:.6,clickSpin:.4,falloff:`soft`,clickBuildup:1,buildupDecay:2.4,cluster:3,clusterRadius:.25,clusterSettle:.3},zippy:{damping:.01,bounce:.6,massVariation:.9,returnHome:1.2,returnSpin:.5,idle:.5,hoverStrength:.25,hoverRadius:.3,holdPull:20,holdRadius:.4,clickStrength:40,clickRadius:2,clickSpin:3,falloff:`point`,clickBuildup:2,buildupDecay:.8,cluster:.5,clusterRadius:.5,clusterSettle:1.2},swarm:{damping:.3,bounce:.15,massVariation:.4,returnHome:2.5,returnSpin:1.5,idle:.6,hoverStrength:-.35,hoverRadius:.8,holdPull:40,holdRadius:.05,clickStrength:18,clickRadius:.4,clickSpin:2,falloff:`sharp`,clickBuildup:1,buildupDecay:2,cluster:5,clusterRadius:.08,clusterSettle:.2},stiff:{damping:.4,bounce:.1,massVariation:.2,returnHome:8,returnSpin:3,idle:0,hoverStrength:.06,hoverRadius:.25,holdPull:10,holdRadius:.8,clickStrength:12,clickRadius:.35,clickSpin:.3,falloff:`sharp`,clickBuildup:1,buildupDecay:3,cluster:1,clusterRadius:.2,clusterSettle:.8}},or=35,sr=[`low`,`medium`,`high`,`ultra`],cr=null;function lr(e){return cr||(cr=new Promise((t,n)=>{let r=()=>window.Ammo({locateFile:t=>e+t}).then(t,n);if(typeof window.Ammo==`function`)return r();let i=document.createElement(`script`);i.src=e+`ammo.wasm.js`,i.onload=r,i.onerror=()=>n(Error(`could not load ammo`)),document.head.appendChild(i)}),cr)}function ur(e){return(e*(e+.0245786)-90537e-9)/(e*(.983729*e+.432951)+.238081)}function dr(e,t){let n=e[0]*t/.6,r=e[1]*t/.6,i=e[2]*t/.6,a=ur(.59719*n+.35458*r+.04823*i),o=ur(.076*n+.90834*r+.01566*i),s=ur(.0284*n+.13383*r+.83777*i);return[1.60475*a-.53108*o-.07367*s,-.10208*a+1.10813*o-.00605*s,-.00327*a-.07276*o+1.07602*s]}function fr(e,t){let n=new z(e),r=[n.r,n.g,n.b],i=[...r];for(let e=0;e<60;e++){let e=dr(i,t);for(let t=0;t<3;t++)i[t]*=r[t]/Math.max(e[t],1e-4)}return new z().setRGB(i[0],i[1],i[2])}async function pr(e,t){let n=[],r=!1,i=(e,t,r)=>{e.addEventListener(t,r),n.push(()=>e.removeEventListener(t,r))},a=1,o=!0,s=1.4,c=-1,l={w:1.84,h:1,x:0},u=2,d=new T({alpha:!0,preserveDrawingBuffer:!0});d.setPixelRatio(Math.min(window.devicePixelRatio,u)),d.outputColorSpace=ae;let f=d.domElement;f.setAttribute(`aria-hidden`,`true`),e.appendChild(f);let p=new _e(or,1,.1,100),m=[];function h(e){let t=Math.max(e,.5);t!==u&&(u=t,d.setPixelRatio(Math.min(window.devicePixelRatio,t)),_())}function g(e){m.push(e),_()}function _(){let t=Math.max(e.clientWidth,2),n=Math.max(e.clientHeight,2);d.setSize(t,n);for(let e of m)e(t,n);if(p.aspect=t/n,t<n){let e=2*Math.atan(Math.tan(or*Math.PI/180/2)*1),t=2*Math.atan(Math.tan(e/2)/p.aspect);p.fov=180/Math.PI*t}else p.fov=or;p.updateProjectionMatrix(),o=!0}let v=new ResizeObserver(()=>_());v.observe(e),n.push(()=>v.disconnect());let y=!0,b=Xe(0,1e3),x=new z,S=new z,C=new z,w=new z,E=dt({...nr,...rr[t.quality],...ir[t.look],...ar[t.feel],...t.stage,line1:t.line1,line2:t.line2}),D=t.ground?fr(t.ground,E.exposure.peek()):null;function O(e){let n=rr[e];n&&(qe(()=>{for(let[e,r]of Object.entries({...n,...t.stage}))E[e].set(r)}),k())}function k(){De.set(De.peek()+1)}let A={hue:NaN,spread:NaN,sat:NaN,light:NaN,count:0},M=new fe,N=new Se;M.add(N);let P=new oe(16777215,3);P.position.set(3,6,3),M.add(P);let F=new W(3,6,3).normalize(),I=new W,ee=new W,te=new W,re=new W(0,1,0),L=new ie(16777215,0,4,2);L.position.fromArray(t.rest),M.add(L);let R=new ue(new be(1,32,24),rn(p,new z().setScalar(6)));R.frustumCulled=!1,R.layers.set(1),p.layers.enable(1),M.add(R);let se=.06,B={position:new W,quaternion:new ce},V=new W,H=null,de=1/240,pe=1/30,me=0,he=0,ge=new W(0,1,0),ve=new W(0,1,0),ye=new W,xe=new W,Ce=new W,we=new le(16777215,16777215,2);we.position.set(0,1,0),M.add(we);let[Te,G]=await Promise.all([Ct(t.assets+t.font),lr(t.assets)]);if(r)return d.dispose(),null;let K=new en(G),Ee=He(0),De=He(0);N.scale.setScalar(1.4);let Oe=tr({renderer:d,camera:p,scene:M,group:N,physics:K,font:Te,params:E,revision:Ee,rebuild:De,tint:A,bgLight:S}),q=Oe.letters;n.push(Ke(()=>{Ee(),P.color.set(E.keyColor()),P.intensity=E.keyIntensity(),we.color.set(E.skyColor()),we.groundColor.set(E.groundColor()),we.intensity=E.skyIntensity();let e=mt(M);for(let t of q)t.material.syncLights(e)}));let J=new Qt,Y=J.shader.uniforms,X=J.blurShader.uniforms;J.setLight(P.position.x,P.position.y,P.position.z);let ke=new W,Ae=new W,je=new W,Me=0;function Ne(){let e=N.scale.x||1;if(!q.length)return;let t=1/0,n=-1/0,r=1/0,i=-1/0,a=1/0,o=-1/0;for(let s of q){let c=s.userData.bodyRadius*e,l=s.position.x*e+N.position.x,u=s.position.y*e+N.position.y,d=s.position.z*e+N.position.z;t=Math.min(t,l-c),n=Math.max(n,l+c),r=Math.min(r,u-c),i=Math.max(i,u+c),a=Math.min(a,d-c),o=Math.max(o,d+c)}ke.set(.5*(t+n),.5*(r+i),.5*(a+o));let s=.5*Math.sqrt((n-t)*(n-t)+(i-r)*(i-r)+(o-a)*(o-a));J.fitShadow(ke,s*1.05);let c=p.position.distanceTo(ke);J.shader.uniforms.depthRange.value.set(Math.max(p.near,c-s),c+s)}g((e,t)=>J.setSize(e,t,d.getPixelRatio())),p.position.fromArray(t.camera),p.lookAt(0,0,0);let Pe=!1;ft(t.assets+t.env,d).then(e=>{r||Oe.setEnvMap(e),Pe=!0},()=>{Pe=!0});let Fe=E.hue.peek(),Ie=Fe;function Le(e){let t=ar[e];t&&qe(()=>{for(let[e,n]of Object.entries(t))E[e].set(n)})}let Re=new U,ze=new ne,Be=new j,Ve=new W,Ue=new W,We=new W,Ge=!1,Je=new W,Ye=new W;function Ze(e,t,n,r){K.burst(e,t,n,E.clickRadius(),E.falloff(),E.clickSpin()),he+=r}let Qe=!1,$e=!1;function et(e){return e.target===f}function tt(e){let t=f.getBoundingClientRect();Re.x=(e.clientX-t.left)/t.width*2-1,Re.y=-((e.clientY-t.top)/t.height)*2+1}function nt(){return p.getWorldDirection(We),Be.setFromNormalAndCoplanarPoint(We,N.position),ze.setFromCamera(Re,p),ze.ray.intersectPlane(Be,Ve)?(Ae.copy(Ve),Ve.sub(N.position).multiplyScalar(1/(N.scale.x||1)),!0):!1}i(window,`pointermove`,e=>{tt(e),Qe=et(e),Qe&&(_t=performance.now())}),i(window,`pointerdown`,e=>{$e=!et(e),$e?(Ge=!1,Qe=!1):(tt(e),Ge=!0,_t=performance.now())}),i(window,`pointerup`,e=>{e.pointerType!==`mouse`&&(Qe=!1),$e?($e=!1,Ge=!1):(Ge&&y&&E.physics()&&nt()&&(Ue.copy(ze.ray.direction),Me=Math.min(Me+1,4),Ze(Ve,Ue,E.clickStrength()*(1+(Me-1)*E.clickBuildup()),14)),Ge=!1)}),i(document,`pointerleave`,()=>{Qe=!1}),i(window,`pointercancel`,()=>{$e=!1,Ge=!1});function rt(e){nt()&&(Ue.copy(ze.ray.direction).multiplyScalar(.25),K.push(Ve,Ue,E.hoverStrength()*e*60,E.hoverRadius(),E.falloff()))}d.info.autoReset=!1;function it(){if(!(E.lightPhysics()&&E.cursorLight()&&E.physics()&&y)){H&&=(K.remove(H),null);return}if(H&&K.bodies.includes(H))return;B.position.copy(L.position).sub(N.position).multiplyScalar(1/(N.scale.x||1));let e=K.makeSphere(se/(N.scale.x||1));H=K.addBody(B,e,E.lightMass(),!0)}function at(e){if(it(),E.physics()&&y){Oe.syncMasses(E.massVariation());let n=Ge&&!$e;if(K.configure({homeStrength:n?0:E.returnHome(),homeTorque:E.returnSpin(),idleStrength:E.idle(),clusterStrength:E.cluster(),clusterRadius:E.clusterRadius(),clusterSettle:E.clusterSettle(),damping:E.damping(),bounce:E.bounce()}),n?(je.copy(L.position).sub(N.position).multiplyScalar(1/(N.scale.x||1)),K.pull(je,E.holdPull(),E.holdRadius())):Qe&&rt(e),H&&K.setMass(H,E.lightMass()),H&&nt()){if(Qe||n)V.copy(Ae).addScaledVector(ze.ray.direction,-E.cursorLightOffset());else{let e=N.scale.x||1;if(a>.7)V.set(t.rest[0]*e,t.rest[1]*e,t.rest[2]);else{let n=p.position.length(),r=(n-t.restBand[2]*p.position.z/n)*Math.tan(p.fov*Math.PI/360)*a;V.set((l.x+t.restBand[0]*l.w)*e,-r-t.restBand[1],t.restBand[2])}V.add(N.position)}V.sub(N.position).multiplyScalar(1/(N.scale.x||1)),K.drive(H,V,E.lightFollow())}K.step(e)}}function ot(e,t){if(R.visible=e,!e){xe.copy(L.position);return}R.position.copy(L.position),ye.subVectors(R.position,xe).divideScalar(Math.max(t,1e-4)),Ce.lerp(ye,1-.65**(t*60)),xe.copy(R.position);let n=Ce.length(),r=1+Math.min(n/6,3),i=1/Math.sqrt(r),a=se*(1+me);n>1e-5&&(ve.copy(Ce).divideScalar(n),R.quaternion.setFromUnitVectors(ge,ve)),R.scale.set(a*i,a*r,a*i)}function st(){let e=E.backlight();I.copy(F),e>0&&(p.getWorldDirection(ee),te.setFromMatrixColumn(p.matrixWorld,0),ee.addScaledVector(re,.55).addScaledVector(te,.35).normalize(),I.lerp(ee,e).normalize()),P.position.copy(I).multiplyScalar(10),J.setLight(I.x,I.y,I.z);for(let e of q)e.material.syncLightValues()}function ct(e){for(let t=y?e:0;t>0;t-=de){let e=Math.min(t,de);he+=(-180*me-14*he)*e,me+=he*e}let t=E.cursorLight();L.intensity=t?E.cursorLightIntensity()*(1+me*2):0,L.distance=E.cursorLightRange(),L.color.set(E.cursorLightColor()),H?L.position.copy(B.position).multiplyScalar(N.scale.x||1).add(N.position):t&&nt()&&L.position.copy(Ae).addScaledVector(ze.ray.direction,-E.cursorLightOffset());for(let e of q)e.material.syncPointLights();ot(t,e),d.setClearColor(x),p.updateMatrixWorld(),st(),Y.pointLightPosition.value.copy(L.position).applyMatrix4(p.matrixWorldInverse),Y.pointShadowStrength.value=t?E.cursorShadow():0,Y.pointShadowSteps.value=Math.round(E.cursorShadowSteps()),Y.pointShadowThickness.value=E.cursorShadowThickness()*Math.max(Oe.depth*(N.scale.x||1),.05),Y.pointShadowSoftness.value=E.cursorShadowSoftness(),Y.pointShadowRays.value=Math.round(E.cursorShadowRays()),Y.backgroundSky.value.copy(D??C),Y.backgroundGround.value.copy(D??w),h(E.pixelRatio()),Y.fogDensity.value=E.fogDensity(),Y.radius.value=E.aoRadius()*d.getPixelRatio(),Y.strength.value=E.aoStrength(),Y.bias.value=E.aoBias(),Y.shadowStrength.value=E.shadowStrength(),Y.shadowRadius.value=E.shadowRadius(),Y.shadowBias.value=E.shadowBias(),X.shutter.value=E.shutter(),X.samples.value=Math.round(E.blurSamples()),X.maxVelocity.value=E.maxBlur(),X.toneMappingExposure.value=E.exposure(),X.bloomStrength.value=E.bloom(),X.bloomRadius.value=E.bloomRadius(),J.bloom.threshold=E.bloomThreshold(),J.aberrationShader.uniforms.aberration.value=E.chromatic(),X.vignette.value=E.vignette(),X.dither.value=E.dither(),J.fxaaShader.uniforms.fxaa.value=E.fxaa(),Y.debugView.value=0,X.debugView.value=0}function lt(){let e=1/0,t=-1/0,n=1/0,r=-1/0;for(let i of q){i.geometry.boundingBox||i.geometry.computeBoundingBox();let a=i.geometry.boundingBox,[o,s]=i.userData.home;e=Math.min(e,o+a.min.x),t=Math.max(t,o+a.max.x),n=Math.min(n,s+a.min.y),r=Math.max(r,s+a.max.y)}isFinite(e)&&(l.w=t-e,l.h=r-n,l.x=.5*(e+t))}function ut(){o=!1;let e=2*p.position.length()*Math.tan(p.fov*Math.PI/360),n=e*p.aspect;s=Math.min(n*t.fill[0]/l.w,e*a*t.fill[1]/l.h,t.maxScale)}let pt=t.feel,ht=t.feel,_t=-1e9,vt=ar[t.feel].clickStrength,yt=[t.line1,t.line2],bt=yt,xt=0,St=0,wt=!1;function Tt(e,t){for(let t of q)Je.copy(t.position),Ye.set(t.position.x+(Math.random()-.5)*.6,t.position.y+(Math.random()-.5)*.6,(Math.random()-.5)*1.2).normalize(),K.burst(Je,Ye,e,.12,E.falloff(),E.clickSpin());he+=t}function Et(){xt=0,r||bt[0]===yt[0]&&bt[1]===yt[1]||(yt=bt,St=performance.now(),Tt(vt*.5,14),xt=window.setTimeout(()=>{xt=0,r||(qe(()=>{E.line1.set(yt[0]),E.line2.set(yt[1])}),wt=!0,k(),bt!==yt&&Dt())},260))}function Dt(){if(xt)return;let e=Math.max(0,1100-(performance.now()-St));xt=window.setTimeout(Et,e)}let Ot=sr.indexOf(t.quality),kt=0,At=0,jt=0,Mt=performance.now(),Nt=!1;function Pt(){jt=requestAnimationFrame(Pt);let e=performance.now(),n=(e-Mt)/1e3;Mt=e,d.info.reset();let r=Math.min(n,pe*8);Me*=Math.exp(-r/E.buildupDecay()),c!==Ee.peek()&&(c=Ee.peek(),lt(),o=!0,wt&&(wt=!1,Tt(vt*.14,0)));let i=Qe||Ge||e-_t<t.linger?pt:t.restFeel;i!==ht&&(ht=i,Le(i)),o&&ut();let a=N.scale.x+(s-N.scale.x)*(1-Math.exp(-r*7));N.scale.setScalar(Nt?a:s);for(let e=r;e>1e-4;e-=pe)at(Math.min(e,pe));let l=Fe+(Ie-Fe)*gt.OutCubic(b());C.set(E.skyColor()),w.set(E.groundColor()),x.copy(w).lerp(C,.5),S.copy(x),Oe.updateMaterials(l),ct(r),Ne(),J.render(d,M,p),Pe&&q.length&&!Nt&&(Nt=!0,t.onReady?.()),Nt&&Ot>0&&kt<24&&(kt++,kt>4&&n>.05&&At++,kt===24&&(At>12&&(Ot--,O(sr[Ot]),kt=0),At=0));for(let e of q)e.material.uniforms.previousModelViewMatrix.value.multiplyMatrices(p.matrixWorldInverse,e.matrixWorld);R.material.uniforms.previousModelViewMatrix.value.multiplyMatrices(p.matrixWorldInverse,R.matrixWorld)}function Ft(e){e!==y&&(y=e,cancelAnimationFrame(jt),y&&!r&&(Mt=performance.now(),jt=requestAnimationFrame(Pt)))}return i(document,`visibilitychange`,()=>Ft(!document.hidden)),jt=requestAnimationFrame(Pt),{setWords(e,t){bt=[e,t],Dt()},setFrame(e){a=e,o=!0},setFeel(e){pt=e},throwAll(){_t=performance.now(),Tt(vt*.55,14)},pulse(e){for(let t=0;t<e;t++)window.setTimeout(()=>{he+=10},t*420)},dispose(){r=!0,cancelAnimationFrame(jt),window.clearTimeout(xt);for(let e of n)e();K.dispose();for(let e of q)e.geometry.dispose(),e.material.dispose();J.dispose(),d.dispose(),f.remove()}}}var Q=n(),$={look:`clay`,feel:`settled`,restFeel:`stiff`,linger:2600,endFeel:`stiff`,ground:`#e9e2d4`,font:`anton.woff`,env:`spruit_sunrise_2k.hdr.jpg`,camera:[-1.15,-.372,4.432],rest:[-.5,.12,1.2],restBand:[-.1,.5,1.6],fill:[.7,.66],open:.8,maxScale:2.4,stage:{bloom:0,vignette:0,chromatic:.6,hueSpread:.035,depth:.45,cursorLightIntensity:3}},mr=`./`,hr={mitez:660,skeptical:660,lastseen:670,lastsearch:692,spread:660,rogue:662,jarvis:852,drafts:766},gr=[`JAN`,`FEB`,`MAR`,`APR`,`MAY`,`JUN`,`JUL`,`AUG`,`SEP`,`OCT`,`NOV`,`DEC`],_r=`${o.first.toUpperCase()}|${o.last.toUpperCase()}`,[vr,yr,br]=o.short.map(e=>e.toUpperCase()),xr=u[1].title.split(` `).slice(0,2).join(`|`).toUpperCase(),Sr={target:`_blank`,rel:`noreferrer`},Cr=e=>e.replace(/^https?:\/\//,``).replace(/\/$/,``);function wr(){_(`throw`,{anchorOffset:C?0:48-Math.round(window.innerHeight*(S()?.3:.36))});let e=v(),{notes:t,loaded:n}=b(),[T,E]=(0,G.useState)(C?`flat`:`loading`),D=T===`flat`,O=(0,G.useRef)(null),k=(0,G.useRef)(null),A=(0,G.useRef)(null),j=(0,G.useRef)(null),M=(0,G.useRef)(null),N=(0,G.useRef)(()=>{}),P=(0,G.useRef)(0);P.current=e.live?Math.min(e.activity.length,5):0;let F=t[0],I=F?/^\d{4}-(\d{2})-(\d{2})/.exec(F.date):null,ee=I?`${I[2]}|${gr[I[1]-1]}`:br;(0,G.useEffect)(()=>{if(D||!A.current)return;let e=!1,t=null,[n,r=``]=_r.split(`|`);return pr(A.current,{assets:`${mr}throw/`,font:$.font,env:$.env,look:$.look,feel:$.feel,restFeel:$.restFeel,linger:$.linger,quality:w||S()?`low`:`high`,stage:$.stage,ground:$.ground,camera:$.camera,rest:$.rest,restBand:$.restBand,fill:$.fill,maxScale:$.maxScale,line1:n,line2:r,onReady:()=>{e||E(`live`)}}).then(n=>{e?n?.dispose():(t=n,M.current=n,N.current())}).catch(()=>{e||E(`flat`)}),()=>{e=!0,t?.dispose(),M.current=null}},[D]),(0,G.useEffect)(()=>{if(D)return;let e=O.current,t=k.current,n=[...e.querySelectorAll(`[data-word]`)],r=0,i=_r,a=$.feel,o=!1,s=-1,c=()=>{r=0;let c=getComputedStyle(e),l=t.offsetHeight,u=l*parseFloat(c.getPropertyValue(`--band-vh`))/parseFloat(c.getPropertyValue(`--stage-vh`)),d=e.getBoundingClientRect().bottom-j.current.getBoundingClientRect().top,f=Math.max(0,Math.round(Math.min(l,window.innerHeight-d)-u));f!==s&&(s=f,e.style.setProperty(`--grow`,`${f}px`));let p=document.documentElement.scrollHeight-window.innerHeight,m=Math.min(Math.max(window.scrollY-(p-f),0),f);t.style.top=`${(u-l+m).toFixed(1)}px`;let h=Math.min(Math.max(window.scrollY,0),l-u)-m;A.current.style.transform=`translate3d(0, ${(h/2).toFixed(1)}px, 0)`;let g=M.current;if(!g)return;let _=h/(l-u);g.setFrame((l-h)/l*(1+($.open/$.fill[1]-1)*(1-_)));let v=u+(window.innerHeight-u)*.5,y=n[0];for(let e of n)e.getBoundingClientRect().top<v&&(y=e);let b=y.dataset.word;if(b!==i){i=b;let[e,t=``]=b.split(`|`);g.setWords(e,t)}let x=y.dataset.feel??$.feel;x!==a&&(a=x,g.setFeel(a)),!o&&y.id===`github`&&P.current&&(o=!0,g.pulse(P.current))},l=()=>{r||=requestAnimationFrame(c)};return N.current=l,window.addEventListener(`scroll`,l,{passive:!0}),window.addEventListener(`resize`,l),l(),()=>{cancelAnimationFrame(r),window.removeEventListener(`scroll`,l),window.removeEventListener(`resize`,l),N.current=()=>{},e.style.removeProperty(`--grow`),t.style.top=``}},[D]),(0,G.useEffect)(()=>{N.current()},[ee,e.live]);let te=f[0],ne=f[1];return(0,Q.jsxs)(`div`,{className:`v-throw`,"data-mode":T,ref:O,children:[(0,Q.jsx)(`a`,{className:`skip-x`,href:`#main`,children:`Skip to the page`}),(0,Q.jsxs)(`header`,{className:`stage`,ref:k,children:[(0,Q.jsx)(`div`,{className:`stage-view`,ref:A}),(0,Q.jsxs)(`h1`,{className:`stage-word`,children:[(0,Q.jsx)(`span`,{children:o.first}),` `,(0,Q.jsx)(`span`,{children:o.last})]})]}),(0,Q.jsxs)(`main`,{id:`main`,children:[(0,Q.jsxs)(`section`,{className:`sec intro`,"data-word":_r,children:[(0,Q.jsx)(`p`,{className:`intro-line`,children:o.line}),(0,Q.jsxs)(`div`,{className:`intro-side`,children:[!D&&(0,Q.jsx)(`p`,{className:`intro-hint`,children:`Hold, then let go.`}),!D&&(0,Q.jsx)(`button`,{type:`button`,className:`throw-btn`,onClick:()=>M.current?.throwAll(),children:`Throw the letters`}),(0,Q.jsxs)(`nav`,{className:`intro-nav`,"aria-label":`Sections`,children:[(0,Q.jsx)(`a`,{href:`#about`,children:`About`}),(0,Q.jsx)(`a`,{href:`#debate`,children:`Debate`}),(0,Q.jsx)(`a`,{href:`#research`,children:`Research`}),(0,Q.jsx)(`a`,{href:`#work`,children:`Work`}),(0,Q.jsx)(`a`,{href:`#github`,children:`GitHub`}),(0,Q.jsx)(`a`,{href:`#today`,children:`Today`}),(0,Q.jsx)(`a`,{href:`#contact`,children:`Contact`})]})]})]}),(0,Q.jsxs)(`section`,{className:`sec about`,id:`about`,"data-word":_r,children:[(0,Q.jsx)(`h2`,{className:`word`,children:`About`}),(0,Q.jsx)(`p`,{className:`lead about-a`,children:o.about[0]}),(0,Q.jsx)(`p`,{className:`about-b`,children:o.about[1]}),(0,Q.jsx)(`p`,{className:`about-aside`,children:o.aside})]}),(0,Q.jsxs)(`section`,{className:`sec debate`,id:`debate`,"data-word":vr,children:[(0,Q.jsx)(`h2`,{className:`word`,children:o.short[0]}),(0,Q.jsx)(`p`,{className:`lead debate-lead`,children:u[1].body}),(0,Q.jsxs)(`div`,{className:`team`,children:[(0,Q.jsx)(`h3`,{className:`team-name`,children:c.team.name}),(0,Q.jsx)(`p`,{className:`team-role`,children:c.team.role})]}),(0,Q.jsxs)(`div`,{className:`team-copy`,children:[(0,Q.jsx)(`p`,{children:c.team.line}),(0,Q.jsx)(`p`,{children:c.team.record}),(0,Q.jsx)(`p`,{children:(0,Q.jsx)(`a`,{className:`link`,href:c.team.href,...Sr,children:Cr(c.team.href)})})]})]}),(0,Q.jsxs)(`section`,{className:`sec titles`,id:`titles`,"data-word":xr,children:[(0,Q.jsx)(`h2`,{className:`word`,children:u[1].title}),(0,Q.jsx)(`ol`,{className:`wins`,children:c.wins.map(e=>(0,Q.jsxs)(`li`,{className:`win`,children:[(0,Q.jsx)(`p`,{className:`win-title`,children:e.title}),(0,Q.jsxs)(`p`,{className:`win-meta`,children:[(0,Q.jsx)(`span`,{className:`win-event`,children:e.event}),(0,Q.jsx)(`span`,{className:`win-where`,children:e.where}),(0,Q.jsx)(`span`,{className:`win-when`,children:e.when})]})]},e.where))}),(0,Q.jsxs)(`div`,{className:`next`,children:[(0,Q.jsx)(`h3`,{className:`minor`,children:`Up next`}),(0,Q.jsx)(`ul`,{className:`next-list`,children:c.next.map(e=>(0,Q.jsxs)(`li`,{children:[(0,Q.jsx)(`span`,{className:`next-where`,children:e.where}),(0,Q.jsx)(`span`,{className:`next-event`,children:e.event})]},e.where))})]}),(0,Q.jsxs)(`div`,{className:`record`,children:[(0,Q.jsx)(`h3`,{className:`minor`,children:`The record`}),(0,Q.jsx)(`ul`,{className:`bill`,children:i.map(e=>(0,Q.jsxs)(`li`,{children:[(0,Q.jsx)(`span`,{className:`bill-what`,children:e.what}),` `,(0,Q.jsx)(`span`,{className:`bill-detail`,children:e.detail})]},e.what))})]}),(0,Q.jsx)(`ul`,{className:`prints`,children:h.map(e=>(0,Q.jsx)(`li`,{children:(0,Q.jsxs)(`a`,{href:e.href,...Sr,children:[(0,Q.jsx)(`img`,{src:mr+e.img,alt:`Certificate: ${e.site}`,width:720,height:1018,loading:`lazy`}),(0,Q.jsx)(`span`,{className:`print-name`,children:e.site}),(0,Q.jsx)(`span`,{className:`print-note`,children:e.note})]})},e.site))})]}),(0,Q.jsxs)(`section`,{className:`sec research`,id:`research`,"data-word":yr,children:[(0,Q.jsx)(`h2`,{className:`word`,children:o.short[1]}),(0,Q.jsxs)(`figure`,{className:`epigraph`,children:[(0,Q.jsx)(`blockquote`,{children:te.epigraph.text}),(0,Q.jsx)(`figcaption`,{children:te.epigraph.source})]}),(0,Q.jsxs)(`div`,{className:`paper`,children:[(0,Q.jsxs)(`p`,{className:`paper-status`,children:[te.status,`, `,te.pages,` pages`]}),(0,Q.jsx)(`h3`,{className:`paper-title`,children:te.title}),(0,Q.jsx)(`p`,{className:`paper-abstract`,children:te.abstract})]}),(0,Q.jsxs)(`div`,{className:`paper-side`,children:[(0,Q.jsx)(`ul`,{className:`paper-links`,children:te.links.map(e=>(0,Q.jsx)(`li`,{children:(0,Q.jsx)(`a`,{href:e.href,...Sr,children:e.label})},e.label))}),(0,Q.jsx)(`p`,{className:`paper-keys`,children:te.keywords.join(`, `)})]}),(0,Q.jsxs)(`div`,{className:`trio`,children:[(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(`h3`,{className:`minor`,children:ne.short}),(0,Q.jsxs)(`p`,{className:`trio-sub`,children:[ne.title,`. `,ne.status,`.`]}),(0,Q.jsx)(`p`,{children:ne.abstract})]}),(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(`h3`,{className:`minor`,children:a.reading.title}),(0,Q.jsx)(`p`,{children:a.reading.body}),(0,Q.jsx)(`ul`,{className:`shelves`,children:a.reading.shelves.map(e=>(0,Q.jsx)(`li`,{children:e},e))})]}),(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(`h3`,{className:`minor`,children:a.club.title}),(0,Q.jsx)(`p`,{children:a.club.body})]})]})]}),(0,Q.jsxs)(`section`,{className:`sec work`,id:`work`,"data-word":br,children:[(0,Q.jsx)(`h2`,{className:`word`,children:o.short[2]}),(0,Q.jsx)(`p`,{className:`lead work-lead`,children:u[4].body}),(0,Q.jsx)(`ol`,{className:`spread`,children:s.map(e=>(0,Q.jsxs)(`li`,{className:`piece`,children:[e.href?(0,Q.jsx)(`a`,{className:`piece-shot`,href:e.href,...Sr,"aria-label":`${e.name}: open the site`,children:(0,Q.jsx)(`img`,{src:mr+e.img,alt:`Screenshot of ${e.name}`,width:1200,height:hr[e.slug],loading:`lazy`})}):(0,Q.jsx)(`div`,{className:`piece-shot`,children:(0,Q.jsx)(`img`,{src:mr+e.img,alt:`Screenshot of ${e.name}`,width:1200,height:hr[e.slug],loading:`lazy`})}),(0,Q.jsxs)(`p`,{className:`piece-kind`,children:[e.n,` `,e.kind]}),(0,Q.jsx)(`h3`,{className:`piece-name`,children:e.name}),(0,Q.jsx)(`p`,{className:`piece-line`,children:e.line}),(0,Q.jsx)(`p`,{className:`piece-stack`,children:e.stack}),e.href&&(0,Q.jsx)(`p`,{children:(0,Q.jsx)(`a`,{className:`link`,href:e.href,...Sr,children:Cr(e.href)})})]},e.slug))})]}),(0,Q.jsxs)(`section`,{className:`sec github`,id:`github`,"data-word":br,children:[(0,Q.jsxs)(`div`,{className:`gh-head`,children:[(0,Q.jsx)(`h3`,{className:`major`,children:`Live from GitHub`}),(0,Q.jsx)(`p`,{children:(0,Q.jsx)(`a`,{className:`link`,href:m.href,...Sr,children:Cr(m.href)})}),e.commitsThisMonth!=null&&(0,Q.jsxs)(`p`,{className:`gh-count`,children:[e.commitsThisMonth,` commits this month`]})]}),e.activity.length>0&&(0,Q.jsx)(`ol`,{className:`commits`,children:e.activity.slice(0,5).map(e=>(0,Q.jsxs)(`li`,{children:[(0,Q.jsx)(`a`,{href:e.href,...Sr,children:e.message}),(0,Q.jsxs)(`span`,{children:[e.repo,`, `,y(e.at)]})]},e.href))}),(0,Q.jsx)(`ul`,{className:e.activity.length?`repos repos-live`:`repos`,children:e.repos.slice(0,6).map(e=>(0,Q.jsxs)(`li`,{children:[(0,Q.jsx)(`a`,{className:`repo-name`,href:e.href,...Sr,children:e.name}),e.description&&(0,Q.jsx)(`p`,{children:e.description}),e.language&&(0,Q.jsx)(`p`,{className:`repo-lang`,children:e.language})]},e.name))})]}),(0,Q.jsxs)(`section`,{className:`sec today`,id:`today`,"data-word":ee,children:[(0,Q.jsx)(`h2`,{className:`word word-seen`,children:`Today`}),F?(0,Q.jsxs)(`article`,{className:`note`,children:[(0,Q.jsx)(`p`,{className:`note-date`,children:(0,Q.jsx)(`time`,{dateTime:F.date,children:x(F.date)})}),F.body.map((e,t)=>(0,Q.jsx)(`p`,{className:t?`note-more`:`lead`,children:e},t))]}):(0,Q.jsxs)(`article`,{className:`note`,children:[(0,Q.jsx)(`p`,{className:`note-date`,children:n?`No note yet`:`Today`}),(0,Q.jsx)(`p`,{className:`lead`,children:a.status})]}),(0,Q.jsxs)(`div`,{className:`today-side`,children:[F&&(0,Q.jsx)(`p`,{className:`status`,children:a.status}),t.length>1&&(0,Q.jsxs)(`details`,{className:`earlier`,children:[(0,Q.jsxs)(`summary`,{children:[`Earlier notes (`,t.length-1,`)`]}),(0,Q.jsx)(`ol`,{children:t.slice(1).map(e=>(0,Q.jsxs)(`li`,{children:[(0,Q.jsx)(`time`,{dateTime:e.date,children:x(e.date,{day:`numeric`,month:`long`})}),e.body.map((e,t)=>(0,Q.jsx)(`p`,{children:e},t))]},e.date))})]})]})]}),(0,Q.jsxs)(`section`,{className:`sec off`,id:`off`,"data-word":ee,children:[(0,Q.jsx)(`h3`,{className:`major`,children:`Off the record`}),(0,Q.jsxs)(`div`,{className:`off-col`,children:[(0,Q.jsx)(`h4`,{className:`minor`,children:`Likes`}),(0,Q.jsx)(`ul`,{children:l.map(e=>(0,Q.jsx)(`li`,{children:e},e))})]}),(0,Q.jsxs)(`div`,{className:`off-col`,children:[(0,Q.jsx)(`h4`,{className:`minor`,children:`Dislikes`}),(0,Q.jsx)(`ul`,{children:r.map(e=>(0,Q.jsx)(`li`,{children:e},e))})]}),(0,Q.jsxs)(`div`,{className:`off-col`,children:[(0,Q.jsx)(`h4`,{className:`minor`,children:`Favourites`}),(0,Q.jsx)(`ul`,{children:d.map(e=>(0,Q.jsx)(`li`,{children:e},e))})]}),(0,Q.jsxs)(`div`,{className:`off-col`,children:[(0,Q.jsx)(`h4`,{className:`minor`,children:`Courses`}),(0,Q.jsx)(`ul`,{children:p.map(e=>(0,Q.jsxs)(`li`,{children:[e.provider,`, `,e.title,`. `,e.note]},e.title))})]})]}),(0,Q.jsxs)(`section`,{className:`sec contact`,"data-word":_r,"data-feel":$.endFeel,children:[(0,Q.jsx)(`h2`,{className:`word`,children:o.name}),(0,Q.jsxs)(`div`,{className:`contact-in`,id:`contact`,ref:j,children:[(0,Q.jsx)(`h3`,{className:`minor contact-head`,children:`Contact`}),(0,Q.jsx)(`ul`,{className:`reach`,children:g.map(e=>(0,Q.jsxs)(`li`,{children:[(0,Q.jsx)(`span`,{className:`reach-label`,children:e.label}),e.href?(0,Q.jsx)(`a`,{href:e.href,...e.href.startsWith(`mailto:`)?{}:Sr,children:e.value}):(0,Q.jsx)(`span`,{className:`reach-value`,children:e.value})]},e.label))})]})]})]}),(0,Q.jsxs)(`footer`,{className:`colophon`,children:[(0,Q.jsx)(`p`,{children:`Draft 106 of the portfolio. Not the live site.`}),(0,Q.jsx)(`p`,{children:`Letters after threejs-conf by Jaume Sanchez, MIT. Light: Poly Haven, CC0.`})]})]})}export{wr as default};