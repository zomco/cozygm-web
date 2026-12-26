import{T as e,g as t,h as n,i as r,j as i,o as a,p as o,u as s,v as c}from"./index-V-8X079q.js";import{i as l,n as u,r as v,t as m}from"./SurfaceMaskSystem-B0tq6187.js";import{T,_,c as h,d,f,g,i as y,l as b,p,s as S,t as C,u as w}from"./Activity-C1AtEoPG.js";import{t as x}from"./ContactSurface-Bz0WeNPf.js";import{a as E}from"./DirectionalLight-BkkyIZ3H.js";var D=class t extends o{constructor(t=new v([new i(.5,.5),new i(-.5,.5),new i(-.5,-.5),new i(.5,-.5)]),r={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:t,options:r},t=Array.isArray(t)?t:[t];let a=this,o=[],s=[];for(let e=0,n=t.length;e<n;e++)c(t[e]);this.setAttribute(`position`,new n(o,3)),this.setAttribute(`uv`,new n(s,2)),this.computeVertexNormals();function c(t){let n=[],c=r.curveSegments===void 0?12:r.curveSegments,l=r.steps===void 0?1:r.steps,v=r.depth===void 0?1:r.depth,m=r.bevelEnabled===void 0||r.bevelEnabled,T=r.bevelThickness===void 0?.2:r.bevelThickness,_=r.bevelSize===void 0?T-.1:r.bevelSize,h=r.bevelOffset===void 0?0:r.bevelOffset,d=r.bevelSegments===void 0?3:r.bevelSegments,f=r.extrudePath,g=r.UVGenerator===void 0?O:r.UVGenerator,y,b=!1,p,S,C,w;f&&(y=f.getSpacedPoints(l),b=!0,m=!1,p=f.computeFrenetFrames(l,!1),S=new e,C=new e,w=new e),m||(h=_=T=d=0);let x=t.extractPoints(c),E=x.shape,D=x.holes;if(!u.isClockWise(E)){E=E.reverse();for(let e=0,t=D.length;e<t;e++){let t=D[e];u.isClockWise(t)&&(D[e]=t.reverse())}}let k=u.triangulateShape(E,D),A=E;for(let e=0,t=D.length;e<t;e++){let t=D[e];E=E.concat(t)}function j(e,t,n){return t||console.error(`THREE.ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let M=E.length,N=k.length;function P(e,t,n){let r,a,o,s=e.x-t.x,c=e.y-t.y,l=n.x-e.x,u=n.y-e.y,v=s*s+c*c,m=s*u-c*l;if(Math.abs(m)>2**-52){let m=Math.sqrt(v),T=Math.sqrt(l*l+u*u),_=t.x-c/m,h=t.y+s/m,d=n.x-u/T,f=n.y+l/T,g=((d-_)*u-(f-h)*l)/(s*u-c*l);r=_+s*g-e.x,a=h+c*g-e.y;let y=r*r+a*a;if(y<=2)return new i(r,a);o=Math.sqrt(y/2)}else{let e=!1;s>2**-52?l>2**-52&&(e=!0):s<-(2**-52)?l<-(2**-52)&&(e=!0):Math.sign(c)===Math.sign(u)&&(e=!0),e?(r=-c,a=s,o=Math.sqrt(v)):(r=s,a=c,o=Math.sqrt(v/2))}return new i(r/o,a/o)}let F=[];for(let e=0,t=A.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),F[e]=P(A[e],A[n],A[r]);let I=[],L,R=F.concat();for(let e=0,t=D.length;e<t;e++){let t=D[e];L=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),L[e]=P(t[e],t[r],t[i]);I.push(L),R=R.concat(L)}for(let e=0;e<d;e++){let t=e/d,n=T*Math.cos(t*Math.PI/2),r=_*Math.sin(t*Math.PI/2)+h;for(let e=0,t=A.length;e<t;e++){let t=j(A[e],F[e],r);V(t.x,t.y,-n)}for(let e=0,t=D.length;e<t;e++){let t=D[e];L=I[e];for(let e=0,i=t.length;e<i;e++){let i=j(t[e],L[e],r);V(i.x,i.y,-n)}}}let z=_+h;for(let e=0;e<M;e++){let t=m?j(E[e],R[e],z):E[e];b?(C.copy(p.normals[0]).multiplyScalar(t.x),S.copy(p.binormals[0]).multiplyScalar(t.y),w.copy(y[0]).add(C).add(S),V(w.x,w.y,w.z)):V(t.x,t.y,0)}for(let e=1;e<=l;e++)for(let t=0;t<M;t++){let n=m?j(E[t],R[t],z):E[t];b?(C.copy(p.normals[e]).multiplyScalar(n.x),S.copy(p.binormals[e]).multiplyScalar(n.y),w.copy(y[e]).add(C).add(S),V(w.x,w.y,w.z)):V(n.x,n.y,v/l*e)}for(let e=d-1;e>=0;e--){let t=e/d,n=T*Math.cos(t*Math.PI/2),r=_*Math.sin(t*Math.PI/2)+h;for(let e=0,t=A.length;e<t;e++){let t=j(A[e],F[e],r);V(t.x,t.y,v+n)}for(let e=0,t=D.length;e<t;e++){let t=D[e];L=I[e];for(let e=0,i=t.length;e<i;e++){let i=j(t[e],L[e],r);b?V(i.x,i.y+y[l-1].y,y[l-1].x+n):V(i.x,i.y,v+n)}}}(function(){let e=o.length/3;if(m){let e=0,t=M*e;for(let e=0;e<N;e++){let n=k[e];H(n[2]+t,n[1]+t,n[0]+t)}e=l+d*2,t=M*e;for(let e=0;e<N;e++){let n=k[e];H(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=k[e];H(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=k[e];H(t[0]+M*l,t[1]+M*l,t[2]+M*l)}}a.addGroup(e,o.length/3-e,0)})(),function(){let e=o.length/3,t=0;B(A,t),t+=A.length;for(let e=0,n=D.length;e<n;e++){let n=D[e];B(n,t),t+=n.length}a.addGroup(e,o.length/3-e,1)}();function B(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=l+d*2;e<n;e++){let n=M*e,a=M*(e+1);U(t+r+n,t+i+n,t+i+a,t+r+a)}}}function V(e,t,r){n.push(e),n.push(t),n.push(r)}function H(e,t,n){W(e),W(t),W(n);let r=o.length/3,i=g.generateTopUV(a,o,r-3,r-2,r-1);G(i[0]),G(i[1]),G(i[2])}function U(e,t,n,r){W(e),W(t),W(r),W(t),W(n),W(r);let i=o.length/3,s=g.generateSideWallUV(a,o,i-6,i-3,i-2,i-1);G(s[0]),G(s[1]),G(s[3]),G(s[1]),G(s[2]),G(s[3])}function W(e){o.push(n[e*3+0]),o.push(n[e*3+1]),o.push(n[e*3+2])}function G(e){s.push(e.x),s.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,n){let r=[];for(let t=0,i=e.shapes.length;t<i;t++){let i=n[e.shapes[t]];r.push(i)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new T[i.type]().fromJSON(i)),new t(r,e.options)}},O={generateTopUV:function(e,t,n,r,a){let o=t[n*3],s=t[n*3+1],c=t[r*3],l=t[r*3+1],u=t[a*3],v=t[a*3+1];return[new i(o,s),new i(c,l),new i(u,v)]},generateSideWallUV:function(e,t,n,r,a,o){let s=t[n*3],c=t[n*3+1],l=t[n*3+2],u=t[r*3],v=t[r*3+1],m=t[r*3+2],T=t[a*3],_=t[a*3+1],h=t[a*3+2],d=t[o*3],f=t[o*3+1],g=t[o*3+2];return Math.abs(c-v)<Math.abs(s-u)?[new i(s,1-l),new i(u,1-m),new i(T,1-h),new i(d,1-g)]:[new i(c,1-l),new i(v,1-m),new i(_,1-h),new i(f,1-g)]}},k=class extends o{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},A=2.67,j=5.51;function M(e){return Math.max(0,e-.48)}function N(e){return A-.055*(e+.17)**2-.31*M(e)}function P(e,t){return-.04*e*e-.064*(t+.3)**2-1.42*M(t)}function F(e,t){return N(t)-A-.012*e*e}function I(e,t,n,r,i,o,s,c=0,l=!1){let u=new a(1,1,44,28),{position:v,uv:m}=u.attributes;for(let e=0;e<v.count;e++){let t=o+m.getY(e)*(s-o),a=(r+m.getX(e)*(i-r))*(l?N(t)/A:1);v.setXYZ(e,a,t,n.height(a,t)+c)}u.computeVertexNormals(),t.side=2,f(e,u,t)}function L(e){let t=b(1513755,11,2237477),n=b(0xb9c2c6,86,0xcacdd2);h(e,t,0,0,0,.953,.64),g(e,t,0,0,.24,.805,.17),h(e,2699320,0,0,.329,.639,.069),g(e,n,0,0,.368,.631,.052),h(e,n,0,0,.388,.162,.09);for(let t=0;t<10;t++){let r=w(e);r.rotation.z=t*Math.PI/5,S(r,n,.033,.36,.391,.089,.477,.057).rotation.z=.15}}function R(e,t,n,r,i){function o(e){return n?j+P(N(e),e):4.42-(e-.48)*.91}let s=new a(1,1,16,24),{position:c,uv:l}=s.attributes,u=[];for(let e=0;e<c.count;e++){let n=.48+1.41*l.getY(e),r=l.getX(e),i=2.61+r*(o(n)-2.61),a=N(n)-A-.082*(1-r);c.setXYZ(e,t*i,n,a),r===1&&u.push([t*i,n,a])}s.computeVertexNormals(),i.side=2,f(e,s,i),d(e,r,.089,u),d(e,r,.067,[[t*2.52,1.88,-.73],u[0]])}function z(t){let n=[];return{title:`整车进度`,overview:{yaw:.83,pitch:-.23,roll:0,width:16,height:11.8,lift:.094,turn:Math.PI,elevation:.55,maxPitch:0},zones:[{label:`前脸`,center:new e(0,0,j),game:t(0)},{label:`左车门`,center:new e(A,0,0),yaw:Math.PI/2,game:t(1)},{label:`右车门`,center:new e(-2.67,0,0),yaw:-Math.PI/2,game:t(-1)}],build(e){{let t=n,r=b(884881,81,0xaababf),i=b(1647409),a=b(1452091,91,0x9ca5c5);S(e,i,0,-.69,-.02,4.7,1.48,10.38,.47),S(e,r,0,-.19,-.035,4.63,1.22,10.37,.42),S(e,r,0,1.87,-.044,3.92,.183,6.41,.091);let o=new x((e,t)=>-4.42+(t-.48)*.91);I(w(e),a,o,-2.67,A,.48,1.89,0,!0),S(e,r,0,.393,-4.71,4.99,.23,1.29,.109),S(e,r,0,.22,-4.66,4.89,.38,1.41,.16),S(e,r,0,.314,4.03,4.98,.253,2.37,.12),S(e,r,0,-.53,-5.24,5.15,1.65,.27,.12),S(e,i,0,-1.34,-5.3,5.03,.22,.33);for(let t of[-1,1]){let n=w(e,t*A);n.rotation.y=t*Math.PI/2;let o=new x(F);for(let e of[-1,1]){let s=e*t,c=w(n,s*3.79,-1.25,-.11);L(c);let l=[];for(let e=0;e<=24;e++){let t=e*Math.PI/24;l.push([1.077*Math.cos(t),1.077*Math.sin(t),.237])}d(c,i,.084,l),I(n,r,o,s<0?-5.23:2.62,s<0?-2.62:5.23,-1.42,.49),R(n,s,e<0,r,a),d(n,r,.084,[[s*2.51,.49,0],[s*4.3,.44,-.202],[s*5.2,.37,-.31]])}S(n,i,-t*2.24,.62,.034,.22,.13,.61),p(n,r,-t*2.25,.78,.39,.33,.2,.39),S(e,0xcf2117,t*1.72,-.34,-5.406,1.27,.39,.19),S(e,0xe1bb97,t*1.72,-.42,-5.511,.79,.095,.044)}let s=_(e,7,13,0);s.position.y=-2.214,s.rotation.x=-Math.PI/2;let c=b(4344405,17),l=b(0xe4a241);S(e,c,0,-2.36,0,78,.23,78);for(let n of[-1,1]){S(e,l,n*4,-2.234,0,.11,.015,24),S(e,i,n*5.71,-2.233,0,.74,.015,24);for(let t=-15;t<=15;t++)S(e,c,n*5.71,-2.222,t*.49,.72,.01,.095);let r=w(e);t.push(r),S(r,i,n*9,2,0,.36,9,24);for(let e of[-8,-4,0,4,8])S(r,c,n*8.74,2,e,.33,9,.71),S(r,0xc0eaff,n*8.5,2,e,.29,5,.24)}let u=w(e);t.push(u),S(u,c,0,2,-11,18,9,.49);for(let e=-3;e<=8;e++)S(u,i,0,e*.73,-10.73,18,.046,.09)}},visibility(e){n[0].visible=e.x>-8,n[1].visible=e.x<8,n[2].visible=e.z>-10}}}var B=`
uniform sampler2D dirt;
uniform sampler2D grain;
varying vec3 pos;
varying vec3 norm;
vec2 coord(vec2 point) {return point/vec2(6.8,4.2)+.5;}`;function V(e){return(t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[i],s=e[a];o.y>n!=s.y>n&&t<(s.x-o.x)*(n-o.y)/(s.y-o.y)+o.x&&(r=!r)}return r}}var H=class extends C{id;side;mask;stage={value:0};head=new r;foamBottle=new r;bonnet=new r;sprayer;jet;contains;jammed=!1;patches=new Float32Array(4);resistance=0;rest=new e;drag=0;phase=0;accent=new t({color:9037823,transparent:!0,opacity:.63});constructor(e,t=0){super(e===`restoration`?void 0:e===`lawn`?0x9ec545:0xa2e7ff,e===`detailing`?7204+t:void 0),this.id=e,this.side=t,this.sprayer=e===`detailing`||e===`patio`}build(){this.ctx.audio.profile(this.sprayer?`spray`:this.id===`lawn`?`mower`:`grinder`),this.section||this.ctx.cameraRig.frameSubject({pitch:this.id===`detailing`?.08:.39,yaw:.105,roll:this.id===`restoration`?.44:-.025,width:7.55,height:7.22,lift:.068});let e={value:null},t=this.id===`restoration`,r=this.id===`detailing`;this.plane.constant=r?-.09:0,this.resistance=t?64:this.id===`lawn`?65:63;let i=function(e,t,n,r,i){return(a,o=0)=>new s({uniforms:{grain:{value:t},grainOffset:{value:t.offset},dirt:n,stage:r,albedo:{value:new c(a).convertLinearToSRGB()},style:{value:o},patches:{value:i}},userData:{treat:!0},defines:{[e.toUpperCase()]:1},vertexShader:`${B}
    uniform mat4 toLocal;
    void main() {
      vec4 world=modelMatrix*vec4(position,1.);
      pos=(toLocal*world).xyz;
      norm=mat3(modelMatrix)*normal;
      gl_Position=projectionMatrix*viewMatrix*world;
    }`,fragmentShader:`${B}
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
      vec3 eye=normalize(cameraPosition-(toWorld*vec4(pos,1.)).xyz);
      vec3 r=reflect(-eye,n);
      float light=.49+.6*max(0.,dot(n,normalize(vec3(-.4,.75,.66))));
      #ifdef DETAILING
        light=.77+.34*abs(dot(n,normalize(vec3(-.4,.75,.66))));
      #endif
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
        float mud=smoothstep(.37,.69,noise+.19*(streak-.51));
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
        float adhesion=style==1. ? .62 : style==2. ? .38 : .87;
        vec3 spots=mix(base,vec3(.43,.29,.16)*(.56+.84*field.g),mud*adhesion);
        stain=stage<.5 ? spots : foam;
        if(stage<.5) base=mix(spots,foam,mask.b);
        if(before>.5) { base = spots; stain=spots; mask.g=0.; }
      #endif
      float distanceToPatch=min(distance(pos.xy,patches.xy),distance(pos.xy,patches.zw));
      float hardened=1.-smoothstep(.41,.6,distanceToPatch+.13*(field.g-.5));
      #ifdef DETAILING
        if(before<.5 && stage>.5) stain=mix(stain,vec3(.61,.71,.77)+.25*grit.b+.12*rim,hardened);
      #else
        if(stage<.5) stain*=1.-hardened*.46;
      #endif
      vec3 col=mix(base,stain,dirty)*light;
      col+=mask.g*(.18+.31*gleam)*vec3(.65,.84,1.);
      gl_FragColor=vec4(col,1.);
    }`})}(this.id,this.grain,e,this.stage,this.patches),a=r?function(e){return new x(e?F:P)}(!!this.side):void 0;this.flow.pose.surface=a,this.root.userData.mirrored=this.side<0;let o=a?function(e,t,n,r){let i=t(1083033),a=t(1583934,1),o=t(1251357),s=t(0xaab5bd),c=n?2.62:A;if(I(e,i,r,-c,c,-1.47,1.89,0,!n),I(e,o,r,-c+.08,c-.08,.49,1.79,.019,!n),I(e,a,r,-c+.16,c-.16,.57,1.72,.035,!n),I(e,s,r,-c,c,.43,.48,.037),I(e,o,r,-c,c,-1.47,-1.32,.035),I(e,i,r,-c,c,.1,.152,.04),n){for(let t of[-2.57,.14,2.57])I(e,o,r,t-.019,t+.019,-1.33,.5,.036),I(e,o,r,t-.1,t+.1,.48,1.82,.052);for(let t of[-1.94,.48]){let n=e.userData.mirrored?-t:t,i=r.height(n,-.05);p(e,o,n,-.055,i,.34,.115,.056),S(e,s,n,-.013,i+.072,.59,.089,.092)}return(e,t)=>Math.abs(e)<c&&t>-1.47&&t<1.89}I(e,o,r,-1.48,1.48,-.99,-.2,.047);for(let t=0;t<8;t++)I(e,s,r,-1.42,1.42,-.95+t*.1,-.923+t*.1,.058);S(e,s,0,-1.13,.027,1.54,.35,.08),S(e,o,0,-1.13,.078,1.41,.28,.036);for(let n of[-1,1]){let r=w(e,n*2.04,-.44,P(n*2.04,-.44));r.rotation.y=n*.15,h(r,o,0,0,.033,.479,.13),g(r,s,0,0,.103,.415,.05),p(r,t(0xffedc0,2),0,0,.094,.37,.37,.116),g(r,t(0xfffee2),0,0,.164,.299,.023);for(let e=-2;e<=2;e++)S(r,s,.091*e,0,.193,.011,.44,.02);S(r,t(0xf68216),0,-.62,.038,.61,.138,.093),S(e,o,n*1.14,.655,P(1.14,.655)+.064,1.76,.051,.096).rotation.y=n*.09}return g(e,s,0,-.29,.116,.153,.045),(e,t)=>Math.abs(e)<N(t)&&t>-1.47&&t<1.89}(this.root,i,!!this.side,a):function(e,t,n){if(e===`restoration`)return function(e,t){let n=new v;n.moveTo(-2.87,.87),n.bezierCurveTo(-2.18,1.57,-1.42,1.12,-1.14,.61),n.bezierCurveTo(-.92,.21,-.76,.27,1.29,.33),n.bezierCurveTo(1.7,.33,1.69,.86,2.3,.86),n.absarc(2.3,0,.86,Math.PI/2,-Math.PI/2,!0),n.bezierCurveTo(1.69,-.86,1.7,-.33,1.29,-.33),n.bezierCurveTo(-.52,-.29,-.98,-.23,-1.27,-.68),n.bezierCurveTo(-1.99,-1.73,-3.33,-1.04,-3.29,-.12),n.lineTo(-2.43,-.52),n.lineTo(-1.91,-.21),n.lineTo(-1.88,.42),n.closePath();let r=new l;for(let e=0;e<=24;e++){let t=e%2==0?.51:.437,n=e*Math.PI/12;e?r.lineTo(2.3+t*Math.cos(n),t*Math.sin(n)):r.moveTo(2.3+t,0)}n.holes.push(r);let i=t(0xb6c1ce);f(e,new D(n,{depth:.23,bevelThickness:.055,bevelSize:.05,bevelSegments:4,curveSegments:18}),i,0,0,-.285),S(e,t(8227739),.17,0,0,2.55,.38,.05,.025);for(let t=-4;t<=4;t++)S(e,i,.18+t*.158,0,.027,.054,.28,.024).rotation.z=-.39;g(e,i,2.3,0,-.012,.68,.035),_(e,7,2.8,-.41);let a=V(n.getPoints(12)),o=V(r.getPoints());return(e,t)=>Math.abs(t)<1.3&&a(e,t)&&!o(e,t)}(t,n);let r=e===`lawn`;S(t,r?4469545:3485995,0,0,-.235,6.46,4.04,.34,.095);let i=(r?[0x99553c,0xa26448,0xaa7252]:[0xc1b7a3,0xa8a7a4,0xd5c8ae]).map(e=>n(e)),a=r?2:5,o=r?13:6;for(let e=0;e<a;e++)for(let n=0;n<o;n++){let a=((n+.5)/o-.5)*6.4,s=r?e*3.52-1.76:(e-2)*.8;S(t,i[(n*5+e*7)%3],a,s,-.084,6.4/o-.015,r?.45:.782,.16)}if(r){for(let e of[-1,1])for(let n=-3;n<=3;n++)S(t,i[(n+3)%3],e*2.96,n*.435,-.085,.46,.415,.16);S(t,n(3571766,3),0,0,-.057,5.48,3.09,.125)}return _(t,7.7,5.4,-.49),(e,t)=>Math.abs(e)<(r?2.81:3.2)&&Math.abs(t)<(r?1.62:2)}(this.id,this.root,i);this.contains=o,(t||r)&&(this.flow.trace.contains=o);let u=(e,t)=>o((e-.5)*6.8,(t-.5)*4.2);this.mask=new m(u,512,r,(e,t)=>{let n=(e-.5)*6.8,r=(t-.5)*4.2,i=Math.hypot(n-this.patches[0],r-this.patches[1]),a=Math.hypot(n-this.patches[2],r-this.patches[3]),o=.53+.048*Math.cos(21*n+16*r)+.032*Math.sin(19*r);return Math.min(i,a)<o?this.resistance:0}),e.value=this.mask.texture,this.id===`lawn`&&function(e,t,r,i){let a=new k;a.setAttribute(`position`,new n([-.022,0,0,.022,0,0,-.015,.56,0,.015,.56,0,0,1,0],3)),a.setIndex([0,1,2,1,3,2,2,3,4]);let o=new Float32Array(66e3);for(let e=0;e<22e3;e++)o[e*3]=Math.random()*5.62-2.81,o[e*3+1]=Math.random()*3.24-1.62,o[e*3+2]=Math.random();a.setAttribute(`root`,new E(o,3)),a.instanceCount=22e3,f(e,a,new s({uniforms:{dirt:{value:t},offset:{value:r},patches:{value:i}},side:2,userData:{treat:!0},vertexShader:`${B}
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
      }`,fragmentShader:`varying vec3 pos; varying vec3 norm; varying vec3 tint; void main(){gl_FragColor=vec4(tint,1.);}`})).frustumCulled=!1}(this.root,this.mask.texture,this.grain.offset,this.patches),this.tool.add(this.head);let T=y(this.tool,this.sprayer?48344:0xff8521);if(this.id===`detailing`&&(T.add(this.foamBottle),h(this.foamBottle,8049879,.07,.69,.36,.141,.52,18,.19),h(this.foamBottle,0xffffff,.07,.69,.31,.173,.19)),this.id===`restoration`&&(this.head.add(this.bonnet),h(this.bonnet,0xf3ebcc,0,0,.156,1.04,.29),g(this.bonnet,0xfff2d9,0,0,.271,.94,.094)),this.sprayer){this.jet=h(T,this.accent,0,.27,0,.046,.54,30,.29),this.jet.rotation.x=0,h(T,2635584,0,.62,0,.094,.22).rotation.x=0,h(T,0xdbaa53,0,.56,0,.102,.065,8).rotation.x=0;for(let e=0;e<4;e++)g(T,5663094,0,.62+e*.044,0,.096,.011).rotation.x=Math.PI/2;g(this.head,this.accent,0,0,.016,1,.025)}else{if(h(this.head,this.id===`lawn`?4807008:this.accent,0,0,.12,.98,.18),this.id===`lawn`){g(this.head,0xe5bc59,0,0,.11,1,.051);for(let e=0;e<8;e++){let t=e*Math.PI/4;S(this.head,0xbdc7cb,Math.cos(t)*.95,Math.sin(t)*.95,.064,.28,.116,.077).rotation.z=t-.29}}else g(this.head,9782560,0,0,.1,.91,.09),h(this.head,0xd1cdc9,0,0,.34,.17,.072,6);h(this.head,2962749,0,0,.24,.81,.11);for(let e=0;e<4;e++){let t=e*Math.PI/2;S(this.head,0xff972d,Math.cos(t)*.5,Math.sin(t)*.5,.31,.23,.1,.055).rotation.z=t}}}layout(){let e=this.flow.service,t=e=>(this.random()-.5)*e,n=this.random()<.5?1:-1;if(this.id===`restoration`)this.patches.set([-1.49+t(.47),t(.65),.74+t(1.43),t(.3)]),e.setSites([[-2.01+t(.4),.8+t(.24),.06],[-1.68+t(.38),-.58+t(.21),.06],[t(1.1),t(.22),.07],[1.63,t(.38),.062],[2.94,t(.37),.055]]);else if(this.id===`detailing`)this.patches.set([t(3.2),1.1+t(.71),n*(2.08+t(.66)),-.38+t(.7)]),e.setSites([[-1.33+t(.78),1.16+t(.55),-.07],[1.31+t(.78),1.26+t(.55),-.07],[t(1.34),.06,.09],[-2.25,-.46+t(.28),.25],[2.25,-.46+t(.28),.25]]),e.setSites(this.side?[[-2.11,-.04,0],[.17,-.05,0],[2.11,-.04,0],[0,.51,0]]:[[-2.15,-.4,.24],[-1.4,-.54,.18],[1.4,-.54,.18],[2.15,-.4,.24]],`brush`);else{if(this.patches.set([-1.35+t(1.74),t(2),1.35+t(1.74),t(2)]),this.id===`lawn`){e.setSites([[-2.09+t(1),1.72,.05],[2.17+t(1),1.72,.05],[-2.09+t(1),-1.72,.05],[2.17+t(1),-1.72,.05]]),e.setSites([[-1.91,.54+t(1),.48],[-.63+t(.7),-1+t(.7),.56],[1.03+t(.7),.96+t(.7),.46],[2.03,-.43+t(1),.44]],`first`);return}e.setSites([[-2.18+t(.85),.97+t(.92),.05],[t(.92),1.02+t(.92),.06],[2.2+t(.85),.91+t(.92),.05],[-1.52+t(1),-.96+t(1),.06],[1.53+t(1),-.96+t(1),.06]])}}restore(){this.grain.offset.set(this.random(),this.random()),this.layout(),this.mask.reset(),this.stage.value=0,this.bonnet.visible=!1,this.foamBottle.visible=!0,this.accent.color.setHex(this.sprayer?0x9ce5ff:0xd77729)}showFinished(){this.stage.value=1,this.mask.reset(()=>!1),this.mask.update(0)}equipped(e){e===`second`&&(this.mask.reset(),this.stage.value=1,this.bonnet.visible=!0,this.foamBottle.visible=!1,this.accent.color.setHex(this.sprayer?6994687:0xffeed9))}drop(){this.jammed=!1,this.drag=this.phase=0}get width(){let e=Math.min(.26,this.flow.dwellTime*(this.sprayer?.46:.23));return this.radius*(.72+this.flow.load*.0056+e)}stamp(e,t){let n=this.id===`detailing`,r=n?this.stage.value===1:this.stage.value===0,i=this.flow.pose,a=Math.max(0,this.flow.dwellTime-.38)*13,o=this.id===`patio`?this.flow.service.surface.sample(e.x,e.y,1):0,s=(.59+.41*this.flow.bite)*(1+o*.13),c=this.flow.load*s+a,l=this.mask.paint(e.x/6.8+.5,e.y/4.2+.5,this.width/6.8,this.width/4.2,r?c:255,i);return this.flow.trace.apply(e,this.width,t,this.flow.load,l>0||this.mask.resisted),this.mask.resisted&&(this.drag=1,this.flow.note(this.id===`lawn`?`密草压住刀盘，按住慢剪或调至 65`:this.id===`restoration`?`砂轮受阻，顺箭头缓推或按住磨削`:n?`厚泡沫挡住水束，按住冲散`:`苔根牢固，顺箭头慢扫或按住冲洗`)),l}get previewHeight(){return this.id===`detailing`?.24:.038}poseTool(){this.jet&&(this.jet.visible=this.pressed);let e=this.flow.pose;this.head.rotation.x=-e.pitch,this.head.scale.set(this.width*e.cross,this.width*e.stretch,this.width)}contact(e,t){if(this.poseTool(),this.tool.position.copy(this.point),this.tool.position.z=this.flow.pose.surface?this.point.z+.064:this.previewHeight,this.rest.copy(this.tool.position),this.jammed&&this.flow.load<=this.flow.step.max&&(this.jammed=!1),!this.flow.accept()){this.flow.trace.apply(this.point,this.width,.14,this.flow.load,!1)&&this.contains(this.point.x,this.point.y)&&(this.jammed=this.flow.load>this.flow.step.max,this.play(62,.12,.19),this.flow.load>this.flow.step.max&&((this.id!==`detailing`||this.stage.value===1)&&this.flow.mark(this.point),this.burst(this.point,12))),this.breakStroke();return}let n=this.sweep(t.time);this.drag&&!n&&this.play(130,.1),this.guideMask(this.mask,6.8,4.2),this.progress(this.mask.progress)}animate(e){if(this.mask.update(e),!this.pressed||!this.tool.visible)return;this.phase+=e*(this.sprayer?71:93),this.drag=Math.max(0,this.drag-3.6*e);let t=this.jammed?1:this.drag*(.44+.22*Math.sin(this.phase)),n=this.flow.pose;this.tool.position.copy(this.rest).addScaledVector(n.direction,-.13*t),this.tool.position.z+=t*(this.jammed?.31:.09),n.orient(this.tool,.12*t),this.jammed||(this.sprayer?this.contains(this.point.x,this.point.y)&&this.burst(this.tool.position,2):this.head.rotation.z+=e*30*n.efficiency*(1-.76*this.drag))}dispose(){this.id===`lawn`&&this.accent.dispose(),this.mask?.dispose(),super.dispose()}};export{H as Wash,z as t};