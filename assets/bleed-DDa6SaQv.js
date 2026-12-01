import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{n as t,t as n}from"./jsx-runtime-C3cWAN_r.js";/* empty css                    */import{t as r}from"./gsap-Dm7UF3sG.js";/* empty css             */import{a as i,c as a,d as o,f as s,g as c,i as l,l as u,n as d,o as f,p,r as m,s as h,t as g,u as _}from"./content-Do9Hx9qB.js";import{t as v}from"./version-BYjtpqAx.js";import{n as y,t as b}from"./github-D_t9GUTT.js";import{n as x,t as S}from"./notes-Dhr7Eb-u.js";import{c as C}from"./scroll-DVpCkw6r.js";import{a as w,c as T}from"./utils-DXhd7Sog.js";var E=e(t(),1),D=32,O=e=>r.utils.splitColor(e).map(e=>e/255);function k(e){let t=[],n={el:e.el,hero:e.hero,img:e.img,paper:O(e.paper),ink:O(e.ink),travel:0,progress:0,velocity:0,inView:!1,veil:[0,0,.5,0],photo:{box:()=>({x:0,y:0,width:e.hero.offsetWidth,height:e.hero.offsetHeight})},room:{up:()=>{let t=e.hero.getBoundingClientRect().top,n=Math.max(...e.texts().map(e=>e.getBoundingClientRect().bottom-t));return Math.max(0,e.hero.offsetHeight-n-D)},down:()=>{let t=e.hero.getBoundingClientRect().bottom;return Math.max(0,e.first().getBoundingClientRect().top-t-D)}},onChange(e){t.push(e)},stop:()=>r.ticker.remove(a)},i={travel:NaN,velocity:0,y:scrollY,time:r.ticker.time},a=a=>{let o=scrollY,s=(o-i.y)/Math.max(a-i.time,1/120);i.y=o,i.time=a,n.velocity+=(s-n.velocity)*.3,Math.abs(n.velocity)<2&&(n.velocity=0),n.travel=innerHeight-e.hero.getBoundingClientRect().bottom,n.progress=r.utils.clamp(0,1,n.travel/innerHeight);let c=e.el.getBoundingClientRect().top;n.inView=c<innerHeight&&c+e.el.offsetHeight>0,!n.inView||n.travel===i.travel&&n.velocity===i.velocity||(i.travel=n.travel,i.velocity=n.velocity,t.forEach(e=>e(n)))};return r.ticker.add(a),n}function A(e,t,n,r){let i=t.offsetWidth,a=t.offsetHeight;e.width=i,e.height=a;let o=e.getContext(`2d`);o.fillStyle=n,o.fillRect(0,0,i,a),o.fillStyle=r,o.textBaseline=`alphabetic`;let s=t.getBoundingClientRect();t.querySelectorAll(`[data-poster-line]`).forEach(e=>{let t=getComputedStyle(e),n=e.getBoundingClientRect();o.font=`${t.fontWeight} ${t.fontSize} ${t.fontFamily}`;let r=t.textTransform===`uppercase`?(e.textContent??``).toUpperCase():e.textContent??``,i=o.measureText(r);o.fillText(r,n.left-s.left,n.top-s.top+(n.height+i.actualBoundingBoxAscent)/2)})}var j=`#version 300 es
precision highp float;

uniform vec2 uSize;
uniform float uEdge;
uniform float uTravel;
uniform float uProgress;
uniform float uVelocity;
uniform sampler2D uHero;
uniform vec4 uHeroBox;
uniform vec4 uVeil;
uniform vec2 uHeroSpan;
uniform vec3 uPaper;

in vec2 vPx; // this pixel, in CSS px from the canvas's top-left, y down
out vec4 outColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// Smooth value noise, 0 to 1.
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}

// Layered noise, 0 to 1, finer detail at each octave.
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + 17.1;
    a *= 0.5;
  }
  return v / 0.97;
}

// How dark the veil over the photograph is at a height in the canvas, as
// the page's CSS lays it: from uVeil.x at the hero's top to uVeil.y at
// uVeil.z of the way down, then to uVeil.w at its bottom, and that below.
float veil(float y) {
  float t = clamp((y - uHeroSpan.x) / uHeroSpan.y, 0.0, 1.0);
  return t < uVeil.z ? mix(uVeil.x, uVeil.y, t / uVeil.z) : mix(uVeil.y, uVeil.w, (t - uVeil.z) / (1.0 - uVeil.z));
}

// The hero's photograph at a point, as the page draws it (cover, under its
// veil). Below the photograph's own bottom it repeats its last row, so
// whatever reaches down out of the hero carries its colours.
vec3 photo(vec2 px) {
  vec2 uv = clamp((px - uHeroBox.xy) / uHeroBox.zw, 0.0, 1.0);
  return texture(uHero, uv).rgb * (1.0 - veil(px.y));
}

// The seam's colour at a pixel, from how much of it belongs to the
// photograph (h, 0 to 1). The page under the canvas is the hero above
// uEdge and white below it, so only the difference is painted: white where
// the seam cuts up into the hero, the photograph (dark) where it reaches
// down into the page. Premultiplied alpha.
//
// Right at the edge, the canvas's pixels and the page's edge don't line up
// (the canvas is scaled, and the page moves by fractions of a pixel), so
// within a pixel of it the seam is painted outright.
vec4 paint(vec2 px, float h, vec3 dark) {
  float page = step(px.y, uEdge);
  float a = abs(h - page);
  float near = 1.0 - step(1.0, abs(px.y - uEdge));
  return mix(vec4(mix(dark, uPaper, page) * a, a), vec4(mix(uPaper, dark, h), 1.0), near);
}
`,M=`#version 300 es
uniform vec2 uSize;
out vec2 vPx;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); // one triangle over the canvas
  vPx = vec2(p.x, 1.0 - p.y) * uSize;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,N=class{seam;above;below;textures;maxDpr;uniforms;canvas;gl;program;heroTexture;locations={};size=[0,0];onResize;constructor(e,{above:t,below:n,fragment:r,uniforms:i={},textures:a={},dpr:o=1.5}){this.seam=e,this.above=t,this.below=n,this.textures=a,this.maxDpr=o,this.uniforms={uTravel:0,uProgress:0,uVelocity:0,uPaper:e.paper,...i},this.canvas=document.createElement(`canvas`);let s=this.canvas.getContext(`webgl2`,{premultipliedAlpha:!0,antialias:!1});if(!s)throw Error(`WebGL 2 is not available`);this.gl=s,e.el.append(this.canvas),this.program=this.compile(M,j+r),s.useProgram(this.program),s.activeTexture(s.TEXTURE0),this.heroTexture=s.createTexture(),s.bindTexture(s.TEXTURE_2D,this.heroTexture),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.uniform1i(s.getUniformLocation(this.program,`uHero`),0),Object.keys(a).forEach((e,t)=>{s.activeTexture(s.TEXTURE1+t),s.bindTexture(s.TEXTURE_2D,s.createTexture()),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.uniform1i(s.getUniformLocation(this.program,e),t+1)}),s.disable(s.DEPTH_TEST),this.resize(),this.onResize=()=>{this.resize(),this.render()},addEventListener(`resize`,this.onResize)}compile(e,t){let n=this.gl,r=(e,t)=>{let r=n.createShader(e);if(n.shaderSource(r,t),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))throw Error(n.getShaderInfoLog(r)??`shader`);return r},i=n.createProgram();if(n.attachShader(i,r(n.VERTEX_SHADER,e)),n.attachShader(i,r(n.FRAGMENT_SHADER,t)),n.linkProgram(i),!n.getProgramParameter(i,n.LINK_STATUS))throw Error(n.getProgramInfoLog(i)??`program`);return i}resize(){let e=Math.round(this.above()),t=Math.round(this.below());this.seam.el.style.setProperty(`--above`,`${e}px`),this.seam.el.style.setProperty(`--below`,`${t}px`);let n=this.seam.el.clientWidth,r=e+t,i=Math.min(this.maxDpr,devicePixelRatio||1);this.canvas.width=Math.max(1,Math.round(n*i)),this.canvas.height=Math.max(1,Math.round(r*i)),this.size=[n,r];let a=this.seam.hero.offsetHeight,o=this.seam.photo.box();this.uniforms.uHeroBox=[o.x,o.y-(a-e),o.width,o.height],this.uniforms.uHeroSpan=[e-a,a],this.uniforms.uVeil=[...this.seam.veil],this.uniforms.uSize=this.size,this.uniforms.uEdge=e;let s=this.gl;s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,this.heroTexture),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.seam.img),s.generateMipmap(s.TEXTURE_2D),Object.values(this.textures).forEach((e,t)=>{s.activeTexture(s.TEXTURE1+t),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,e())})}set(e){Object.assign(this.uniforms,e)}render(){let e=this.gl;this.uniforms.uTravel=this.seam.travel,this.uniforms.uProgress=this.seam.progress,this.uniforms.uVelocity=this.seam.velocity,e.viewport(0,0,this.canvas.width,this.canvas.height),e.useProgram(this.program);for(let[t,n]of Object.entries(this.uniforms)){let r=t in this.locations?this.locations[t]:this.locations[t]=e.getUniformLocation(this.program,t);r!==null&&(typeof n==`number`?e.uniform1f(r,n):n.length===2?e.uniform2fv(r,n):n.length===3?e.uniform3fv(r,n):e.uniform4fv(r,n))}e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLES,0,3)}destroy(){removeEventListener(`resize`,this.onResize),this.gl.getExtension(`WEBGL_lose_context`)?.loseContext(),this.canvas.remove()}};function P(e){let{room:t}=e,n=new N(e,{above:t.up,below:t.down,uniforms:{uScale:w()?1.8:1},fragment:`
      uniform float uScale; // 1 on desktop; larger on a phone, for broader lobes
      void main() {
        // Before the page moves, the plain edge.
        if (uProgress <= 0.0) {
          outColor = vec4(0.0);
          return;
        }
        vec2 px = vPx;
        float d = px.y - uEdge; // below the hero's edge, positive
        float down = uSize.y - uEdge; // the room below the edge, px
        float up = uEdge; // the room above it

        // A warped noise field for the lobes, a fine one for the frayed
        // edge, and a few thin runs along the paper's fibres. Together: how
        // far the ink gets at each point (g), from about -0.5 (the paper
        // eats up into the photograph) to 1.6. The field drifts as the seam
        // travels, so the ink keeps reshaping until it's off the screen.
        vec2 q = (px + uTravel * vec2(0.08, 0.47)) / (300.0 * uScale);
        vec2 w = vec2(fbm(q), fbm(q + vec2(5.2, 1.3)));
        float lobes = fbm(q * 1.2 + 2.2 * w);
        float fray = fbm(px / (24.0 * uScale) + 3.0 * w);
        float runs = pow(fbm(vec2(px.x / (26.0 * uScale), (px.y - uTravel * 0.16) / 140.0)), 3.0);
        float g = (lobes - 0.42) * 2.8 + (fray - 0.5) * 0.35 + runs * 0.9;

        // How far it has spread: most of the way within the first third of
        // the scroll, further while the page moves fast. Eased (tanh) so it
        // nears its room but never runs out of it.
        float spread = smoothstep(0.0, 0.35, uProgress) + min(abs(uVelocity) / 3000.0, 0.35);
        float reach = g > 0.0 ? down * tanh(g * spread * 0.9) : -up * tanh(-g * spread * 0.5);

        // The ink's edge is feathered, the more the faster the page moves,
        // but sharp while the ink has barely started, so the hero's edge
        // isn't softened before anything has bled.
        float s = d - reach; // in the ink where negative
        float soft = max((0.8 + min(abs(uVelocity) * 0.004, 8.0)) * smoothstep(0.0, 0.03, uProgress), 0.001);
        float h = 1.0 - smoothstep(-soft, soft, s);

        float rim = 1.0 - smoothstep(0.0, 14.0, -s);
        // The ink is the photograph itself: below the edge, the rest of the
        // picture, which the page covers until the ink bleeds through it.
        vec3 dark = photo(px) * (1.0 - 0.45 * rim * step(0.0, d));
        outColor = paint(px, h, dark);
      }`});return e.onChange(()=>n.render()),n.render(),()=>{e.stop(),n.destroy()}}var F=n(),I=p[0],L=p[1],R=`./`,z=e=>e.replace(/^https?:\/\//,``).replace(/\/$/,``),B=(()=>{let e=I.short.split(` `);return[e.slice(0,2).join(` `),e.slice(2).join(` `)]})();function V(e,t){if(!e)return;let n=e.closest(`section`),r=[...e.querySelectorAll(`[data-poster-line]`)];e.style.fontSize=`100px`;let i=e.getBoundingClientRect().left,a=Math.max(...r.map(e=>e.getBoundingClientRect().right-i)),o=e.getBoundingClientRect().width,s=parseFloat(getComputedStyle(e).lineHeight)/100||.9,c=100*o/a,l=n.clientHeight*t/(r.length*s),u=Math.floor(Math.min(c,l,260)*.99);e.style.fontSize=`${u}px`,n.style.setProperty(`--title-size`,`${u}px`)}var H=[[`Research`,`#research`],[`Debate`,`#debate`],[`Work`,`#work`],[`Today`,`#today`],[`Contact`,`#contact`]];function U(){v(`bleed`);let e=y(),{notes:t,loaded:n}=x(),p=(0,E.useRef)(null),D=(0,E.useRef)(null),[O,j]=(0,E.useState)(!1);(0,E.useLayoutEffect)(()=>{let e=()=>V(D.current,.5);return e(),document.fonts.ready.then(e),addEventListener(`resize`,e),()=>removeEventListener(`resize`,e)},[]),(0,E.useEffect)(()=>{let e=p.current,t=!1,n=[],i=r.to(e.querySelector(`.bl-hero__scroll`),{autoAlpha:0,ease:`none`,scrollTrigger:{trigger:e.querySelector(`.bl-hero`),start:`top top`,end:`+=40`,scrub:!0}});return T||document.fonts.ready.then(()=>{if(t)return;let r=getComputedStyle(e);e.querySelectorAll(`[data-poster]`).forEach(e=>{let t=e.parentElement,i=t.querySelector(`.bl-seam`),a=t.nextElementSibling,o=document.createElement(`canvas`),s=getComputedStyle(e),c=()=>A(o,e,s.backgroundColor,s.color);c(),addEventListener(`resize`,c),n.push(()=>removeEventListener(`resize`,c));let l=k({el:i,hero:e,img:o,texts:()=>[...e.querySelectorAll(`[data-text]`)],first:()=>a.querySelector(`[data-first]`)??a,paper:r.getPropertyValue(`--paper`).trim(),ink:r.getPropertyValue(`--ink`).trim()});try{n.push(P(l))}catch{l.stop()}}),C.refresh()}),()=>{t=!0,i.scrollTrigger?.kill(),i.kill(),n.forEach(e=>e())}},[]);let[M,...N]=t,U=w()?[B[0],...B[1].split(` `)]:B;return(0,F.jsxs)(`div`,{className:`v-bleed`,ref:p,children:[(0,F.jsx)(`a`,{className:`skip-x`,href:`#main`,children:`Skip to the page`}),(0,F.jsxs)(`main`,{id:`main`,children:[(0,F.jsxs)(`div`,{className:`bl-fold`,children:[(0,F.jsxs)(`section`,{className:`bl-hero`,"data-poster":!0,"aria-labelledby":`bl-name`,children:[(0,F.jsx)(`nav`,{className:`bl-nav`,"aria-label":`Sections`,"data-text":!0,children:H.map(([e,t])=>(0,F.jsx)(`a`,{href:t,children:e},t))}),(0,F.jsxs)(`p`,{className:`bl-hero__title`,ref:D,"data-text":!0,children:[(0,F.jsx)(`span`,{className:`sr-only-x`,children:I.short}),(0,F.jsx)(`span`,{"aria-hidden":`true`,children:U.map(e=>(0,F.jsx)(`span`,{"data-poster-line":!0,children:e},e))})]}),(0,F.jsxs)(`div`,{className:`bl-hero__by`,"data-text":!0,children:[(0,F.jsx)(`h1`,{id:`bl-name`,className:`bl-hero__name`,children:s.name}),(0,F.jsx)(`p`,{className:`bl-hero__line`,children:s.line})]}),(0,F.jsx)(`p`,{className:`bl-hero__scroll`,"aria-hidden":`true`,children:`Scroll`})]}),(0,F.jsx)(`div`,{className:`bl-seam`,"aria-hidden":`true`})]}),(0,F.jsxs)(`section`,{className:`bl-ms bl-research`,id:`research`,"aria-labelledby":`research-h`,children:[(0,F.jsx)(`h2`,{className:`bl-margin bl-caps`,id:`research-h`,children:`Abstract`}),(0,F.jsx)(`p`,{className:`bl-abstract`,"data-first":!0,children:I.abstract}),(0,F.jsx)(`p`,{className:`bl-margin bl-caps`,children:`The paper`}),(0,F.jsxs)(`div`,{className:`bl-paper`,children:[(0,F.jsx)(`h3`,{className:`bl-paper__title`,children:I.title}),(0,F.jsxs)(`p`,{className:`bl-paper__status`,children:[I.status,`, `,I.pages,` pages. DOI `,I.doi]}),(0,F.jsx)(`p`,{className:`bl-paper__keys`,children:I.keywords.join(`, `)}),(0,F.jsx)(`ul`,{className:`bl-paper__links`,children:I.links.map(e=>(0,F.jsx)(`li`,{children:(0,F.jsx)(`a`,{href:e.href,children:e.label})},e.label))})]}),(0,F.jsx)(`p`,{className:`bl-margin bl-caps`,children:`One ladder, three times`}),(0,F.jsx)(`ol`,{className:`bl-ladders`,children:I.ladders.map(e=>(0,F.jsxs)(`li`,{children:[(0,F.jsx)(`p`,{className:`bl-ladders__when`,children:e.when}),(0,F.jsx)(`p`,{className:`bl-ladders__who`,children:e.who}),(0,F.jsx)(`p`,{className:`bl-ladders__where`,children:e.where})]},e.who))}),(0,F.jsx)(`p`,{className:`bl-margin bl-caps`,children:`Also translated`}),(0,F.jsxs)(`article`,{className:`bl-wesso`,"aria-labelledby":`wesso-h`,children:[(0,F.jsx)(`h3`,{id:`wesso-h`,children:L.title}),(0,F.jsx)(`p`,{className:`bl-wesso__status`,children:L.status}),(0,F.jsx)(`p`,{children:L.abstract})]})]}),(0,F.jsxs)(`section`,{className:`bl-debate`,id:`debate`,"aria-labelledby":`debate-h`,children:[(0,F.jsxs)(`div`,{className:`bl-wins`,children:[(0,F.jsx)(`h2`,{className:`bl-caps bl-wins__label`,id:`debate-h`,children:d[1].title}),l.wins.map((e,t)=>(0,F.jsxs)(`div`,{className:`bl-win bl-win--${t}`,children:[(0,F.jsx)(`p`,{className:`bl-win__title`,children:e.title}),(0,F.jsx)(`p`,{className:`bl-win__event`,children:e.event}),(0,F.jsxs)(`p`,{className:`bl-win__where`,children:[e.where,`, `,e.when]})]},e.where))]}),(0,F.jsxs)(`div`,{className:`bl-ms bl-team`,children:[(0,F.jsx)(`p`,{className:`bl-margin bl-caps`,children:l.team.role}),(0,F.jsxs)(`div`,{className:`bl-team__body`,children:[(0,F.jsx)(`h3`,{className:`bl-team__name`,children:l.team.name}),(0,F.jsx)(`p`,{className:`bl-team__line`,children:l.team.line}),(0,F.jsx)(`p`,{className:`bl-team__record`,children:l.team.record}),(0,F.jsxs)(`p`,{className:`bl-team__links`,children:[(0,F.jsx)(`a`,{className:`bl-link`,href:l.team.href,children:z(l.team.href)}),(0,F.jsx)(`a`,{className:`bl-link`,href:l.team.github,children:z(l.team.github)})]})]}),(0,F.jsx)(`p`,{className:`bl-margin bl-caps`,children:`Up next`}),(0,F.jsx)(`ul`,{className:`bl-next`,children:l.next.map(e=>(0,F.jsxs)(`li`,{children:[(0,F.jsx)(`span`,{className:`bl-next__where`,children:e.where}),` `,(0,F.jsx)(`span`,{className:`bl-next__event`,children:e.event})]},e.where))}),(0,F.jsx)(`p`,{className:`bl-margin bl-caps`,children:`Before that`}),(0,F.jsx)(`p`,{className:`bl-debate__body`,children:d[1].body})]})]}),(0,F.jsxs)(`section`,{className:`bl-ms bl-about`,id:`about`,"aria-labelledby":`about-h`,children:[(0,F.jsx)(`h2`,{className:`bl-margin bl-caps`,id:`about-h`,children:`About`}),(0,F.jsx)(`p`,{className:`bl-about__short`,children:s.short.join(` `)}),(0,F.jsx)(`div`,{className:`bl-about__cols`,children:s.about.map((e,t)=>(0,F.jsx)(`p`,{children:e},t))})]}),(0,F.jsxs)(`section`,{className:`bl-work`,id:`work`,"aria-labelledby":`work-h`,children:[(0,F.jsxs)(`div`,{className:`bl-ms bl-work__head`,children:[(0,F.jsx)(`h2`,{className:`bl-margin bl-caps`,id:`work-h`,children:`Work`}),(0,F.jsx)(`p`,{className:`bl-work__title`,children:d[4].body})]}),(0,F.jsx)(`ol`,{className:`bl-plates`,children:c.map((e,t)=>(0,F.jsx)(`li`,{className:`bl-plate bl-plate--${t%2?`r`:`l`}`,children:(0,F.jsxs)(`figure`,{children:[e.href?(0,F.jsx)(`a`,{className:`bl-plate__img`,href:e.href,tabIndex:-1,"aria-hidden":`true`,children:(0,F.jsx)(`img`,{src:R+e.img,alt:``,loading:`lazy`,width:1200,height:750})}):(0,F.jsx)(`div`,{className:`bl-plate__img`,children:(0,F.jsx)(`img`,{src:R+e.img,alt:`${e.name}, a screenshot`,loading:`lazy`,width:1200,height:750})}),(0,F.jsxs)(`figcaption`,{className:`bl-plate__cap`,children:[(0,F.jsxs)(`p`,{className:`bl-caps`,children:[`Plate `,t+1,`, `,e.kind]}),(0,F.jsx)(`h3`,{className:`bl-plate__name`,children:e.name}),(0,F.jsx)(`p`,{className:`bl-plate__line`,children:e.line}),(0,F.jsx)(`p`,{className:`bl-plate__stack`,children:e.stack}),e.href&&(0,F.jsx)(`a`,{className:`bl-link`,href:e.href,children:z(e.href)})]})]})},e.slug))})]}),(0,F.jsxs)(`section`,{className:`bl-ms bl-today`,id:`today`,"aria-labelledby":`today-h`,children:[(0,F.jsxs)(`div`,{className:`bl-margin bl-today__date`,children:[(0,F.jsx)(`h2`,{className:`bl-caps`,id:`today-h`,children:`Today`}),M&&(0,F.jsxs)(`p`,{className:`bl-today__day`,children:[(0,F.jsx)(`span`,{children:S(M.date,{day:`numeric`})}),(0,F.jsx)(`span`,{className:`bl-today__month`,children:S(M.date,{month:`long`,year:`numeric`})})]})]}),(0,F.jsx)(`div`,{className:`bl-note`,"aria-live":`polite`,children:M?M.body.map((e,t)=>(0,F.jsx)(`p`,{className:t===0?`bl-note__first`:``,children:e},t)):(0,F.jsx)(`p`,{className:`bl-note__first`,children:n?`The next note lands here.`:`Finding today’s note.`})}),N.length>0&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`p`,{className:`bl-margin bl-caps bl-today__label`,children:`Earlier`}),(0,F.jsxs)(`div`,{className:`bl-earlier`,children:[(0,F.jsx)(`button`,{className:`bl-earlier__toggle`,"aria-expanded":O,"aria-controls":`bl-earlier-list`,onClick:()=>j(e=>!e),children:O?`Close the earlier notes`:`Read ${N.length} earlier notes`}),(0,F.jsx)(`ol`,{id:`bl-earlier-list`,className:`bl-earlier__list`,hidden:!O,children:N.map(e=>(0,F.jsxs)(`li`,{children:[(0,F.jsx)(`p`,{className:`bl-earlier__date`,children:S(e.date)}),(0,F.jsx)(`div`,{children:e.body.map((e,t)=>(0,F.jsx)(`p`,{children:e},t))})]},e.date))})]})]})]}),(0,F.jsxs)(`section`,{className:`bl-ms bl-gh`,id:`github`,"aria-labelledby":`gh-h`,children:[(0,F.jsx)(`h2`,{className:`bl-margin bl-caps`,id:`gh-h`,children:`Live from GitHub`}),(0,F.jsxs)(`div`,{className:`bl-gh__body`,children:[(0,F.jsxs)(`a`,{className:`bl-gh__user`,href:h.href,children:[`github.com/`,h.user]}),e.activity.length>0&&(0,F.jsx)(`ol`,{className:`bl-commits`,"aria-label":`Latest commits`,children:e.activity.slice(0,6).map(e=>(0,F.jsx)(`li`,{children:(0,F.jsxs)(`a`,{href:e.href,children:[(0,F.jsx)(`span`,{className:`bl-commits__msg`,children:e.message}),(0,F.jsxs)(`span`,{className:`bl-commits__meta`,children:[e.repo,`, `,b(e.at)]})]})},e.href))}),(0,F.jsx)(`ul`,{className:`bl-repos`,"aria-label":`Repositories`,children:e.repos.slice(0,6).map(e=>(0,F.jsx)(`li`,{children:(0,F.jsxs)(`a`,{href:e.href,children:[(0,F.jsx)(`span`,{className:`bl-repos__name`,children:e.name}),(0,F.jsx)(`span`,{className:`bl-repos__desc`,children:e.description??``}),(0,F.jsxs)(`span`,{className:`bl-repos__lang`,children:[e.language??``,e.pushedAt?`${e.language?`, `:``}pushed ${b(e.pushedAt)}`:``]})]})},e.name))})]})]}),(0,F.jsxs)(`section`,{className:`bl-ms bl-record`,id:`record`,"aria-labelledby":`record-h`,children:[(0,F.jsx)(`h2`,{className:`bl-margin bl-caps`,id:`record-h`,children:`Record`}),(0,F.jsx)(`p`,{className:`bl-honours`,children:a.map((e,t)=>(0,F.jsxs)(`span`,{children:[e.what,`, `,(0,F.jsx)(`span`,{className:`bl-honours__d`,children:e.detail}),t<a.length-1?`. `:`.`]},e.what))}),(0,F.jsx)(`ul`,{className:`bl-certs`,children:g.map(e=>(0,F.jsx)(`li`,{children:(0,F.jsxs)(`a`,{href:e.href,children:[(0,F.jsx)(`img`,{src:R+e.img,alt:`Certificate: ${e.site}, ${e.note}`,loading:`lazy`,width:800,height:1130}),(0,F.jsx)(`span`,{className:`bl-certs__site`,children:e.site}),(0,F.jsx)(`span`,{className:`bl-certs__note`,children:e.note})]})},e.site))})]}),(0,F.jsxs)(`section`,{className:`bl-ms bl-now`,id:`now`,"aria-labelledby":`now-h`,children:[(0,F.jsx)(`h2`,{className:`bl-margin bl-caps`,id:`now-h`,children:`Now`}),(0,F.jsx)(`p`,{className:`bl-now__status`,children:o.status}),(0,F.jsxs)(`div`,{className:`bl-now__cols`,children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`h3`,{children:o.reading.title}),(0,F.jsx)(`p`,{children:o.reading.body}),(0,F.jsx)(`p`,{className:`bl-now__shelves`,children:o.reading.shelves.join(`, `)})]}),(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`h3`,{children:o.club.title}),(0,F.jsx)(`p`,{children:o.club.body})]})]})]}),(0,F.jsxs)(`section`,{className:`bl-ms bl-off`,id:`off`,"aria-labelledby":`off-h`,children:[(0,F.jsx)(`h2`,{className:`bl-margin bl-caps`,id:`off-h`,children:`Off the record`}),(0,F.jsxs)(`div`,{className:`bl-off__cols`,children:[(0,F.jsxs)(`p`,{children:[(0,F.jsx)(`strong`,{children:`Likes.`}),` `,u.join(`; `),`.`]}),(0,F.jsxs)(`p`,{children:[(0,F.jsx)(`strong`,{children:`Dislikes.`}),` `,i.join(`; `),`.`]}),(0,F.jsxs)(`p`,{children:[(0,F.jsx)(`strong`,{children:`Favourites.`}),` `,f.join(`; `)]}),(0,F.jsxs)(`p`,{children:[(0,F.jsx)(`strong`,{children:`Courses.`}),` `,m.map(e=>`${e.provider} ${e.title}, ${e.note}`).join(` `)]})]})]}),(0,F.jsxs)(`div`,{className:`bl-fold bl-fold--aside`,children:[(0,F.jsx)(`section`,{className:`bl-aside`,"data-poster":!0,"aria-label":`Aside`,children:(0,F.jsx)(`p`,{className:`bl-aside__text`,"data-text":!0,children:s.aside})}),(0,F.jsx)(`div`,{className:`bl-seam`,"aria-hidden":`true`})]}),(0,F.jsx)(`section`,{className:`bl-epigraph`,"aria-label":`The epigraph`,children:(0,F.jsxs)(`figure`,{"data-first":!0,children:[(0,F.jsx)(`blockquote`,{children:I.epigraph.text}),(0,F.jsx)(`figcaption`,{children:I.epigraph.source})]})})]}),(0,F.jsxs)(`footer`,{className:`bl-end`,id:`contact`,children:[(0,F.jsx)(`p`,{className:`bl-end__title`,"aria-hidden":`true`,children:B.map(e=>(0,F.jsx)(`span`,{children:e},e))}),(0,F.jsxs)(`div`,{className:`bl-end__grid`,children:[(0,F.jsx)(`h2`,{className:`bl-end__h`,children:`Contact`}),(0,F.jsx)(`ul`,{className:`bl-end__links`,children:_.map(e=>(0,F.jsxs)(`li`,{children:[(0,F.jsx)(`span`,{className:`bl-end__label`,children:e.label}),e.href?(0,F.jsx)(`a`,{href:e.href,children:e.value}):(0,F.jsx)(`span`,{className:`bl-end__value`,children:e.value})]},e.label))})]}),(0,F.jsxs)(`div`,{className:`bl-colophon`,children:[(0,F.jsxs)(`p`,{children:[s.name,`. Draft 147 of the portfolio. Not the live site.`]}),(0,F.jsx)(`p`,{children:`Seam after Codrops SeamTransitions, MIT. Set in Playfair Display and Hanken Grotesk.`})]})]})]})}export{U as default};