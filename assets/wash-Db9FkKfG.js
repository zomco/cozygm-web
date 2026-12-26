import{C,E as A,N,f,v as i,vt as a,w as o,x as s,yt as c,z}from"./index-DNpFABSN.js";import{i as u,n as d,r as M,t as y}from"./SurfaceMaskSystem-D86bYoLx.js";import{E,_,a as g,c as h,l,p,t as b,v}from"./Activity-DZapn3SI.js";import{n as S,r as e,t as w}from"./ContactSurface-DNmvwU_e.js";import{a as T}from"./DirectionalLight-D1BXOZaG.js";var m=class e extends s{constructor(e=new M([new z(.5,.5),new z(-.5,.5),new z(-.5,-.5),new z(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new C(r,3)),this.setAttribute(`uv`,new C(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,u=t.bevelEnabled===void 0||t.bevelEnabled,M=t.bevelThickness===void 0?.2:t.bevelThickness,y=t.bevelSize===void 0?M-.1:t.bevelSize,E=t.bevelOffset===void 0?0:t.bevelOffset,_=t.bevelSegments===void 0?3:t.bevelSegments,g=t.extrudePath,h=t.UVGenerator===void 0?ee:t.UVGenerator,l,p=!1,b,v,S,C;g&&(l=g.getSpacedPoints(s),p=!0,u=!1,b=g.computeFrenetFrames(s,!1),v=new N,S=new N,C=new N),u||(E=y=M=_=0);let w=e.extractPoints(o),T=w.shape,m=w.holes;if(!d.isClockWise(T)){T=T.reverse();for(let e=0,t=m.length;e<t;e++){let t=m[e];d.isClockWise(t)&&(m[e]=t.reverse())}}let D=d.triangulateShape(T,m),O=T;for(let e=0,t=m.length;e<t;e++){let t=m[e];T=T.concat(t)}function k(e,t,n){return t||console.error(`THREE.ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let A=T.length,f=D.length;function j(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,u=n.y-e.y,d=o*o+s*s,M=o*u-s*c;if(Math.abs(M)>2**-52){let M=Math.sqrt(d),y=Math.sqrt(c*c+u*u),E=t.x-s/M,_=t.y+o/M,g=n.x-u/y,h=n.y+c/y,l=((g-E)*u-(h-_)*c)/(o*u-s*c);r=E+o*l-e.x,i=_+s*l-e.y;let p=r*r+i*i;if(p<=2)return new z(r,i);a=Math.sqrt(p/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(u)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(d)):(r=o,i=s,a=Math.sqrt(d/2))}return new z(r/a,i/a)}let P=[];for(let e=0,t=O.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),P[e]=j(O[e],O[n],O[r]);let F=[],I,L=P.concat();for(let e=0,t=m.length;e<t;e++){let t=m[e];I=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),I[e]=j(t[e],t[r],t[i]);F.push(I),L=L.concat(I)}for(let e=0;e<_;e++){let t=e/_,n=M*Math.cos(t*Math.PI/2),r=y*Math.sin(t*Math.PI/2)+E;for(let e=0,t=O.length;e<t;e++){let t=k(O[e],P[e],r);B(t.x,t.y,-n)}for(let e=0,t=m.length;e<t;e++){let t=m[e];I=F[e];for(let e=0,i=t.length;e<i;e++){let i=k(t[e],I[e],r);B(i.x,i.y,-n)}}}let R=y+E;for(let e=0;e<A;e++){let t=u?k(T[e],L[e],R):T[e];p?(S.copy(b.normals[0]).multiplyScalar(t.x),v.copy(b.binormals[0]).multiplyScalar(t.y),C.copy(l[0]).add(S).add(v),B(C.x,C.y,C.z)):B(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<A;t++){let n=u?k(T[t],L[t],R):T[t];p?(S.copy(b.normals[e]).multiplyScalar(n.x),v.copy(b.binormals[e]).multiplyScalar(n.y),C.copy(l[e]).add(S).add(v),B(C.x,C.y,C.z)):B(n.x,n.y,c/s*e)}for(let e=_-1;e>=0;e--){let t=e/_,n=M*Math.cos(t*Math.PI/2),r=y*Math.sin(t*Math.PI/2)+E;for(let e=0,t=O.length;e<t;e++){let t=k(O[e],P[e],r);B(t.x,t.y,c+n)}for(let e=0,t=m.length;e<t;e++){let t=m[e];I=F[e];for(let e=0,i=t.length;e<i;e++){let i=k(t[e],I[e],r);p?B(i.x,i.y+l[s-1].y,l[s-1].x+n):B(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(u){let e=0,t=A*e;for(let e=0;e<f;e++){let n=D[e];V(n[2]+t,n[1]+t,n[0]+t)}e=s+_*2,t=A*e;for(let e=0;e<f;e++){let n=D[e];V(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<f;e++){let t=D[e];V(t[2],t[1],t[0])}for(let e=0;e<f;e++){let t=D[e];V(t[0]+A*s,t[1]+A*s,t[2]+A*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;x(O,t),t+=O.length;for(let e=0,n=m.length;e<n;e++){let n=m[e];x(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function x(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+_*2;e<n;e++){let n=A*e,a=A*(e+1);H(t+r+n,t+i+n,t+i+a,t+r+a)}}}function B(e,t,n){a.push(e),a.push(t),a.push(n)}function V(e,t,i){U(e),U(t),U(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);W(o[0]),W(o[1]),W(o[2])}function H(e,t,i,a){U(e),U(t),U(a),U(t),U(i),U(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);W(s[0]),W(s[1]),W(s[3]),W(s[1]),W(s[2]),W(s[3])}function U(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function W(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new E[i.type]().fromJSON(i)),new e(r,t.options)}},ee={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],u=t[i*3],d=t[i*3+1];return[new z(a,o),new z(s,c),new z(u,d)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],u=t[r*3],d=t[r*3+1],M=t[r*3+2],y=t[i*3],E=t[i*3+1],_=t[i*3+2],g=t[a*3],h=t[a*3+1],l=t[a*3+2];return Math.abs(s-d)<Math.abs(o-u)?[new z(o,1-c),new z(u,1-M),new z(y,1-_),new z(g,1-l)]:[new z(s,1-c),new z(d,1-M),new z(E,1-_),new z(h,1-l)]}},D=class extends s{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},O=.0028,k=4720,t=1584,n=3743,r=334.35,j=-790*O,P=1570*O,F=2320,I=1270,L=3370,R=138,x=1290,B=1.14,V=217,H=e([[138,874],[194,883],[235,889],[385,891],[605,911],[727,925],[782,921],[838,875],[885,842],[1010,803],[1220,736],[1325,694],[1385,644],[1418,558],[1438,246],[1440,0]]),U=e([[138,86],[172,72],[235,64],[282,46],[405,0],[543,34],[620,73],[670,137],[740,381],[822,1040],[877,1310],[1020,1530],[1210,1845],[1345,2140],[1410,2370],[1440,2700]]),W=e([[138,4280],[204,4540],[317,4669],[550,4720],[710,4695],[820,4670],[937,4692],[977,4606],[1012,4200],[1160,3835],[1330,3350],[1400,3080],[1440,2700]]),G=e([[138,661],[480,667],[650,653],[752,595],[849,345],[925,246],[1340,206],[1440,0]]),K=e([[138,460],[620,524],[941,445],[1020,328],[1380,201],[1440,0]]),q=e=>U(e)+G(e),J=e=>W(e)-K(e),Y=e=>(k/2-e)*O,X=e=>e*O+j,Z=e=>(e-j)/O,Q=e=>H(Z(e))*O;function te(e,t){let n=Math.min(x,Z(t)),r=Math.min(.95,Math.abs(e)/Math.max(.01,Q(X(n))));return Y(U(n)+G(n)*(1-Math.sqrt(1-r*r)))-P}function ne(e,t){let n=e=>R+1302*e;function r(e,t,n){let r=n?J(t)+K(t)*Math.cos(e):q(t)-G(t)*Math.cos(e);return[H(t)*Math.sin(e)*O,X(t),Y(r)]}S(e,t,72,V,(e,t)=>r(Math.PI*(e-.5),n(t),!0)),S(e,t,80,25,(e,t)=>r(B*(2*e-1),x+150*t,!1));for(let i of[-1,1]){S(e,t,28,V,(e,t)=>r(i*(B+(Math.PI/2-B)*e),n(t),!1));for(let r of[!1,!0])S(e,t,2,V,(e,t)=>{let a=n(t),o=r?Math.min(L,J(a)):q(a),s=r?J(a):Math.max(I,o);return[i*H(a)*O,X(a),Y(o+e*(s-o))]})}S(e,t,28,4,(e,t)=>[(2*e-1)*.8*925*O,X(R),Y(540+t*3600)])}var re=`
float band(float x, float width) {
  float aa=clamp(fwidth(x)*.68,.0007,.009);
  return 1.-smoothstep(width-aa,width+aa,abs(x));
}
vec3 lacquer(vec3 world,vec3 normal) {
  vec3 p=vec3(abs(world.x),world.y+${(-j).toFixed(5)},${(k*O/2).toFixed(5)}-world.z)/${(O*1e3).toFixed(3)};
  float x=p.x, y=p.y, d=p.z;
  vec3 eye=normalize(cameraPosition-world);
  vec3 n=normalize(normal);
  vec3 r=reflect(-eye,n);
  float fres=pow(max(0.,1.-abs(dot(eye,n))),3.);
  vec3 metal=vec3(.069,.357,.46);
  vec3 rubber=vec3(.042,.052,.067);
  float sky=smoothstep(-.35,.8,r.y);
  float lamp=abs(abs(r.x+.031*world.x)-.54-.1*r.z);
  float stripe=band(lamp,.035)*smoothstep(.26,.65,r.y);
  float wall=band(r.y+.04*world.y-.11,.034)*smoothstep(.58,.93,abs(r.x));
  float glint=.47*stripe+.27*wall+.14*band(lamp,.15)*sky;
  float roll=.16*exp(-21.*pow(abs(r.y-.51),2.))+.16*exp(-99.*pow(abs(r.y-.84),2.));
  vec3 paint=metal*(.38+.96*sky+roll)+vec3(.055,.105,.15)*sky;
  paint+=vec3(.84,.94,1.)*(glint+.35*fres+.065*band(r.y-.23,.078));
  vec3 glass=vec3(.049,.075,.106)+sky*vec3(.082,.117,.17)+vec3(.25*fres+.49*glint);
  glass+=.037*band(r.x+.42*r.z,.29);
  float axle=min(abs(d-${.868.toFixed(3)}),abs(d-${(n/1e3).toFixed(3)}));
  float arch=length(vec2(axle,max(0.,y-.334)));
  if(x>.66 && arch<.366) discard;
  if(x>.72 && arch<.391) paint=mix(paint,rubber,1.-smoothstep(.369,.391,arch));
  if(y<.204) paint=mix(rubber,paint,smoothstep(.182,.208,y));
  if(x>.84) {
    paint*=1.-.26*band(y-.246-.016*sin(d*2.),.009);
    paint+=.075*band(y-.736-.014*d,.009);
    float seam=min(abs(d-1.283+.032*sin(5.*y)),abs(d-2.401+.11*(y-.74)));
    seam=min(seam,abs(d-3.348-.29*smoothstep(.35,.91,y)));
    if(y>.219 && y<.975) paint=mix(paint,rubber,band(seam,.0037));
  }
  float belt=.849+.035*(d-1.6)+.049*smoothstep(3.21,3.98,d);
  float top=1.365-.277*pow(abs(d-2.774),1.90);
  float surround=min(min(y-belt,top-y),min((d-1.571)-1.48*(y-.87),3.927-d-1.32*(y-1.02)));
  float divider=.755-.28*max(0.,y-.86);
  if(x>divider && surround>0.) {
    float pillar=min(abs(d-2.44+.14*(y-1.09))-.039,abs(d-3.42-.53*(y-1.))-.018);
    paint=mix(rubber,glass,smoothstep(.013,.022,surround)*smoothstep(.0,.006,pillar));
    paint+=.12*band(surround-.005,.0027);
  }
  float roofEdge=.765-.14*smoothstep(1.3,2.1,d)+.04*smoothstep(3.5,4.2,d);
  float roof=min(roofEdge-x,min(d-1.32-.28*x*x,4.088-d-.29*x*x));
  if(y>.84 && roof>0.) {
    paint=mix(rubber,glass,smoothstep(.018,.035,roof));
    paint*=1.-.64*band(d-2.209+.08*x*x,.009)-.68*band(d-3.12,.01);
    if(d>3.32) paint+=.035*band(fract(d*32.)-.5,.026);
  }
  if(d<1.46) {
    if(y>.695 && x<.85 && d>0.22) {
      float edge=x-.538-.174*d;
      paint*=1.-.64*band(edge,.0035);
      paint+=.108*band(edge+.039,.009);
    }
    float intake=max(x-.655-1.35*(.26-y),abs(y-.237)-.051);
    if(y<.32 && d<.44) {
      paint=mix(paint,rubber,1.-smoothstep(-.003,.003,intake));
      if(intake<0.) paint+=.085*band(fract(y*60.)-.5,.074);
    }
    if(x>.676 && y<.443 && y>.225 && d<.51) {
      float vent=x-.741-.25*(y-.27);
      paint=mix(paint,rubber,band(vent,.044*(1.-smoothstep(.27,.444,y))));
    }
    if(x>.384 && d<.72 && y>.473 && y<.756) {
      float t=clamp((x-.384)/.46,0.,1.);
      float lens=y-.552-.118*t*t-.026*d;
      float w=.078*pow(max(0.,sin(3.14159*t)),.55);
      if(abs(lens)<w) {
        paint=rubber+glint*.2+.2*band(lens+.005,.019)*band(fract(15.*x)-.5,.32);
        paint+=vec3(.91,.97,1.)*band(lens-w*.65,.009);
        paint+=vec3(.48,.57,.66)*band(lens+.015,.012)*band(x-.64,.072);
        paint+=vec3(.98,.48,.19)*band(lens,.01)*band(x-.795,.023);
      }
    }
  }
  if(d>4.18) {
    float h=y-.751-.088*x*x;
    if(abs(h)<.066 && x>.29 && x<.868) {
      paint=vec3(.42,.027,.039)+vec3(.54,.075,.039)*band(h-.026,.013)+glint*.25;
      if(x<.54 && h<-.02) paint=vec3(.58,.58,.54);
    }
    if(y<.309) paint=rubber+.025;
    if(x<.299 && abs(y-.548)<.093) paint=vec3(.061,.08,.092);
  }
  return paint;
}
`;function ie(){return new i({vertexShader:`varying vec3 world,norm;
      void main(){
        world=(modelMatrix*vec4(position,1.)).xyz;
        norm=mat3(modelMatrix)*normal;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`varying vec3 world,norm;
      ${re}
      void main(){ gl_FragColor=vec4(lacquer(world,norm),1.); }`})}var $=`
uniform sampler2D dirt;
uniform sampler2D grain;
varying vec3 pos;
varying vec3 norm;
vec2 coord(vec2 point) {return point/vec2(6.8,4.2)+.5;}`;function ae(e){return(t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[i],s=e[a];o.y>n!=s.y>n&&t<(s.x-o.x)*(n-o.y)/(s.y-o.y)+o.x&&(r=!r)}return r}}var oe=class extends b{id;side;mask;stage={value:0};head=new f;foamBottle=new f;bonnet=new f;sprayer;jet;contains;jammed=!1;patches=new Float32Array(4);resistance=0;rinseGrace=0;holdingFoam=!1;rest=new N;seams=[];residue=new N;drag=0;phase=0;accent=new o({color:9037823,transparent:!0,opacity:.63});constructor(e,t=0){super(e===`restoration`?void 0:e===`lawn`?0x9ec545:0xa2e7ff,e===`detailing`?7204+t:void 0),this.id=e,this.side=t,this.sprayer=e===`detailing`||e===`patio`}build(){this.ctx.audio.profile(this.sprayer?`spray`:this.id===`lawn`?`mower`:`grinder`),this.section||this.ctx.cameraRig.frameSubject({pitch:this.id===`detailing`?.08:.39,yaw:.105,roll:this.id===`restoration`?.44:-.025,width:7.55,height:7.22,lift:.068});let e={value:null},t=this.id===`restoration`,n=this.id===`detailing`;this.plane.constant=n?-.09:0,this.resistance=t?64:this.id===`lawn`?65:63;let r=function(e,t,n,r,a){return(o,s=0)=>new i({uniforms:{grain:{value:t},grainOffset:{value:t.offset},dirt:n,stage:r,albedo:{value:new A(o).convertLinearToSRGB()},style:{value:s},patches:{value:a}},userData:{treat:!0},defines:{[e.toUpperCase()]:1},vertexShader:`${$}
    uniform mat4 toLocal;
    void main() {
      vec4 world=modelMatrix*vec4(position,1.);
      pos=(toLocal*world).xyz;
      norm=mat3(modelMatrix)*normal;
      gl_Position=projectionMatrix*viewMatrix*world;
    }`,fragmentShader:`${$}
    ${e===`detailing`?re:``}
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
        light=1.;
      #endif
      float stripe=sin(9.*r.y+3.*r.x+pos.y*3.+pos.x*1.6);
      float gleam=smoothstep(.64,.99,stripe);
      vec3 base=albedo;
      vec3 stain=vec3(0.);
      float dirty=mask.r;
      float distanceToPatch=min(distance(pos.xy,patches.xy),distance(pos.xy,patches.zw));
      float hardened=1.-smoothstep(.41,.6,distanceToPatch+.13*(field.g-.5));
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
        base=lacquer((toWorld*vec4(pos,1.)).xyz,n);
        vec2 wetUV=coord(vec2(pos.x,pos.y-.64*pos.z))+grainOffset;
        float streak=texture2D(grain,wetUV*vec2(6.7,.58)).g;
        float splash=texture2D(grain,wetUV*vec2(4.1,5.4)).r;
        float low=1.-smoothstep(-1.7,.58,pos.y);
        float flecks=smoothstep(.71,.81,grit.g*.44+.38*splash+.31*grit.b);
        float mud=smoothstep(.55,.79,.43*noise+.23*streak+.34*splash+.15*low);
        mud=max(mud,flecks)*(.58+.42*low);
        vec3 foam=vec3(.81,.91,.98)*(.83+.25*grit.g+.088*field.b);
        vec2 cell=wetUV*vec2(95.,46.)+field.r*.53;
        float bubble=length(fract(cell)-.5);
        float rim=1.-smoothstep(.012,.067,abs(bubble-.32));
        float trail=smoothstep(.63,.82,streak+.14*grit.g);
        foam*=.86+.15*rim+.11*trail+.09*field.r;
        foam+=.11*rim*step(.51,fract(cell.y));
        foam=mix(foam,vec3(.61,.71,.77)+.25*grit.b+.12*rim,hardened);
        mud=max(mud,trail*smoothstep(.3,.75,field.g));
        float veil=.07+.12*low+.06*field.g;
        float fade=smoothstep(0.,.34,2.94-abs(pos.x));
        if(pos.z>0.) fade*=1.-smoothstep(2.,2.34,abs(pos.x));
        vec3 spots=mix(base,vec3(.46,.341,.235)*(.64+.71*grit.g),fade*min(.89,veil+.62*mud));
        stain=stage<.5 ? spots : foam;
        if(stage<.5) base=mix(spots,foam,mask.b);
        foamCoverage=stage<.5 ? mask.b : dirty;
        if(before>.5) { base = spots; stain=spots; mask.g=0.; }
      #endif
      #ifndef DETAILING
        if(stage<.5) stain*=1.-hardened*.46;
      #endif
      vec3 col=mix(base,stain,dirty)*light;
      col+=mask.g*(.18+.31*gleam)*vec3(.65,.84,1.);
      gl_FragColor=vec4(col,1.);
    }`})}(this.id,this.grain,e,this.stage,this.patches),a=n?this.side?new w((e,t)=>Q(t)-925*O):new w(te,[-4.8,2.4]):void 0;this.flow.pose.surface=a;let o=a?function(e,t,n,r){return n?(S(e,t,8,V,(e,t)=>{let i=R+1302*t,a=Math.max(I,q(i)),o=n*(a+(Math.min(L,J(i))-a)*e-F)*O;return[o,X(i),r.height(o,X(i))]}),(e,t)=>{let r=Z(t),i=F+n*e/O;return r>=R&&r<=1440&&i>=I&&i<=L&&i>=q(r)&&i<=J(r)}):(S(e,t,80,192,(e,t)=>{let n=X(R+1152*t),i=Q(n)*Math.sin(B*(2*e-1));return[i,n,r.height(i,n)]}),(e,t)=>t>=X(R)&&t<=X(x)&&Math.abs(e)<=Q(t)*Math.sin(B))}(this.root,r(1083033),this.side,a):function(e,t,n){if(e===`restoration`)return function(e,t){let n=new M;n.moveTo(-2.87,.87),n.bezierCurveTo(-2.18,1.57,-1.42,1.12,-1.14,.61),n.bezierCurveTo(-.92,.21,-.76,.27,1.29,.33),n.bezierCurveTo(1.7,.33,1.69,.86,2.3,.86),n.absarc(2.3,0,.86,Math.PI/2,-Math.PI/2,!0),n.bezierCurveTo(1.69,-.86,1.7,-.33,1.29,-.33),n.bezierCurveTo(-.52,-.29,-.98,-.23,-1.27,-.68),n.bezierCurveTo(-1.99,-1.73,-3.33,-1.04,-3.29,-.12),n.lineTo(-2.43,-.52),n.lineTo(-1.91,-.21),n.lineTo(-1.88,.42),n.closePath();let r=new u;for(let e=0;e<=24;e++){let t=e%2==0?.51:.437,n=e*Math.PI/12;e?r.lineTo(2.3+t*Math.cos(n),t*Math.sin(n)):r.moveTo(2.3+t,0)}n.holes.push(r);let i=t(0xb6c1ce);p(e,new m(n,{depth:.23,bevelThickness:.055,bevelSize:.05,bevelSegments:4,curveSegments:18}),i,0,0,-.285),h(e,t(8227739),.17,0,0,2.55,.38,.05,.025);for(let t=-4;t<=4;t++)h(e,i,.18+t*.158,0,.027,.054,.28,.024).rotation.z=-.39;_(e,i,2.3,0,-.012,.68,.035),v(e,7,2.8,-.41);let a=ae(n.getPoints(12)),o=ae(r.getPoints());return(e,t)=>Math.abs(t)<1.3&&a(e,t)&&!o(e,t)}(t,n);let r=e===`lawn`;h(t,r?4469545:3485995,0,0,-.235,6.46,4.04,.34,.095);let i=(r?[0x99553c,0xa26448,0xaa7252]:[0xc1b7a3,0xa8a7a4,0xd5c8ae]).map(e=>n(e)),a=r?2:5,o=r?13:6;for(let e=0;e<a;e++)for(let n=0;n<o;n++){let a=((n+.5)/o-.5)*6.4,s=r?e*3.52-1.76:(e-2)*.8;h(t,i[(n*5+e*7)%3],a,s,-.084,6.4/o-.015,r?.45:.782,.16)}if(r){for(let e of[-1,1])for(let n=-3;n<=3;n++)h(t,i[(n+3)%3],e*2.96,n*.435,-.085,.46,.415,.16);h(t,n(3571766,3),0,0,-.057,5.48,3.09,.125)}return v(t,7.7,5.4,-.49),(e,t)=>Math.abs(e)<(r?2.81:3.2)&&Math.abs(t)<(r?1.62:2)}(this.id,this.root,r);this.contains=o,(t||n)&&(this.flow.trace.contains=o);let s=(e,t)=>o((e-.5)*6.8,(t-.5)*4.2);this.mask=new y(s,512,n,(e,t)=>{let r=(e-.5)*6.8,i=(t-.5)*4.2,a=Math.hypot(r-this.patches[0],i-this.patches[1]),o=Math.hypot(r-this.patches[2],i-this.patches[3]),s=.53+.048*Math.cos(21*r+16*i)+.032*Math.sin(19*i),c=Math.min(a,o);return c>=s?0:n?this.resistance-Math.round(8*c/s):this.resistance}),e.value=this.mask.texture,this.id===`lawn`&&function(e,t,n,r){let a=new D;a.setAttribute(`position`,new C([-.022,0,0,.022,0,0,-.015,.56,0,.015,.56,0,0,1,0],3)),a.setIndex([0,1,2,1,3,2,2,3,4]);let o=new Float32Array(66e3);for(let e=0;e<22e3;e++)o[e*3]=Math.random()*5.62-2.81,o[e*3+1]=Math.random()*3.24-1.62,o[e*3+2]=Math.random();a.setAttribute(`root`,new T(o,3)),a.instanceCount=22e3,p(e,a,new i({uniforms:{dirt:{value:t},offset:{value:n},patches:{value:r}},side:2,userData:{treat:!0},vertexShader:`${$}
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
      }`,fragmentShader:`varying vec3 pos; varying vec3 norm; varying vec3 tint; void main(){gl_FragColor=vec4(tint,1.);}`})).frustumCulled=!1}(this.root,this.mask.texture,this.grain.offset,this.patches),this.tool.add(this.head);let c=g(this.tool,this.sprayer?48344:0xff8521);if(this.id===`detailing`&&(c.add(this.foamBottle),l(this.foamBottle,8049879,.07,.69,.36,.141,.52,18,.19),l(this.foamBottle,0xffffff,.07,.69,.31,.173,.19)),this.id===`restoration`&&(this.head.add(this.bonnet),l(this.bonnet,0xf3ebcc,0,0,.156,1.04,.29),_(this.bonnet,0xfff2d9,0,0,.271,.94,.094)),this.sprayer){this.jet=l(c,this.accent,0,.27,0,.046,.54,30,.29),this.jet.rotation.x=0,l(c,2635584,0,.62,0,.094,.22).rotation.x=0,l(c,0xdbaa53,0,.56,0,.102,.065,8).rotation.x=0;for(let e=0;e<4;e++)_(c,5663094,0,.62+e*.044,0,.096,.011).rotation.x=Math.PI/2;_(this.head,this.accent,0,0,.016,1,.025)}else{if(l(this.head,this.id===`lawn`?4807008:this.accent,0,0,.12,.98,.18),this.id===`lawn`){_(this.head,0xe5bc59,0,0,.11,1,.051);for(let e=0;e<8;e++){let t=e*Math.PI/4;h(this.head,0xbdc7cb,Math.cos(t)*.95,Math.sin(t)*.95,.064,.28,.116,.077).rotation.z=t-.29}}else _(this.head,9782560,0,0,.1,.91,.09),l(this.head,0xd1cdc9,0,0,.34,.17,.072,6);l(this.head,2962749,0,0,.24,.81,.11);for(let e=0;e<4;e++){let t=e*Math.PI/2;h(this.head,0xff972d,Math.cos(t)*.5,Math.sin(t)*.5,.31,.23,.1,.055).rotation.z=t}}}layout(){let e=this.flow.service,t=e=>(this.random()-.5)*e,n=this.random()<.5?1:-1;if(this.id===`restoration`)this.patches.set([-1.49+t(.47),t(.65),.74+t(1.43),t(.3)]),e.setSites([[-2.01+t(.4),.8+t(.24),.06],[-1.68+t(.38),-.58+t(.21),.06],[t(1.1),t(.22),.07],[1.63,t(.38),.062],[2.94,t(.37),.055]]);else if(this.id===`detailing`)this.patches.set([t(2.4),.84+t(.55),n*(1.79+t(.52)),-.62+t(.6)]),e.setSites([[-1.11+t(.62),.82+t(.43),0],[1.08+t(.62),.88+t(.43),0],[t(1.34),.06,0],[-1.96,-.63+t(.28),0],[1.96,-.63+t(.28),0]]),this.seams=this.side?[[-2.55,-.32,0],[.22*this.side,-.05,0],[2.52,-.43,0],[0,.51,0]]:[[-2.02,-.48,0],[-1.42,-.66,0],[1.42,-.66,0],[2.02,-.48,0]],e.setSites(this.seams,`brush`);else{if(this.patches.set([-1.35+t(1.74),t(2),1.35+t(1.74),t(2)]),this.id===`lawn`){e.setSites([[-2.09+t(1),1.72,.05],[2.17+t(1),1.72,.05],[-2.09+t(1),-1.72,.05],[2.17+t(1),-1.72,.05]]),e.setSites([[-1.91,.54+t(1),.48],[-.63+t(.7),-1+t(.7),.56],[1.03+t(.7),.96+t(.7),.46],[2.03,-.43+t(1),.44]],`first`);return}e.setSites([[-2.18+t(.85),.97+t(.92),.05],[t(.92),1.02+t(.92),.06],[2.2+t(.85),.91+t(.92),.05],[-1.52+t(1),-.96+t(1),.06],[1.53+t(1),-.96+t(1),.06]])}}restore(){this.grain.offset.set(this.random(),this.random()),this.layout(),this.mask.reset(),this.stage.value=0,this.bonnet.visible=!1,this.foamBottle.visible=!0,this.accent.color.setHex(this.sprayer?0x9ce5ff:0xd77729)}showFinished(){this.flow.step.method!==`second`&&(this.stage.value=1,this.flow.step.action!==`刷洗`&&this.mask.reset(()=>!1),this.mask.update(0))}equipped(e){e===`second`&&(this.mask.reset(),this.stage.value=1,this.bonnet.visible=!0,this.foamBottle.visible=!1,this.accent.color.setHex(this.sprayer?6994687:0xffeed9))}drop(){this.rinsing&&this.flow.note(``),this.holdingFoam=!1,this.rinseGrace=0,this.jammed=!1,this.drag=this.phase=0}get rinsing(){return this.id===`detailing`&&this.flow.step.method===`second`}get width(){let e=this.radius*(.72+this.flow.load*.0056);if(this.rinsing)return e+Math.min(.25,this.flow.dwellTime*.29);let t=Math.min(.26,this.flow.dwellTime*(this.sprayer?.46:.23));return e+this.radius*t}leaveResidue(e){if(this.id===`lawn`){if(Math.abs(e.y)+this.width<1.36)return;let t=this.flow.pose.direction;this.residue.set(e.x+.16*t.x,Math.sign(e.y)*(1.68+.12*t.y),.04),this.surface.deposit(this.residue,.37,8890171,3)}else if(this.id===`detailing`)for(let t=0;t<this.seams.length;t++){let n=this.seams[t],r=e.x-n[0],i=e.y-n[1];r*r+i*i>(this.width+.43)**2||(this.residue.set(n[0]+r*.4,n[1]+i*.4,0),this.surface.deposit(this.residue,.39,7755320,6))}}stamp(e,t){let n=this.id===`detailing`,r=this.rinsing,i=n?r:this.stage.value===0,a=this.width,o=this.flow.pose,s=r?Math.max(0,this.flow.dwellTime-.2)*17:Math.max(0,this.flow.dwellTime-.38)*13,c=this.id===`patio`?this.flow.service.surface.sample(e.x,e.y,1):0,z=(.59+.41*this.flow.bite)*(1+c*.13),u=this.flow.load*z+s,d=this.mask.paint(e.x/6.8+.5,e.y/4.2+.5,a/6.8,a/4.2,i?u:255,o);(this.sprayer&&i||this.id===`restoration`)&&this.surface.displaceFluid(e,a,o),d&&this.stage.value===0&&this.leaveResidue(e);let M=d>0||this.mask.resisted;if(r){M&&(this.rinseGrace=.75);let n=this.rinseGrace>0?0:this.flow.dwellTime<.15?.2:1;return this.flow.trace.apply(e,a,t,this.flow.load,M,n),d}return this.flow.trace.apply(e,a,t,this.flow.load,M),this.mask.resisted&&(this.ctx.platform.haptics?.pulse(`resist`),this.drag=1,this.flow.note(this.id===`lawn`?`密草压住刀盘，按住慢剪或调至 65`:this.id===`restoration`?`砂轮受阻，顺箭头缓推或按住磨削`:`苔根牢固，顺箭头慢扫或按住冲洗`)),d}guideRinse(e){let t=this.mask.resisted&&this.mask.progress<1;if(this.holdingFoam&&!t&&e&&this.flow.dwellTime>.15&&this.ctx.platform.haptics?.pulse(`release`),this.holdingFoam=t,t){this.drag=1,this.ctx.platform.haptics?.pulse(`resist`),this.flow.note(c);return}let n=this.flow.trace.localDepth;n>100||(n>=55?this.flow.note(`继续冲这里会扣分，请移开`):(n>=0||this.rinseGrace>0)&&this.flow.dwellTime>.15?this.flow.note(a):this.flow.note(``))}get previewHeight(){return this.id===`detailing`?.24:.038}poseTool(){this.jet&&(this.jet.visible=this.pressed);let e=this.flow.pose;this.head.rotation.x=-e.pitch,this.head.scale.set(this.width*e.cross,this.width*e.stretch,this.width)}contact(e,t){if(this.poseTool(),this.tool.position.copy(this.point),this.tool.position.z=this.flow.pose.surface?this.point.z+.064:this.previewHeight,this.rest.copy(this.tool.position),this.jammed&&this.flow.load<=this.flow.step.max&&(this.jammed=!1),!this.flow.accept()){this.holdingFoam=!1,this.rinseGrace=0;let e=this.rinsing&&this.flow.load<this.flow.step.min;this.flow.trace.apply(this.point,this.width,.14,this.flow.load,!1,+!e)&&this.contains(this.point.x,this.point.y)&&(this.jammed=this.flow.load>this.flow.step.max,this.jammed||(this.drag=1,this.ctx.platform.haptics?.pulse(`resist`)),this.play(62,.12,.19),this.flow.load>this.flow.step.max&&((this.id!==`detailing`||this.stage.value===1)&&this.flow.mark(this.point),this.burst(this.point,12))),this.breakStroke();return}let n=this.sweep(t.time);this.rinsing&&this.guideRinse(n),this.drag&&!n&&this.play(130,.1),this.guideMask(this.mask,6.8,4.2),this.progress(this.mask.progress)}animate(e){if(this.mask.update(e),this.rinseGrace=Math.max(0,this.rinseGrace-e),!this.pressed||!this.tool.visible)return;this.phase+=e*(this.sprayer?71:93),this.drag=Math.max(0,this.drag-3.6*e);let t=this.jammed?1:this.drag*(.44+.22*Math.sin(this.phase)),n=this.flow.pose;this.tool.position.copy(this.rest).addScaledVector(n.direction,-.13*t),this.tool.position.z+=t*(this.jammed?.31:.09),n.orient(this.tool,.12*t),this.jammed||(this.sprayer?this.contains(this.point.x,this.point.y)&&this.burst(this.tool.position,2):this.head.rotation.z+=e*30*n.efficiency*(1-.76*this.drag))}dispose(){this.id===`lawn`&&this.accent.dispose(),this.mask?.dispose(),super.dispose()}};export{oe as Wash,P as a,ne as c,O as d,X as f,j as i,r as l,H as n,Y as o,F as r,n as s,ie as t,t as u};