import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./extends-CvVTau-c.js";import{n}from"./jsx-runtime-C3cWAN_r.js";import{c as r,i,o as a,s as o,u as s}from"./react-three-fiber.esm-DL1a9zZf.js";import{i as c}from"./three.module-CxBI3RDy.js";import{Qt as l,Yt as u,ar as d,ea as f,ta as p}from"./three.core-BF58tRDi.js";import{t as m}from"./constants-BqlKFZjA.js";import{t as h}from"./useEnvironment-BjA3Z_f7.js";var g=e=>e&&e.isCubeTexture,_=class extends d{constructor(e,t){let n=g(e),r=((n?e.image[0]?.width:e.image.width)??1024)/4,i=Math.floor(Math.log2(r)),a=2**i,o=3*Math.max(a,112),s=4*a,c=[n?`#define ENVMAP_TYPE_CUBE`:``,`#define CUBEUV_TEXEL_WIDTH ${1/o}`,`#define CUBEUV_TEXEL_HEIGHT ${1/s}`,`#define CUBEUV_MAX_MIP ${i}.0`].join(`
`)+`
        #define ENVMAP_TYPE_CUBE_UV
        varying vec3 vWorldPosition;
        uniform float radius;
        uniform float height;
        uniform float angle;
        #ifdef ENVMAP_TYPE_CUBE
            uniform samplerCube map;
        #else
            uniform sampler2D map;
        #endif
        // From: https://www.shadertoy.com/view/4tsBD7
        float diskIntersectWithBackFaceCulling( vec3 ro, vec3 rd, vec3 c, vec3 n, float r ) 
        {
            float d = dot ( rd, n );
            
            if( d > 0.0 ) { return 1e6; }
            
            vec3  o = ro - c;
            float t = - dot( n, o ) / d;
            vec3  q = o + rd * t;
            
            return ( dot( q, q ) < r * r ) ? t : 1e6;
        }
        // From: https://www.iquilezles.org/www/articles/intersectors/intersectors.htm
        float sphereIntersect( vec3 ro, vec3 rd, vec3 ce, float ra ) 
        {
            vec3 oc = ro - ce;
            float b = dot( oc, rd );
            float c = dot( oc, oc ) - ra * ra;
            float h = b * b - c;
            
            if( h < 0.0 ) { return -1.0; }
            
            h = sqrt( h );
            
            return - b + h;
        }
        vec3 project() 
        {
            vec3 p = normalize( vWorldPosition );
            vec3 camPos = cameraPosition;
            camPos.y -= height;
            float intersection = sphereIntersect( camPos, p, vec3( 0.0 ), radius );
            if( intersection > 0.0 ) {
                
                vec3 h = vec3( 0.0, - height, 0.0 );
                float intersection2 = diskIntersectWithBackFaceCulling( camPos, p, h, vec3( 0.0, 1.0, 0.0 ), radius );
                p = ( camPos + min( intersection, intersection2 ) * p ) / radius;
            } else {
                p = vec3( 0.0, 1.0, 0.0 );
            }
            return p;
        }
        #include <common>
        #include <cube_uv_reflection_fragment>
        void main() 
        {
            vec3 projectedWorldPosition = project();
            
            #ifdef ENVMAP_TYPE_CUBE
                vec3 outcolor = textureCube( map, projectedWorldPosition ).rgb;
            #else
                vec3 direction = normalize( projectedWorldPosition );
                vec2 uv = equirectUv( direction );
                vec3 outcolor = texture2D( map, uv ).rgb;
            #endif
            gl_FragColor = vec4( outcolor, 1.0 );
            #include <tonemapping_fragment>
            #include <${m>=154?`colorspace_fragment`:`encodings_fragment`}>
        }
        `,u={map:{value:e},height:{value:t?.height||15},radius:{value:t?.radius||100}},d=new l(1,16),f=new p({uniforms:u,fragmentShader:c,vertexShader:`
        varying vec3 vWorldPosition;
        void main() 
        {
            vec4 worldPosition = ( modelMatrix * vec4( position, 1.0 ) );
            vWorldPosition = worldPosition.xyz;
            
            gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
        }
        `,side:2});super(d,f)}set radius(e){this.material.uniforms.radius.value=e}get radius(){return this.material.uniforms.radius.value}set height(e){this.material.uniforms.height.value=e}get height(){return this.material.uniforms.height.value}},v=e(n()),y=e=>e.current&&e.current.isScene,b=e=>y(e)?e.current:e;function x(e,t,n,r,a={}){var o,s;a={backgroundBlurriness:0,backgroundIntensity:1,backgroundRotation:[0,0,0],environmentIntensity:1,environmentRotation:[0,0,0],...a};let c=b(t||n),l=c.background,u=c.environment,d={backgroundBlurriness:c.backgroundBlurriness,backgroundIntensity:c.backgroundIntensity,backgroundRotation:((o=c.backgroundRotation)==null||o.clone==null?void 0:o.clone())??[0,0,0],environmentIntensity:c.environmentIntensity,environmentRotation:((s=c.environmentRotation)==null||s.clone==null?void 0:s.clone())??[0,0,0]};return e!==`only`&&(c.environment=r),e&&(c.background=r),i(c,a),()=>{e!==`only`&&(c.environment=u),e&&(c.background=l),i(c,d)}}function S({scene:e,background:t=!1,map:n,...r}){let i=s(e=>e.scene);return v.useLayoutEffect(()=>{if(n)return x(t,e,i,n,r)}),null}function C({background:e=!1,scene:t,blur:n,backgroundBlurriness:r,backgroundIntensity:i,backgroundRotation:a,environmentIntensity:o,environmentRotation:c,...l}){let u=h(l),d=s(e=>e.scene);return v.useLayoutEffect(()=>x(e,t,d,u,{backgroundBlurriness:n??r,backgroundIntensity:i,backgroundRotation:a,environmentIntensity:o,environmentRotation:c})),v.useEffect(()=>()=>{u.dispose()},[u]),null}function w({children:e,near:t=.1,far:n=1e3,resolution:i=256,frames:o=1,map:l,background:d=!1,blur:p,backgroundBlurriness:m,backgroundIntensity:h,backgroundRotation:g,environmentIntensity:_,environmentRotation:y,scene:b,files:w,path:T,preset:E=void 0,extensions:D}){let O=s(e=>e.gl),k=s(e=>e.scene),A=v.useRef(null),[j]=v.useState(()=>new f),M=v.useMemo(()=>{let e=new c(i);return e.texture.type=u,e},[i]);v.useEffect(()=>()=>{M.dispose()},[M]),v.useLayoutEffect(()=>{if(o===1){let e=O.autoClear;O.autoClear=!0,A.current.update(O,j),O.autoClear=e}return x(d,b,k,M.texture,{backgroundBlurriness:p??m,backgroundIntensity:h,backgroundRotation:g,environmentIntensity:_,environmentRotation:y})},[e,j,M.texture,b,k,d,o,O]);let N=1;return r(()=>{if(o===1/0||N<o){let e=O.autoClear;O.autoClear=!0,A.current.update(O,j),O.autoClear=e,N++}}),v.createElement(v.Fragment,null,a(v.createElement(v.Fragment,null,e,v.createElement(`cubeCamera`,{ref:A,args:[t,n,M]}),w||E?v.createElement(C,{background:!0,files:w,preset:E,path:T,extensions:D}):l?v.createElement(S,{background:!0,map:l,extensions:D}):null),j))}function T(e){let n=h(e),r=e.map||n;v.useMemo(()=>o({GroundProjectedEnvImpl:_}),[]),v.useEffect(()=>()=>{n.dispose()},[n]);let i=v.useMemo(()=>[r],[r]),a=e.ground?.height,s=e.ground?.radius,c=e.ground?.scale??1e3;return v.createElement(v.Fragment,null,v.createElement(S,t({},e,{map:r})),v.createElement(`groundProjectedEnvImpl`,{args:i,scale:c,height:a,radius:s}))}function E(e){return e.ground?v.createElement(T,e):e.map?v.createElement(S,e):e.children?v.createElement(w,e):v.createElement(C,e)}export{E as t};