import{C as e,c as t,d as n,g as r,k as i,m as a,n as o,p as s}from"./index-CdV2Oa5L.js";import{i as c,n as g,r as u,t as d}from"./SurfaceMaskSystem-BmVmqMbq.js";import{a as f,b,f as m,i as h,l,n as _,o as v,p,t as y,u as x}from"./Activity-C802HTO_.js";import{a as S}from"./DirectionalLight-Be09iPCU.js";var C=class t extends n{constructor(t=new u([new i(.5,.5),new i(-.5,.5),new i(-.5,-.5),new i(.5,-.5)]),n={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let r=this,a=[],o=[];for(let e=0,n=t.length;e<n;e++)c(t[e]);this.setAttribute(`position`,new s(a,3)),this.setAttribute(`uv`,new s(o,2)),this.computeVertexNormals();function c(t){let s=[],c=n.curveSegments===void 0?12:n.curveSegments,u=n.steps===void 0?1:n.steps,d=n.depth===void 0?1:n.depth,f=n.bevelEnabled===void 0||n.bevelEnabled,b=n.bevelThickness===void 0?.2:n.bevelThickness,m=n.bevelSize===void 0?b-.1:n.bevelSize,h=n.bevelOffset===void 0?0:n.bevelOffset,l=n.bevelSegments===void 0?3:n.bevelSegments,_=n.extrudePath,v=n.UVGenerator===void 0?w:n.UVGenerator,p,y=!1,x,S,C,T;_&&(p=_.getSpacedPoints(u),y=!0,f=!1,x=_.computeFrenetFrames(u,!1),S=new e,C=new e,T=new e),f||(h=m=b=l=0);let E=t.extractPoints(c),D=E.shape,O=E.holes;if(!g.isClockWise(D)){D=D.reverse();for(let e=0,t=O.length;e<t;e++){let t=O[e];g.isClockWise(t)&&(O[e]=t.reverse())}}let k=g.triangulateShape(D,O),A=D;for(let e=0,t=O.length;e<t;e++){let t=O[e];D=D.concat(t)}function j(e,t,n){return t||console.error(`THREE.ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let M=D.length,N=k.length;function P(e,t,n){let r,a,o,s=e.x-t.x,c=e.y-t.y,g=n.x-e.x,u=n.y-e.y,d=s*s+c*c,f=s*u-c*g;if(Math.abs(f)>2**-52){let f=Math.sqrt(d),b=Math.sqrt(g*g+u*u),m=t.x-c/f,h=t.y+s/f,l=n.x-u/b,_=n.y+g/b,v=((l-m)*u-(_-h)*g)/(s*u-c*g);r=m+s*v-e.x,a=h+c*v-e.y;let p=r*r+a*a;if(p<=2)return new i(r,a);o=Math.sqrt(p/2)}else{let e=!1;s>2**-52?g>2**-52&&(e=!0):s<-(2**-52)?g<-(2**-52)&&(e=!0):Math.sign(c)===Math.sign(u)&&(e=!0),e?(r=-c,a=s,o=Math.sqrt(d)):(r=s,a=c,o=Math.sqrt(d/2))}return new i(r/o,a/o)}let F=[];for(let e=0,t=A.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),F[e]=P(A[e],A[n],A[r]);let I=[],L,R=F.concat();for(let e=0,t=O.length;e<t;e++){let t=O[e];L=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),L[e]=P(t[e],t[r],t[i]);I.push(L),R=R.concat(L)}for(let e=0;e<l;e++){let t=e/l,n=b*Math.cos(t*Math.PI/2),r=m*Math.sin(t*Math.PI/2)+h;for(let e=0,t=A.length;e<t;e++){let t=j(A[e],F[e],r);V(t.x,t.y,-n)}for(let e=0,t=O.length;e<t;e++){let t=O[e];L=I[e];for(let e=0,i=t.length;e<i;e++){let i=j(t[e],L[e],r);V(i.x,i.y,-n)}}}let z=m+h;for(let e=0;e<M;e++){let t=f?j(D[e],R[e],z):D[e];y?(C.copy(x.normals[0]).multiplyScalar(t.x),S.copy(x.binormals[0]).multiplyScalar(t.y),T.copy(p[0]).add(C).add(S),V(T.x,T.y,T.z)):V(t.x,t.y,0)}for(let e=1;e<=u;e++)for(let t=0;t<M;t++){let n=f?j(D[t],R[t],z):D[t];y?(C.copy(x.normals[e]).multiplyScalar(n.x),S.copy(x.binormals[e]).multiplyScalar(n.y),T.copy(p[e]).add(C).add(S),V(T.x,T.y,T.z)):V(n.x,n.y,d/u*e)}for(let e=l-1;e>=0;e--){let t=e/l,n=b*Math.cos(t*Math.PI/2),r=m*Math.sin(t*Math.PI/2)+h;for(let e=0,t=A.length;e<t;e++){let t=j(A[e],F[e],r);V(t.x,t.y,d+n)}for(let e=0,t=O.length;e<t;e++){let t=O[e];L=I[e];for(let e=0,i=t.length;e<i;e++){let i=j(t[e],L[e],r);y?V(i.x,i.y+p[u-1].y,p[u-1].x+n):V(i.x,i.y,d+n)}}}(function(){let e=a.length/3;if(f){let e=0,t=M*e;for(let e=0;e<N;e++){let n=k[e];H(n[2]+t,n[1]+t,n[0]+t)}e=u+l*2,t=M*e;for(let e=0;e<N;e++){let n=k[e];H(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=k[e];H(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=k[e];H(t[0]+M*u,t[1]+M*u,t[2]+M*u)}}r.addGroup(e,a.length/3-e,0)})(),function(){let e=a.length/3,t=0;B(A,t),t+=A.length;for(let e=0,n=O.length;e<n;e++){let n=O[e];B(n,t),t+=n.length}r.addGroup(e,a.length/3-e,1)}();function B(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=u+l*2;e<n;e++){let n=M*e,a=M*(e+1);U(t+r+n,t+i+n,t+i+a,t+r+a)}}}function V(e,t,n){s.push(e),s.push(t),s.push(n)}function H(e,t,n){W(e),W(t),W(n);let i=a.length/3,o=v.generateTopUV(r,a,i-3,i-2,i-1);G(o[0]),G(o[1]),G(o[2])}function U(e,t,n,i){W(e),W(t),W(i),W(t),W(n),W(i);let o=a.length/3,s=v.generateSideWallUV(r,a,o-6,o-3,o-2,o-1);G(s[0]),G(s[1]),G(s[3]),G(s[1]),G(s[2]),G(s[3])}function W(e){a.push(s[e*3+0]),a.push(s[e*3+1]),a.push(s[e*3+2])}function G(e){o.push(e.x),o.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,n){let r=[];for(let t=0,i=e.shapes.length;t<i;t++){let i=n[e.shapes[t]];r.push(i)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new b[i.type]().fromJSON(i)),new t(r,e.options)}},w={generateTopUV:function(e,t,n,r,a){let o=t[n*3],s=t[n*3+1],c=t[r*3],g=t[r*3+1],u=t[a*3],d=t[a*3+1];return[new i(o,s),new i(c,g),new i(u,d)]},generateSideWallUV:function(e,t,n,r,a,o){let s=t[n*3],c=t[n*3+1],g=t[n*3+2],u=t[r*3],d=t[r*3+1],f=t[r*3+2],b=t[a*3],m=t[a*3+1],h=t[a*3+2],l=t[o*3],_=t[o*3+1],v=t[o*3+2];return Math.abs(c-d)<Math.abs(s-u)?[new i(s,1-g),new i(u,1-f),new i(b,1-h),new i(l,1-v)]:[new i(c,1-g),new i(d,1-f),new i(m,1-h),new i(_,1-v)]}},T=class extends n{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},E=`
uniform sampler2D dirt;
uniform sampler2D grain;
varying vec3 pos;
varying vec3 norm;
vec2 coord(vec2 point) {return point/vec2(6.8,4.2)+.5;}`;function D(e){return(t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[i],s=e[a];o.y>n!=s.y>n&&t<(s.x-o.x)*(n-o.y)/(s.y-o.y)+o.x&&(r=!r)}return r}}var O=class extends y{id;mask;stage={value:0};head=new o;foamBottle=new o;bonnet=new o;sprayer;jet;contains;jammed=!1;patches=new Float32Array(4);resistance=0;rest=new e;drag=0;phase=0;accent=new a({color:9037823,transparent:!0,opacity:.63});constructor(e){super(e===`restoration`?void 0:e===`lawn`?0x9ec545:0xa2e7ff),this.id=e,this.sprayer=e===`detailing`||e===`patio`}build(){this.ctx.audio.profile(this.sprayer?`spray`:this.id===`lawn`?`mower`:`grinder`),this.ctx.cameraRig.frameSubject({pitch:this.id===`detailing`?.08:.39,yaw:.105,roll:this.id===`restoration`?.44:-.025,width:7.55,height:7.22,lift:.068});let e={value:null},n=this.id===`restoration`,i=this.id===`detailing`;this.plane.constant=i?-.09:0,this.resistance=n?64:this.id===`lawn`?65:63;let a=function(e,n,i,a,o){return(s,c=0)=>new t({uniforms:{grain:{value:n},grainOffset:{value:n.offset},dirt:i,stage:a,albedo:{value:new r(s).convertLinearToSRGB()},style:{value:c},patches:{value:o}},userData:{treat:!0},defines:{[e.toUpperCase()]:1},vertexShader:`${E}
    void main() {
      pos=(modelMatrix*vec4(position,1.)).xyz;
      norm=mat3(modelMatrix)*normal;
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
    }`,fragmentShader:`${E}
    uniform vec3 albedo;
    uniform float stage;
    uniform float style;
    uniform vec4 patches;
    uniform vec2 grainOffset;
    void main() {
      vec2 uv=coord(pos.xy);
      vec4 mask=texture2D(dirt,uv);
      vec4 field=texture2D(grain,uv+grainOffset);
      vec4 grit=texture2D(grain,uv*2.6+grainOffset);
      float noise=.55*field.r+.28*field.g+.17*grit.b;
      vec3 n=normalize(norm);
      vec3 eye=normalize(cameraPosition-pos);
      vec3 r=reflect(-eye,n);
      float light=.49+.6*max(0.,dot(n,normalize(vec3(-.4,.75,.66))));
      float stripe=sin(9.*r.y+3.*r.x+pos.y*3.+pos.x*1.6);
      float gleam=smoothstep(.64,.99,stripe);
      vec3 base=albedo;
      vec3 stain=vec3(0.);
      float dirty=mask.r;
      #ifdef PATIO
        float lichen=smoothstep(.35,.76,field.r*.74+field.g*.43+grit.g*.12);
        float fissure=1.-smoothstep(.0,.032,abs(grit.r-.38)+field.b*.014);
        base*=(.73+field.g*.38+grit.b*.16)*(1.-.42*fissure*field.r);
        stain=mix(vec3(.145,.115,.065),vec3(.39,.48,.12),smoothstep(.17,.79,noise));
        stain*=.37+.97*grit.g+.24*field.b;
        stain=mix(stain,vec3(.29,.382,.128)*(.23+1.23*field.g+.39*grit.b),lichen);
        stain*=.69+.38*step(.18,noise)+.38*smoothstep(.66,.93,field.g);
        vec2 grout=abs(fract(pos.xy/vec2(1.06667,.8)+vec2(0.,.5))-.5);
        float bank=smoothstep(.34,.5,max(grout.x,grout.y));
        float tuft=smoothstep(.42,.85,field.r*.54+grit.g*.51+bank*.29);
        float spores=smoothstep(.79,.98,grit.b+.14*grit.g);
        stain=mix(stain,vec3(.17,.28,.036)*(.45+1.23*grit.g),tuft);
        stain+=spores*tuft*vec3(.36,.34,.12);
        base*=1.-bank*.23;
      #endif
      #ifdef LAWN
        base*=.72+.35*field.g+grit.b*.21;
        if(style>2.5) base*=.94+.16*step(.5,fract(pos.x*1.35));
        stain=vec3(.22,.31,.069)*(.48+noise);
        if(style<2.5) dirty*=.42;
      #endif
      #ifdef RESTORATION
        base*=.58+.52*gleam+.28*field.a;
        base+=vec3(.17)*smoothstep(.25,1.,stripe);
        vec3 rust=mix(vec3(.19,.084,.056),vec3(.81,.39,.126),smoothstep(.21,.79,noise));
        rust*=.45+.71*grit.g+.32*grit.b;
        float pit=1.-smoothstep(.13,.5,noise+.12*field.g);
        rust=mix(rust,vec3(.085,.061,.05),pit);
        rust+=vec3(.26,.17,.03)*smoothstep(.74,.97,field.g+grit.b*.17);
        float scale=smoothstep(.038,.09,abs(.48-field.r+.08*grit.g));
        rust*=.46+.54*scale;
        rust+=vec3(.31,.14,.03)*step(.82,grit.g)*(1.-scale);
        float streaks=texture2D(grain,uv*vec2(.4,4.)+grainOffset).a;
        base+=vec3(.22,.24,.28)*pow(gleam,4.)+vec3(.1)*(streaks-.5);
        vec3 raw=vec3(.39,.4,.42)*(.8+.34*field.a+.22*grit.b);
        stain=stage<.5 ? rust : raw;
        if(stage<.5) base=raw;
      #endif
      #ifdef DETAILING
        base*=.74+.24*smoothstep(-1.,1.,stripe);
        base+=.14*gleam+.12*pow(1.-abs(dot(eye,n)),2.);
        if(style==1.) base+=vec3(.2,.25,.31)*smoothstep(.6,1.9,pos.y)+gleam*.06;
        if(style==2.) base+=vec3(.3);
        float streak=texture2D(grain,uv*vec2(4.1,.37)).g;
        float mud=smoothstep(.32,.54,noise+.19*(streak-.51));
        mud=max(mud,smoothstep(.71,.91,grit.g+.06*field.r));
        base+=vec3(.24,.23,.21)*smoothstep(.82,.92,gleam)*max(0.,n.z);
        vec3 foam=vec3(.81,.91,.98)*(.83+.25*grit.g+.088*field.b);
        vec2 cell=pos.xy*vec2(14.,11.)+field.r*.53;
        float bubble=length(fract(cell)-.5);
        float rim=1.-smoothstep(.012,.067,abs(bubble-.32));
        float trail=smoothstep(.63,.82,streak+.14*grit.g);
        foam*=.86+.15*rim+.11*trail+.09*field.r;
        foam+=.11*rim*step(.51,fract(cell.y));
        mud=max(mud,trail*smoothstep(.3,.75,field.g));
        vec3 spots=mix(base,vec3(.43,.29,.16)*(.56+.84*field.g),mud);
        stain=stage<.5 ? spots : foam;
        if(stage<.5) base=mix(spots,foam,mask.b);
      #endif
      float distanceToPatch=min(distance(pos.xy,patches.xy),distance(pos.xy,patches.zw));
      float hardened=1.-smoothstep(.41,.6,distanceToPatch+.13*(field.g-.5));
      #ifdef DETAILING
        if(stage>.5) stain=mix(stain,vec3(.61,.71,.77)+.25*grit.b+.12*rim,hardened);
      #else
        if(stage<.5) stain*=1.-hardened*.46;
      #endif
      vec3 col=mix(base,stain,dirty)*light;
      col+=mask.g*(.18+.31*gleam)*vec3(.65,.84,1.);
      gl_FragColor=vec4(col,1.);
    }`})}(this.id,this.grain,e,this.stage,this.patches),o=function(e,t,n){if(e===`restoration`)return function(e,t){let n=new u;n.moveTo(-2.87,.87),n.bezierCurveTo(-2.18,1.57,-1.42,1.12,-1.14,.61),n.bezierCurveTo(-.92,.21,-.76,.27,1.29,.33),n.bezierCurveTo(1.7,.33,1.69,.86,2.3,.86),n.absarc(2.3,0,.86,Math.PI/2,-Math.PI/2,!0),n.bezierCurveTo(1.69,-.86,1.7,-.33,1.29,-.33),n.bezierCurveTo(-.52,-.29,-.98,-.23,-1.27,-.68),n.bezierCurveTo(-1.99,-1.73,-3.33,-1.04,-3.29,-.12),n.lineTo(-2.43,-.52),n.lineTo(-1.91,-.21),n.lineTo(-1.88,.42),n.closePath();let r=new c;for(let e=0;e<=24;e++){let t=e%2==0?.51:.437,n=e*Math.PI/12;e?r.lineTo(2.3+t*Math.cos(n),t*Math.sin(n)):r.moveTo(2.3+t,0)}n.holes.push(r);let i=t(0xb6c1ce);l(e,new C(n,{depth:.23,bevelThickness:.055,bevelSize:.05,bevelSegments:4,curveSegments:18}),i,0,0,-.285),h(e,t(8227739),.17,0,0,2.55,.38,.05,.025);for(let t=-4;t<=4;t++)h(e,i,.18+t*.158,0,.027,.054,.28,.024).rotation.z=-.39;m(e,i,2.3,0,-.012,.68,.035),p(e,7,2.8,-.41);let a=D(n.getPoints(12)),o=D(r.getPoints());return(e,t)=>Math.abs(t)<1.3&&a(e,t)&&!o(e,t)}(t,n);if(e===`detailing`)return function(e,t){let n=t(629672),r=t(2109507,1),i=v(1382689),a=t(9740972),o=t(1620412);h(e,i,0,-.4,-.71,5.2,1.94,1.2,.5),h(e,n,0,.98,-.74,4.55,1.95,1.08,.53),h(e,r,0,1.12,-.23,4.14,1.33,.29,.14),h(e,o,0,-.33,-.44,5.67,1.94,.9,.43),h(e,n,0,.1,-.02,3.48,.86,.14,.07),h(e,i,0,-.85,.038,3.17,.87,.15,.076);for(let t=-3;t<=3;t++)h(e,a,0,-.85+t*.092,.12,2.99,.025,.02);h(e,a,0,-1.39,-.13,5.56,.26,.53,.125),h(e,i,0,-1.41,.147,1.37,.39,.07),h(e,0xf0f0d7,0,-1.41,.181,1.26,.304,.029);for(let t=0;t<6;t++)h(e,i,-.46+.177*t,-1.41,.2,.097,.157,.012);for(let r of[-1,1]){let o=2.13*r;h(e,i,o,-1.44,-.62,.83,1.13,.86,.18),x(e,n,r*2.54,.82,-.44,.48,.223,.23),h(e,i,r*2.25,.71,-.43,.46,.15,.14),f(e,i,o,-.41,0,.474,.19),m(e,a,o,-.41,.1,.406,.058),x(e,t(0xffedc0,2),o,-.41,.1,.373,.373,.114),m(e,t(0xfffee2),o,-.41,.165,.299,.021);for(let t=-2;t<=2;t++){let n=Math.sqrt(.069-(t*.079)**2);h(e,a,o+t*.079,-.41,.2,.009,2*n,.016)}h(e,0xff8616,o,-1.04,-.005,.55,.135,.12),h(e,i,r*.98,.639,-.067,1.64,.04,.06).rotation.z=-.077}return m(e,a,0,-.29,.083,.123,.04),p(e,6,4,-1.34),(e,t)=>{let n=Math.abs(e);return t>.59?n<2.24&&t<1.91&&n+t<3.94||((n-2.54)/.48)**2+((t-.82)/.22)**2<1:t>-1.5&&n<2.8&&(t>-1.2||n>.69)}}(t,n);let r=e===`lawn`;h(t,r?4469545:3485995,0,0,-.235,6.46,4.04,.34,.095);let i=(r?[0x99553c,0xa26448,0xaa7252]:[0xc1b7a3,0xa8a7a4,0xd5c8ae]).map(e=>n(e)),a=r?2:5,o=r?13:6;for(let e=0;e<a;e++)for(let n=0;n<o;n++){let a=((n+.5)/o-.5)*6.4,s=r?e*3.52-1.76:(e-2)*.8;h(t,i[(n*5+e*7)%3],a,s,-.084,6.4/o-.015,r?.45:.782,.16)}if(r){for(let e of[-1,1])for(let n=-3;n<=3;n++)h(t,i[(n+3)%3],e*2.96,n*.435,-.085,.46,.415,.16);h(t,n(3571766,3),0,0,-.057,5.48,3.09,.125)}return p(t,7.7,5.4,-.49),(e,t)=>Math.abs(e)<(r?2.81:3.2)&&Math.abs(t)<(r?1.62:2)}(this.id,this.root,a);this.contains=o,n&&(this.flow.trace.contains=o);let g=(e,t)=>o((e-.5)*6.8,(t-.5)*4.2);this.mask=new d(g,512,i,(e,t)=>{let n=(e-.5)*6.8,r=(t-.5)*4.2,i=Math.hypot(n-this.patches[0],r-this.patches[1]),a=Math.hypot(n-this.patches[2],r-this.patches[3]),o=.53+.048*Math.cos(21*n+16*r)+.032*Math.sin(19*r);return Math.min(i,a)<o?this.resistance:0}),e.value=this.mask.texture,this.id===`lawn`&&function(e,n,r,i){let a=new T;a.setAttribute(`position`,new s([-.022,0,0,.022,0,0,-.015,.56,0,.015,.56,0,0,1,0],3)),a.setIndex([0,1,2,1,3,2,2,3,4]);let o=new Float32Array(66e3);for(let e=0;e<22e3;e++)o[e*3]=Math.random()*5.62-2.81,o[e*3+1]=Math.random()*3.24-1.62,o[e*3+2]=Math.random();a.setAttribute(`root`,new S(o,3)),a.instanceCount=22e3,l(e,a,new t({uniforms:{dirt:{value:n},offset:{value:r},patches:{value:i}},side:2,userData:{treat:!0},vertexShader:`${E}
      uniform vec2 offset;
      uniform vec4 patches;
      attribute vec3 root;
      varying vec3 tint;
      void main() {
        float uncut=texture2D(dirt,coord(root.xy)).r;
        float distanceToPatch=min(distance(root.xy,patches.xy),distance(root.xy,patches.zw));
        float dense=1.-smoothstep(.41,.6,distanceToPatch);
        vec2 phase=offset*6.283;
        float clump=.67+.46*sin(root.x*3.1+root.y+phase.x)*cos(root.y*6.2+phase.y)+dense*.28;
        float len=(.13+.59*root.z)*clump*uncut+.037*step(abs(root.x),2.72)*step(abs(root.y),1.53);
        float t=position.y;
        float bend=t*t*len;
        vec3 p=vec3(root.xy+vec2(position.x+.63*sin(root.z*73.+root.y)*bend,
          bend*(.34+.42*sin(root.x*5.))),t*len+.014);
        p.z-=.16*t*bend;
        tint=mix(vec3(.09,.24,.055),vec3(.69,.8,.2),root.z*.63+t*.36)*(.52+t*.53);
        tint=mix(tint,vec3(.43,.36,.13),smoothstep(.72,.92,root.z)*.58);
        tint*=1.-dense*uncut*.31;
        tint*=.71+.28*step(0.,position.x)+.13*sin(241.*root.z);
        pos=p;
        norm=vec3(0.,0.,1.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`varying vec3 pos; varying vec3 norm; varying vec3 tint; void main(){gl_FragColor=vec4(tint,1.);}`})).frustumCulled=!1}(this.root,this.mask.texture,this.grain.offset,this.patches),this.tool.add(this.head);let b=_(this.tool,this.sprayer?48344:0xff8521);if(this.id===`detailing`&&(b.add(this.foamBottle),f(this.foamBottle,8049879,.07,.69,.36,.141,.52,18,.19),f(this.foamBottle,0xffffff,.07,.69,.31,.173,.19)),this.id===`restoration`&&(this.head.add(this.bonnet),f(this.bonnet,0xf3ebcc,0,0,.156,1.04,.29),m(this.bonnet,0xfff2d9,0,0,.271,.94,.094)),this.sprayer){this.jet=f(b,this.accent,0,.27,0,.046,.54,30,.29),this.jet.rotation.x=0,f(b,2635584,0,.62,0,.094,.22).rotation.x=0,f(b,0xdbaa53,0,.56,0,.102,.065,8).rotation.x=0;for(let e=0;e<4;e++)m(b,5663094,0,.62+e*.044,0,.096,.011).rotation.x=Math.PI/2;m(this.head,this.accent,0,0,.016,1,.025)}else{if(f(this.head,this.id===`lawn`?4807008:this.accent,0,0,.12,.98,.18),this.id===`lawn`){m(this.head,0xe5bc59,0,0,.11,1,.051);for(let e=0;e<8;e++){let t=e*Math.PI/4;h(this.head,0xbdc7cb,Math.cos(t)*.95,Math.sin(t)*.95,.064,.28,.116,.077).rotation.z=t-.29}}else m(this.head,9782560,0,0,.1,.91,.09),f(this.head,0xd1cdc9,0,0,.34,.17,.072,6);f(this.head,2962749,0,0,.24,.81,.11);for(let e=0;e<4;e++){let t=e*Math.PI/2;h(this.head,0xff972d,Math.cos(t)*.5,Math.sin(t)*.5,.31,.23,.1,.055).rotation.z=t}}}layout(){let e=this.flow.service,t=e=>(Math.random()-.5)*e,n=Math.random()<.5?1:-1;if(this.id===`restoration`)this.patches.set([-1.49+t(.47),t(.65),.74+t(1.43),t(.3)]),e.setSites([[-2.01+t(.4),.8+t(.24),.06],[-1.68+t(.38),-.58+t(.21),.06],[t(1.1),t(.22),.07],[1.63,t(.38),.062],[2.94,t(.37),.055]]);else if(this.id===`detailing`)this.patches.set([t(3.2),1.1+t(.71),n*(2.08+t(.66)),-.38+t(.7)]),e.setSites([[-1.33+t(.78),1.16+t(.55),-.07],[1.31+t(.78),1.26+t(.55),-.07],[t(1.34),.06,.09],[-2.25,-.46+t(.28),.25],[2.25,-.46+t(.28),.25]]),e.setSites([[-2.15,-.4,.24],[-1.4,-.54,.18],[1.4,-.54,.18],[2.15,-.4,.24]],`brush`);else{if(this.patches.set([-1.35+t(1.74),t(2),1.35+t(1.74),t(2)]),this.id===`lawn`){e.setSites([[-2.09+t(1),1.72,.05],[2.17+t(1),1.72,.05],[-2.09+t(1),-1.72,.05],[2.17+t(1),-1.72,.05]]),e.setSites([[-1.91,.54+t(1),.48],[-.63+t(.7),-1+t(.7),.56],[1.03+t(.7),.96+t(.7),.46],[2.03,-.43+t(1),.44]],`first`);return}e.setSites([[-2.18+t(.85),.97+t(.92),.05],[t(.92),1.02+t(.92),.06],[2.2+t(.85),.91+t(.92),.05],[-1.52+t(1),-.96+t(1),.06],[1.53+t(1),-.96+t(1),.06]])}}restore(){this.grain.offset.set(Math.random(),Math.random()),this.layout(),this.mask.reset(),this.stage.value=0,this.bonnet.visible=!1,this.foamBottle.visible=!0,this.accent.color.setHex(this.sprayer?0x9ce5ff:0xd77729)}equipped(e){e===`second`&&(this.mask.reset(),this.stage.value=1,this.bonnet.visible=!0,this.foamBottle.visible=!1,this.accent.color.setHex(this.sprayer?6994687:0xffeed9))}drop(){this.jammed=!1,this.drag=this.phase=0}get width(){let e=Math.min(.26,this.flow.dwellTime*(this.sprayer?.46:.23));return this.radius*(.72+this.flow.load*.0056+e)}stamp(e,t){let n=this.id===`detailing`,r=n?this.stage.value===1:this.stage.value===0,i=this.flow.pose,a=Math.max(0,this.flow.dwellTime-.38)*13,o=this.id===`patio`?this.flow.service.surface.sample(e.x,e.y,1):0,s=(.59+.41*this.flow.bite)*(1+o*.13),c=this.flow.load*s+a,g=this.mask.paint(e.x/6.8+.5,e.y/4.2+.5,this.width/6.8,this.width/4.2,r?c:255,i);return this.flow.trace.apply(e,this.width,t,this.flow.load,g>0||this.mask.resisted),this.mask.resisted&&(this.drag=1,this.flow.note(this.id===`lawn`?`密草压住刀盘，按住慢剪或调至 65`:this.id===`restoration`?`砂轮受阻，顺箭头缓推或按住磨削`:n?`厚泡沫挡住水束，按住冲散`:`苔根牢固，顺箭头慢扫或按住冲洗`)),g}get previewHeight(){return this.id===`detailing`?.24:.038}poseTool(){this.jet&&(this.jet.visible=this.pressed);let e=this.flow.pose;this.head.rotation.x=-e.pitch,this.head.scale.set(this.width*e.cross,this.width*e.stretch,this.width)}contact(e,t){if(this.poseTool(),this.tool.position.copy(this.point),this.tool.position.z=this.previewHeight,this.rest.copy(this.tool.position),this.jammed&&this.flow.load<=this.flow.step.max&&(this.jammed=!1),!this.flow.accept()){this.flow.trace.apply(this.point,this.width,.14,this.flow.load,!1)&&this.contains(this.point.x,this.point.y)&&(this.jammed=this.flow.load>this.flow.step.max,this.play(62,.12,.19),this.flow.load>this.flow.step.max&&((this.id!==`detailing`||this.stage.value===1)&&this.flow.mark(this.point),this.burst(this.point,12))),this.breakStroke();return}let n=this.sweep(t.time);this.drag&&!n&&this.play(130,.1),this.guideMask(this.mask,6.8,4.2),this.progress(this.mask.progress)}animate(e){if(this.mask.update(e),!this.pressed||!this.tool.visible)return;this.phase+=e*(this.sprayer?71:93),this.drag=Math.max(0,this.drag-3.6*e);let t=this.jammed?1:this.drag*(.44+.22*Math.sin(this.phase)),n=this.flow.pose;this.tool.position.copy(this.rest).addScaledVector(n.direction,-.13*t),this.tool.position.z+=t*(this.jammed?.31:.09),n.orient(this.tool,.12*t),this.jammed||(this.sprayer?this.contains(this.point.x,this.point.y)&&this.burst(this.tool.position,2):this.head.rotation.z+=e*30*n.efficiency*(1-.76*this.drag))}dispose(){this.id===`lawn`&&this.accent.dispose(),this.mask?.dispose(),super.dispose()}};export{O as Wash};