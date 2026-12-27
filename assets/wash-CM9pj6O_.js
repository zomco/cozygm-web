import{I,L as de,N as et,O,Ot as i,P as a,S as o,U,j,kt as l}from"./index-BZsXTOyY.js";import{n as u,t as d}from"./bench-DPr2S58f.js";import{a as v,i as ee}from"./DirectionalLight-h8qxo7lI.js";import{A,B as te,C,F as ne,I as re,R as ie,S,T as ae,_,a as oe,b,f,g,h,k,m,p,t as se,w,x}from"./Activity-1ruvOZVd.js";import{t as ce}from"./staticParts-CFJOv6aY.js";import{n as e,t as D}from"./loft-CZ1auE4Q.js";import{t as N}from"./ContactSurface-Djv5Zxf_.js";var le=class extends j{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ue=1267829,T=0xcf342e;function y(e,t){let n=C(e,0,.03,.225);b(n,p,0,.166,0,.375,.403,.296,.079),x(n,_,0,.106,.161,.064,.033,16);for(let e of[-.133,.133])x(n,m,e,.051,.151,.023,.025,6),x(n,m,e,.268,.151,.023,.025,6);f(n,ue,.325,1.223,.192,.163),b(n,T,0,.68,.175,.1,.231,.035),h(n,_,.91,.177,5,.054),f(n,_,1.197,t?1.94:1.62,.159,.116),t?(w(n,_,.068,[[-.174,.214,0],[-.34,.283,.221],[-.256,.349,.348],[.241,.349,.348],[.34,.283,.221],[.174,.214,0]]),b(n,T,.141,1.548,0,.063,.364,.106)):(w(n,_,.085,[[.17,.236,0],[.294,.211,0],[.705,.164,0]]),g(n,m,.317,.21,0,.044,.249,.234),g(n,m,.688,.166,0,.044,.211,.211));let r=t?1.94:1.62;w(n,_,.04,[[0,r,0],[.01,r+.246,0],[.135,r+.523,.042]])}var c=.0028,M=4720,t=1584,n=3743,r=334.35,P=-790*c,F=1570*c,E=2320,L=1270,R=3370,z=138,B=1290,V=1.14,H=217,s=e([[138,874],[194,883],[235,889],[385,891],[605,911],[727,925],[782,921],[838,875],[885,842],[1010,803],[1220,736],[1325,694],[1385,644],[1418,558],[1438,246],[1440,0]]),W=e([[138,86],[172,72],[235,64],[282,46],[405,0],[543,34],[620,73],[670,137],[740,381],[822,1040],[877,1310],[1020,1530],[1210,1845],[1345,2140],[1410,2370],[1440,2700]]),tt=e([[138,4280],[204,4540],[317,4669],[550,4720],[710,4695],[820,4670],[937,4692],[977,4606],[1012,4200],[1160,3835],[1330,3350],[1400,3080],[1440,2700]]),G=e([[138,661],[480,667],[650,653],[752,595],[849,345],[925,246],[1340,206],[1440,0]]),K=e([[138,460],[620,524],[941,445],[1020,328],[1380,201],[1440,0]]),q=e=>W(e)+G(e),J=e=>tt(e)-K(e),Y=e=>(M/2-e)*c,X=e=>e*c+P,Z=e=>(e-P)/c,Q=e=>s(Z(e))*c;function nt(e,t){let n=Math.min(B,Z(t)),r=Math.min(.95,Math.abs(e)/Math.max(.01,Q(X(n))));return Y(W(n)+G(n)*(1-Math.sqrt(1-r*r)))-F}function rt(e,t){let n=e=>z+1302*e;function r(e,t,n){let r=n?J(t)+K(t)*Math.cos(e):q(t)-G(t)*Math.cos(e);return[s(t)*Math.sin(e)*c,X(t),Y(r)]}D(e,t,72,H,(e,t)=>r(Math.PI*(e-.5),n(t),!0)),D(e,t,80,25,(e,t)=>r(V*(2*e-1),B+150*t,!1));for(let i of[-1,1]){D(e,t,28,H,(e,t)=>r(i*(V+(Math.PI/2-V)*e),n(t),!1));for(let r of[!1,!0])D(e,t,2,H,(e,t)=>{let a=n(t),o=r?Math.min(R,J(a)):q(a),U=r?J(a):Math.max(L,o);return[i*s(a)*c,X(a),Y(o+e*(U-o))]})}D(e,t,28,4,(e,t)=>[(2*e-1)*.8*925*c,X(z),Y(540+t*3600)])}var it=`
float band(float x, float width) {
  float aa=clamp(fwidth(x)*.68,.0007,.009);
  return 1.-smoothstep(width-aa,width+aa,abs(x));
}
vec3 lacquer(vec3 world,vec3 normal) {
  vec3 p=vec3(abs(world.x),world.y+${(-P).toFixed(5)},${(M*c/2).toFixed(5)}-world.z)/${(c*1e3).toFixed(3)};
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
`;function at(){return new O({vertexShader:`varying vec3 world,norm;
      void main(){
        world=(modelMatrix*vec4(position,1.)).xyz;
        norm=mat3(modelMatrix)*normal;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`varying vec3 world,norm;
      ${it}
      void main(){ gl_FragColor=vec4(lacquer(world,norm),1.); }`})}var $=`
uniform sampler2D dirt;
uniform sampler2D grain;
varying vec3 pos;
varying vec3 norm;
vec2 coord(vec2 point) {return point/vec2(6.8,4.2)+.5;}`;function ot(e){return(t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[i],U=e[a];o.y>n!=U.y>n&&t<(U.x-o.x)*(n-o.y)/(U.y-o.y)+o.x&&(r=!r)}return r}}var st=class extends se{id;side;mask;stage={value:0};head=new o;grinder=new o;polisher=new o;foamBottle=new o;bonnet=new o;sprayer;jet;contains;jammed=!1;patches=new Float32Array(4);resistance=0;holdingFoam=!1;rest=new U;seams=[];residue=new U;drag=0;phase=0;accent=new a({color:9037823,transparent:!0,opacity:.63});constructor(e,t=0){super(e===`restoration`?void 0:e===`lawn`?0x9ec545:0xa2e7ff,e===`detailing`?7204+t:void 0),this.id=e,this.side=t,this.sprayer=e===`detailing`||e===`patio`}build(){this.ctx.audio.profile(this.sprayer?`spray`:this.id===`lawn`?`mower`:`grinder`),this.section||this.ctx.cameraRig.frameSubject({pitch:this.id===`detailing`?.08:.39,yaw:.105,roll:this.id===`restoration`?.44:-.025,width:7.55,height:7.22,lift:.068});let e={value:null},t=this.id===`restoration`,n=this.id===`detailing`;t?d(this.surround,this.grain,!1):n||function(e,t,n){let r=C(e),i=S(5988699,22,3488049,t),a=S(n?7884856:8410683,28,4339241,t),o=S(3747106,10,1973779,t),U=S(0xa35131,33,5712930,t),j=S(0xb7af97,28,6972503,t),l=S(3160374,41,7701380,t);b(r,o,0,0,-.52,18,12,.46);for(let e of[-1,1]){let t=e*3.35;for(let e=0;e<8;e++)b(r,i,t,e*.65-2.27,-.147,.27,.629,.33);b(r,a,e*5.08,0,-.094,.18,6.18,.38);for(let t=0;t<3;t++){let n=e*(4.14+.15*Math.sin(t*12)),i=2.19-t*2.15;x(r,U,n,i,.08,.54,.67,32,.386),x(r,o,n,i,.423,.493,.033),k(r,U,n,i,.424,.526,.063,32)}}for(let e=-7;e<=7;e++)for(let t=0;t<3;t++)b(r,(t+e)%2?i:j,e*.95+t%2*.47,-2.61-t*.91,-.216,.94,.892,.268);for(let e=-11;e<=11;e++)b(r,a,e*.53,3.56,1.14,.519,.16,3.3,.032);for(let e of[.21,2.44])b(r,j,0,3.39,e,12,.22,.21);for(let e=-2;e<=2;e++)b(r,i,e*2.72,3.32,1.08,.24,.31,3.46);if(n){for(let e of[-1.52,1.52]){for(let t of[2.26,2.95])b(r,l,e,t,.15,.106,.106,.92);b(r,l,e,2.96,1.07,.091,.081,1.11)}for(let e=0;e<4;e++)b(r,a,0,2.26+e*.228,.648,3.86,.211,.113),b(r,a,0,2.97,.91+e*.195,3.86,.112,.166)}else{b(r,l,0,-2.197,-.107,6.4,.33,.15);for(let e=-26;e<=26;e++)b(r,i,e*.117,-2.194,-.018,.059,.272,.056);let e=S(2252107,56,5867116);w(r,e,.072,[[-5.48,2.6,.59],[-3.29,2.6,.07],[-1.79,2.24,0],[-1.32,2.8,.019],[.37,2.71,0],[1.68,2.42,.09]]),x(r,j,1.89,2.42,.095,.104,.48,18).rotation.set(0,0,Math.PI/2)}ce(r);let u=new ee(new ne(1,7,5),S(0xffffff,24,3687221),810),d=new de,v=new I;for(let e=0;e<u.count;e++){let t=e*2.4,n=e%2?1:-1,r=e%3,i=.14+.54*Math.abs(Math.sin(e*41)),a=e<306,o=n*(4.14+.15*Math.sin(r*12));d.position.set(o+i*Math.sin(t),a?2.19-2.15*r+i*Math.cos(t):5*Math.cos(e*.51),a?1.26-.73*i+.16*Math.cos(e*3):-.14+.21*Math.sin(t*4));let U=e%11==0&&a;d.scale.set(.084,U?.121:.21+.14*i,.052),d.rotation.set(.46+e%5*.26,.41*Math.sin(e*11),-t),d.updateMatrix(),u.setMatrixAt(e,d.matrix),v.setHex(U?n>0?0xffc362:0xff896e:a?6916411:4740913),u.setColorAt(e,v.multiplyScalar(.63+.39*Math.cos(t*12)+.35*i))}e.add(u)}(this.surround,this.grain,this.id===`lawn`),this.plane.constant=n?-.09:0,this.resistance=t?64:this.id===`lawn`?65:63;let r=function(e,t,n,r,i){return(a,o=0)=>new O({uniforms:{grain:{value:t},grainOffset:{value:t.offset},dirt:n,stage:r,albedo:{value:new I(a).convertLinearToSRGB()},style:{value:o},patches:{value:i}},userData:{treat:!0},defines:{[e.toUpperCase()]:1},vertexShader:`${$}
    uniform mat4 toLocal;
    void main() {
      vec4 world=modelMatrix*vec4(position,1.);
      pos=(toLocal*world).xyz;
      norm=mat3(modelMatrix)*normal;
      gl_Position=projectionMatrix*viewMatrix*world;
    }`,fragmentShader:`${$}
    ${e===`detailing`?it:``}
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
        vec3 root=texture2D(grain,uv*vec2(4.5,6.)+field.r*.037).rgb;
        float colony=smoothstep(.41,.69,root.g*.53+bank*.19+grit.r*.53);
        float fringe=smoothstep(.51,.68,root.r+.13*root.b)*colony;
        stain*=.57+.56*root.g+.33*fringe;
        stain+=spores*tuft*vec3(.36,.34,.12)+fringe*vec3(.067,.093,.017);
        stain*=1.-.44*smoothstep(.43,.5,max(grout.x,grout.y));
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
        float scaleEdge=smoothstep(.024,.084,abs(.55-grit.r+.08*field.g));
        rust*=(.46+.54*scale)*(.54+.56*scaleEdge);
        rust+=vec3(.29,.146,.039)*(1.-scaleEdge)*step(.49,grit.r)*field.g;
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
        float run=smoothstep(.62,.85,streak+.17*grit.g)*smoothstep(.26,.64,splash);
        float speckle=smoothstep(.76,.94,field.b+.24*grit.r)*smoothstep(.35,.8,splash);
        mud=max(mud,trail*smoothstep(.3,.75,field.g));
        mud=max(mud,low*speckle+.34*run);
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
    }`})}(this.id,this.grain,e,this.stage,this.patches),i=n?this.side?new N((e,t)=>Q(t)-925*c):new N(nt,[-4.8,2.4]):void 0;this.flow.pose.surface=i;let a=i?function(e,t,n,r){return n?(D(e,t,8,H,(e,t)=>{let i=z+1302*t,a=Math.max(L,q(i)),o=n*(a+(Math.min(R,J(i))-a)*e-E)*c;return[o,X(i),r.height(o,X(i))]}),(e,t)=>{let r=Z(t),i=E+n*e/c;return r>=z&&r<=1440&&i>=L&&i<=R&&i>=q(r)&&i<=J(r)}):(D(e,t,80,192,(e,t)=>{let n=X(z+1152*t),i=Q(n)*Math.sin(V*(2*e-1));return[i,n,r.height(i,n)]}),(e,t)=>t>=X(z)&&t<=X(B)&&Math.abs(e)<=Q(t)*Math.sin(V))}(this.root,r(1083033),this.side,i):function(e,t,n){if(e===`restoration`)return function(e,t){let n=new ie;n.moveTo(-2.87,.87),n.bezierCurveTo(-2.18,1.57,-1.42,1.12,-1.14,.61),n.bezierCurveTo(-.92,.21,-.76,.27,1.29,.33),n.bezierCurveTo(1.7,.33,1.69,.86,2.3,.86),n.absarc(2.3,0,.86,Math.PI/2,-Math.PI/2,!0),n.bezierCurveTo(1.69,-.86,1.7,-.33,1.29,-.33),n.bezierCurveTo(-.52,-.29,-.98,-.23,-1.27,-.68),n.bezierCurveTo(-1.99,-1.73,-3.33,-1.04,-3.29,-.12),n.lineTo(-2.43,-.52),n.lineTo(-1.91,-.21),n.lineTo(-1.88,.42),n.closePath();let r=new te;for(let e=0;e<=24;e++){let t=e%2==0?.51:.437,n=e*Math.PI/12;e?r.lineTo(2.3+t*Math.cos(n),t*Math.sin(n)):r.moveTo(2.3+t,0)}n.holes.push(r);let i=t(0xb6c1ce);ae(e,new re(n,{depth:.23,bevelThickness:.055,bevelSize:.05,bevelSegments:4,curveSegments:18}),i,0,0,-.285),b(e,t(8227739),.17,0,0,2.55,.38,.05,.025);for(let t=-4;t<=4;t++)b(e,i,.18+t*.158,0,.027,.054,.28,.024).rotation.z=-.39;k(e,i,2.3,0,-.012,.68,.035),A(e,7,2.8,-.41);let a=ot(n.getPoints(12)),o=ot(r.getPoints());return(e,t)=>Math.abs(t)<1.3&&a(e,t)&&!o(e,t)}(t,n);let r=e===`lawn`;b(t,r?4469545:3485995,0,0,-.235,6.46,4.04,.34,.095);let i=(r?[0x99553c,0xa26448,0xaa7252]:[0xc1b7a3,0xa8a7a4,0xd5c8ae]).map(e=>n(e)),a=r?2:5,o=r?13:6;for(let e=0;e<a;e++)for(let n=0;n<o;n++){let a=((n+.5)/o-.5)*6.4,U=r?e*3.52-1.76:(e-2)*.8;b(t,i[(n*5+e*7)%3],a,U,-.084,6.4/o-.015,r?.45:.782,.16)}if(r){for(let e of[-1,1])for(let n=-3;n<=3;n++)b(t,i[(n+3)%3],e*2.96,n*.435,-.085,.46,.415,.16);b(t,n(3571766,3),0,0,-.057,5.48,3.09,.125)}return A(t,7.7,5.4,-.49),(e,t)=>Math.abs(e)<(r?2.81:3.2)&&Math.abs(t)<(r?1.62:2)}(this.id,this.root,r);this.contains=a,(t||n)&&(this.flow.trace.contains=a);let o=(e,t)=>a((e-.5)*6.8,(t-.5)*4.2);this.mask=new u(o,512,n,(e,t)=>{let r=(e-.5)*6.8,i=(t-.5)*4.2,a=Math.hypot(r-this.patches[0],i-this.patches[1]),o=Math.hypot(r-this.patches[2],i-this.patches[3]),U=.53+.048*Math.cos(21*r+16*i)+.032*Math.sin(19*i),j=Math.min(a,o);return j>=U?0:n?this.resistance-Math.round(8*j/U):this.resistance}),e.value=this.mask.texture,this.id===`lawn`&&function(e,t,n,r){let i=new le;i.setAttribute(`position`,new et([-.022,0,0,.022,0,0,-.015,.56,0,.015,.56,0,0,1,0],3)),i.setIndex([0,1,2,1,3,2,2,3,4]);let a=new Float32Array(66e3);for(let e=0;e<22e3;e++)a[e*3]=Math.random()*5.62-2.81,a[e*3+1]=Math.random()*3.24-1.62,a[e*3+2]=Math.random();i.setAttribute(`root`,new v(a,3)),i.instanceCount=22e3,ae(e,i,new O({uniforms:{dirt:{value:t},offset:{value:n},patches:{value:r}},side:2,userData:{treat:!0},vertexShader:`${$}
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
        tint=mix(tint,vec3(.58,.42,.18),uncut*smoothstep(.78,.97,root.z)*t*t);
        tint*=1.-dense*uncut*.31;
        tint*=.71+.28*step(0.,position.x)+.13*sin(241.*root.z);
        pos=p;
        norm=vec3(0.,0.,1.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`varying vec3 pos; varying vec3 norm; varying vec3 tint; void main(){gl_FragColor=vec4(tint,1.);}`})).frustumCulled=!1}(this.root,this.mask.texture,this.grain.offset,this.patches),this.tool.add(this.head),this.head.name=this.sprayer?`footprint`:`rotor`,this.guide.approach=()=>{if((n?this.rinsing:this.stage.value===0)&&this.flow.dwellTime<.16)return this.flow.pose.stroke},this.sprayer?(this.jet=oe(this.tool,this.accent,n?this.foamBottle:void 0),k(this.head,this.accent,0,0,.016,1,.025)):t?function(e,t,n,r,i,a){e.add(n,r),y(n,!1),y(r,!0),t.add(i),x(t,m,0,0,.087,.984,.113),k(t,a,0,0,.142,.871,.056,32),x(t,p,0,0,.206,.203,.151,8);for(let e=0;e<10;e++){let n=e*Math.PI/5;g(t,7234654,.677*Math.cos(n),.677*Math.sin(n),.146,.23,.08,.019).rotation.z=n+.42}x(i,0xffedc4,0,0,.102,1.011,.254,40),k(i,0xf6eace,0,0,.121,.958,.116,40),x(i,_,0,0,.239,.79,.068)}(this.tool,this.head,this.grinder,this.polisher,this.bonnet,this.accent):function(e,t){let n=1335895;x(t,_,0,0,.066,.413,.18),k(t,T,0,0,.128,.344,.046,24),g(t,0xffae52,0,0,.008,1.996,.029,.034);let r=C(e);for(let e=0;e<12;e++){let t=(e-5.5)*.216;g(r,m,.318*Math.sin(t),.318*Math.cos(t),-.046,.085,.144,.083).rotation.z=-t}b(e,n,0,.169,.059,.394,.508,.343,.142),x(e,T,0,.071,.221,.092,.028,24),f(e,n,.299,.507,.169,.087),f(e,p,.491,1.85,.068),f(e,n,1.504,2.067,.109),w(e,n,.069,[[0,1.484,0],[.353,1.43,.107],[.429,1.899,.096],[0,2.017,0]]),b(e,T,.109,1.781,0,.076,.264,.092),h(e,m,1.079,.081,5)}(this.tool,this.head)}layout(){let e=this.flow.service,t=e=>(this.random()-.5)*e,n=this.random()<.5?1:-1;if(this.id===`restoration`)this.patches.set([-1.49+t(.47),t(.65),.74+t(1.43),t(.3)]),e.setSites([[-2.01+t(.4),.8+t(.24),.06],[-1.68+t(.38),-.58+t(.21),.06],[t(1.1),t(.22),.07],[1.63,t(.38),.062],[2.94,t(.37),.055]]);else if(this.id===`detailing`)this.patches.set([t(2.4),.84+t(.55),n*(1.79+t(.52)),-.62+t(.6)]),e.setSites([[-1.11+t(.62),.82+t(.43),0],[1.08+t(.62),.88+t(.43),0],[t(1.34),.06,0],[-1.96,-.63+t(.28),0],[1.96,-.63+t(.28),0]]),this.seams=this.side?[[-2.55,-.32,0],[.22*this.side,-.05,0],[2.52,-.43,0],[0,.51,0]]:[[-2.02,-.48,0],[-1.42,-.66,0],[1.42,-.66,0],[2.02,-.48,0]],e.setSites(this.seams,`brush`);else{if(this.patches.set([-1.35+t(1.74),t(2),1.35+t(1.74),t(2)]),this.id===`lawn`){e.setSites([[-2.09+t(1),1.72,.05],[2.17+t(1),1.72,.05],[-2.09+t(1),-1.72,.05],[2.17+t(1),-1.72,.05]]),e.setSites([[-1.91,.54+t(1),.48],[-.63+t(.7),-1+t(.7),.56],[1.03+t(.7),.96+t(.7),.46],[2.03,-.43+t(1),.44]],`first`);return}e.setSites([[-2.18+t(.85),.97+t(.92),.05],[t(.92),1.02+t(.92),.06],[2.2+t(.85),.91+t(.92),.05],[-1.52+t(1),-.96+t(1),.06],[1.53+t(1),-.96+t(1),.06]])}}restore(){this.grain.offset.set(this.random(),this.random()),this.layout(),this.mask.reset(),this.stage.value=0,this.grinder.visible=!0,this.polisher.visible=this.bonnet.visible=!1,this.foamBottle.visible=!0,this.accent.color.setHex(this.sprayer?0x9ce5ff:0xd77729)}showFinished(){this.flow.step.method!==`second`&&(this.stage.value=1,this.flow.step.action!==`刷洗`&&this.mask.reset(()=>!1),this.mask.update(0))}equipped(e){e===`second`&&(this.mask.reset(),this.stage.value=1,this.grinder.visible=!1,this.polisher.visible=this.bonnet.visible=!0,this.foamBottle.visible=!1,this.accent.color.setHex(this.sprayer?6994687:0xffeed9))}drop(){this.rinsing&&this.flow.note(``),this.holdingFoam=!1,this.jammed=!1,this.drag=this.phase=0}get rinsing(){return this.id===`detailing`&&this.flow.step.method===`second`}get width(){let e=this.radius*(.72+this.flow.load*.0056);if(this.rinsing)return e+Math.min(.25,this.flow.dwellTime*.29);let t=Math.min(.26,this.flow.dwellTime*(this.sprayer?.46:.23));return e+this.radius*t}leaveResidue(e){if(this.id===`lawn`){if(Math.abs(e.y)+this.width<1.36)return;let t=this.flow.pose.direction;this.residue.set(e.x+.16*t.x,Math.sign(e.y)*(1.68+.12*t.y),.04),this.surface.deposit(this.residue,.37,8890171,3)}else if(this.id===`detailing`)for(let t=0;t<this.seams.length;t++){let n=this.seams[t],r=e.x-n[0],i=e.y-n[1];r*r+i*i>(this.width+.43)**2||(this.residue.set(n[0]+r*.4,n[1]+i*.4,0),this.surface.deposit(this.residue,.39,7755320,6))}}stamp(e,t){let n=this.id===`detailing`,r=this.rinsing,i=n?r:this.stage.value===0,a=this.width,o=this.flow.pose,U=r?Math.max(0,this.flow.dwellTime-.2)*17:Math.max(0,this.flow.dwellTime-.38)*13,j=this.id===`patio`?this.flow.service.surface.sample(e.x,e.y,1):0,l=(.59+.41*this.flow.bite)*(1+j*.13),u=this.flow.load*l+U,d=this.mask.paint(e.x/6.8+.5,e.y/4.2+.5,a/6.8,a/4.2,i?u:255,o);(this.sprayer&&i||this.id===`restoration`)&&this.surface.displaceFluid(e,a,o),d&&this.stage.value===0&&this.leaveResidue(e);let v=d>0||this.mask.resisted;return this.flow.trace.apply(e,a,t,this.flow.load,v),r||this.mask.resisted&&(this.ctx.platform.haptics?.pulse(`resist`),this.drag=1,this.flow.note(this.id===`lawn`?`密草压住刀盘，按住慢剪或按提示加力`:this.id===`restoration`?`砂轮受阻，顺箭头缓推或按住磨削`:`苔根牢固，顺箭头慢扫或按住冲洗`)),d}guideRinse(e){let t=this.mask.resisted&&this.mask.progress<1;this.holdingFoam&&!t&&e&&this.flow.dwellTime>.15&&this.ctx.platform.haptics?.pulse(`release`),this.holdingFoam=t,t?(this.drag=1,this.ctx.platform.haptics?.pulse(`resist`),this.flow.note(l)):this.flow.note(this.flow.dwellTime>.15?i:``)}get previewHeight(){return this.id===`detailing`?.24:.038}poseTool(){this.jet&&(this.jet.visible=this.pressed);let e=this.flow.pose;this.head.rotation.x=-e.pitch,this.head.scale.set(this.width*e.cross,this.width*e.stretch,this.width)}contact(e,t){if(this.poseTool(),this.tool.position.copy(this.point),this.tool.position.z=this.flow.pose.surface?this.point.z+.064:this.previewHeight,this.rest.copy(this.tool.position),this.jammed&&this.flow.load<=this.flow.step.max&&(this.jammed=!1),!this.flow.accept()){this.holdingFoam=!1,this.flow.trace.apply(this.point,this.width,.14,this.flow.load,!1)&&this.contains(this.point.x,this.point.y)&&(this.jammed=this.flow.load>this.flow.step.max,this.jammed||(this.drag=1,this.ctx.platform.haptics?.pulse(`resist`)),this.play(62,.12,.19),this.flow.load>this.flow.step.max&&((this.id!==`detailing`||this.stage.value===1)&&this.flow.mark(this.point),this.burst(this.point,12))),this.breakStroke();return}let n=this.sweep(t.time);this.rinsing&&this.guideRinse(n),this.drag&&!n&&this.play(130,.1),this.guideMask(this.mask,6.8,4.2),this.progress(this.mask.progress)}animate(e){if(this.mask.update(e),!this.pressed||!this.tool.visible)return;this.phase+=e*(this.sprayer?71:93),this.drag=Math.max(0,this.drag-3.6*e);let t=this.jammed?1:this.drag*(.44+.22*Math.sin(this.phase)),n=this.flow.pose;this.tool.position.copy(this.rest).addScaledVector(n.direction,-.13*t),this.tool.position.z+=t*(this.jammed?.31:.09),n.orient(this.tool,.12*t),this.jammed||(this.sprayer?this.contains(this.point.x,this.point.y)&&this.burst(this.tool.position,2):this.head.rotation.z+=e*30*n.efficiency*(1-.76*this.drag))}dispose(){this.id===`lawn`&&this.accent.dispose(),this.mask?.dispose(),super.dispose()}};export{st as Wash,F as a,rt as c,c as d,X as f,P as i,r as l,s as n,Y as o,E as r,n as s,at as t,t as u};