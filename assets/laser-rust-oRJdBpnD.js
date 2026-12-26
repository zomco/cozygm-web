import{n as e,t}from"./bench-fSrrqxdW.js";import{B as n,L as r,O as i,R as a,_ as o,b,j,n as l,v as u,w}from"./staticParts-CguU0YyN.js";import{A,B,D,K as h,O,T,V as v,x,y}from"./index-IMvFMwTH.js";var s=class e extends O{constructor(e=new a([new h(0,.5),new h(-.5,-.5),new h(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],i=[],o=[],b=[],j=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let t=0;t<e.length;t++)u(e[t]),this.addGroup(j,l,t),j+=l,l=0;this.setIndex(n),this.setAttribute(`position`,new A(i,3)),this.setAttribute(`normal`,new A(o,3)),this.setAttribute(`uv`,new A(b,2));function u(e){let a=i.length/3,j=e.extractPoints(t),u=j.shape,w=j.holes;r.isClockWise(u)===!1&&(u=u.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];r.isClockWise(t)===!0&&(w[e]=t.reverse())}let A=r.triangulateShape(u,w);for(let e=0,t=w.length;e<t;e++){let t=w[e];u=u.concat(t)}for(let e=0,t=u.length;e<t;e++){let t=u[e];i.push(t.x,t.y,0),o.push(0,0,1),b.push(t.x,t.y)}for(let e=0,t=A.length;e<t;e++){let t=A[e],r=t[0]+a,i=t[1]+a,o=t[2]+a;n.push(r,i,o),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},S=`
varying vec3 pos;
varying vec3 norm;
void main(){
  pos = (modelMatrix * vec4(position,1.)).xyz;
  norm = mat3(modelMatrix) * normal;
  gl_Position = projectionMatrix * viewMatrix * vec4(pos,1.);
}`,C=`
uniform sampler2D mask;
uniform sampler2D grain;
uniform vec2 grainOffset;
uniform float trim;
varying vec3 pos;
varying vec3 norm;

float segment(vec2 p, vec2 a, vec2 b){
  vec2 ab = b-a;
  return length(p-a-ab*clamp(dot(p-a,ab)/dot(ab,ab),0.,1.));
}
float bolt(vec2 p){
  vec2 a = vec2(.155,.66), b = vec2(-.43,-.055), c = vec2(-.035,-.055);
  float top = min(segment(p,a,b),min(segment(p,b,c),segment(p,c,-a)));
  float bottom = min(segment(-p,a,b),min(segment(-p,b,c),segment(-p,c,-a)));
  return min(top,bottom);
}
float stamp(vec2 p){
  float r = length(p);
  float ring = abs(r-.88);
  vec2 s = abs(p);
  float wing = segment(vec2(s.x, abs(s.y-.10)), vec2(1.09,0.), vec2(1.79,0.));
  return min(min(bolt(p)*.65, ring),wing);
}
float edge(vec2 p){
  vec2 q = vec2(3.2,2.)-abs(p);
  return min(min(q.x,q.y), (q.x+q.y-.31)*.707);
}
float engraving(vec2 p) {
  float g = min(stamp(p), abs(edge(p)-.17)*1.45);
  return smoothstep(.003,.051,g);
}

void main(){
  vec2 p = pos.xy;
  vec2 uv = p/vec2(6.4,4.)+.5;
  vec4 state = texture2D(mask, uv);
  vec4 n = texture2D(grain, uv+grainOffset);
  vec4 fine = texture2D(grain, uv*2.35+grainOffset);
  float coarse = n.r*.94 + (n.g-.5)*.51 + (fine.g-.5)*.25;
  float grit = (n.b-.5)*.24 + (fine.b-.5)*.16;
  float d = edge(p);
  float dist = length(abs(p)-vec2(2.62,1.42));
  float face = 1.-step(.5,trim);
  float relief = engraving(p);
  float depth = mix(1.,relief,face);
  vec2 stepX = vec2(.014,0.);
  vec2 slope = vec2(engraving(p-stepX)-engraving(p+stepX),
                    engraving(p-stepX.yx)-engraving(p+stepX.yx))*face;
  float patina = smoothstep(.03,.17,d + (n.g-.5)*.18) * smoothstep(.24,.36,dist + grit*.23);
  float rust = state.r * mix(.22,1.,patina) * face;
  vec2 bump = n.gb - .5;
  vec3 N = normalize(norm + vec3(slope*.96+bump*(.072+.47*rust),0.));
  vec3 eye = normalize(cameraPosition-pos);
  vec3 R = reflect(-eye,N);
  vec3 key = normalize(vec3(-.57,.79,.64));
  float diffuse = max(0.,dot(N,key));
  float lobe = dot(R,normalize(vec3(-.4,.51,.73)));
  float band = R.x*.73+R.y*.35 + .078*p.x + .042*p.y;
  float reflection = .17+.25*smoothstep(-.4,.41,band);
  reflection += .45*exp(-pow(abs(band+.08)*6.,2.))+.38*exp(-pow(abs(band-.67)*9.,2.));
  reflection += .18*pow(1.-abs(R.y),9.)+.36*pow(max(lobe,0.),18.);
  float brush = texture2D(grain,uv*vec2(.55,2.)).a-.5;
  float scratches = min(0.,brush+.39)*.84;
  vec3 metal = vec3(.82,.92,1.)*(reflection+.13*brush+scratches+grit*.32);
  metal += vec3(.12,.115,.11)*(diffuse+state.a*.26);
  metal *= .89+.19*n.r;
  vec3 oxide = mix(vec3(.092,.055,.044),vec3(.39,.147,.05),smoothstep(.07,.49,coarse));
  oxide = mix(oxide, vec3(.73,.302,.109),smoothstep(.44,.77,coarse+n.g*.08));
  oxide = mix(oxide, vec3(.94,.58,.23),smoothstep(.78,1.19,coarse+grit));
  oxide = mix(oxide,vec3(.2,.181,.17),1.-smoothstep(.06,.28,coarse+grit));
  oxide *= .62 + .64*diffuse + grit*1.6 + (fine.g-.5)*.44;
  oxide += max(0.,fine.g+n.b-1.6)*.61;
  float scale=smoothstep(.72,.86,n.r);
  oxide=mix(oxide,oxide*vec3(.58,.42,.29)+.17*step(.69,fine.g),scale);
  float lip=abs(fine.r-.48+.08*(n.g-.5));
  oxide*=.61+.39*smoothstep(.0,.053,lip);
  oxide+=vec3(.28,.11,.047)*smoothstep(.015,.033,lip)*(1.-smoothstep(.038,.054,lip))*fine.g;
  vec3 base = mix(metal, oxide, rust);
  if(trim>.5) {
    float dark = smoothstep(.04,.31,trim-1.);
    base *= mix(.83,.22,dark);
    base *= .58+diffuse*.74;
    base = mix(base,oxide, smoothstep(.58,.93,coarse)*.22);
  } else {
    float cavity = smoothstep(.231,.34,dist);
    base *= (.4+.6*cavity)*(.25+.75*depth);
    base += vec3(.7,.57,.45)*max(0.,dot(slope,key.xy))*(1.-.7*rust);
    base *= 1.-.52*max(0.,dot(-slope,key.xy));
  }

  float heat = state.g;
  vec3 hot = vec3(1.2,.26,.018);
  hot += vec3(.55,.78,.62)*smoothstep(.76,1.,heat);
  gl_FragColor = vec4(mix(base,hot,smoothstep(.12,.61,heat)*face),1.);
}`;function d(e,t,n=0){return new T({userData:{treat:!0},uniforms:{mask:{value:e},grain:{value:t},grainOffset:{value:t.offset},trim:{value:n}},vertexShader:S,fragmentShader:C})}var _=6.4;function E(e,t){let n=_/2-Math.abs(e),r=2-Math.abs(t);return n>=0&&r>=0&&n+r>=.31}function m(e,t){let n=(e-.5)*_,r=(t-.5)*4;return E(n,r)&&Math.hypot(Math.abs(n)-2.62,Math.abs(r)-1.42)>.304}function g(e,t,n,r){let i=[];function a(e,t){i.push(e.x,e.y,t)}for(let i=0;i<e.length;i++){let o=(i+1)%e.length;a(e[i],n),a(t[i],r),a(t[o],r),a(e[i],n),a(t[o],r),a(e[o],n)}let o=new O;return o.setAttribute(`position`,new A(i,3)),o.computeVertexNormals(),o}function k(e){let t=_/2+e,n=2+e,r=.31+.59*e;return[new h(t,n-r),new h(t-r,n),new h(-t+r,n),new h(-t,n-r),new h(-t,-n+r),new h(-t+r,-n),new h(t-r,-n),new h(t,-n+r)]}function f(e,t=48){return Array.from({length:48},(n,r)=>{let i=r*t/48,a=Math.PI*2/t,o=Math.floor(i)*a;return new h(Math.cos(o),Math.sin(o)).lerp(new h(Math.cos(o+a),Math.sin(o+a)),i%1).multiplyScalar(e)})}var c=class{grain;group=new y;constructor(e,t,r){this.grain=r;let i=d(t,this.grain),o=d(t,this.grain,1),b=d(t,this.grain,2),j=k(.075);this.group.add(function(){let e=new T({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v;
      void main(){
        v=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`varying vec2 v;
      void main(){
        vec2 q=abs(v)-vec2(2.91,1.71);
        float d=length(max(q,vec2(0.)))+min(max(q.x,q.y),0.)-.31;
        float a=.64*(1.-smoothstep(-.12,.4,d))+.39*(1.-smoothstep(-.15,1.15,d));
        gl_FragColor=vec4(.008,.01,.015,a);
      }`}),t=new D(new x(9,6.8),e);return t.position.set(.085,-.13,-.48),t}(),new D(new s(new a(k(0))),i),new D(g(k(0),j,0,-.076),o),new D(g(j,j,-.076,-.235),b),new D(g(j,k(.043),-.235,-.26),o),new D(g(k(.043),j,-.26,-.28),b),new D(g(j,j,-.28,-.36),o),new D(g(j,k(.008),-.36,-.42),b));let l=new y,u=new D(new n(.112,.112,.025,6),b);u.rotation.x=Math.PI/2,u.rotation.y=Math.PI/6,u.position.z=.022,l.add(new D(g(f(.27),f(.304),.012,.002),b),new D(g(f(.256),f(.27),.024,.012),o),new D(g(f(.217),f(.256),.024,.024),b),new D(g(f(.215),f(.232),.06,.016),b),new D(g(f(.182),f(.215),.092,.06),o),new D(g(f(.115,6),f(.182),.092,.092),o),new D(g(f(.096,6),f(.115,6),.076,.092),b),new D(g(f(.096,6),f(.096,6),.032,.076),b),u);for(let e of[-2.62,2.62])for(let t of[-1.42,1.42]){let n=l.clone();n.position.set(e,t,0),n.rotation.z=e*1.41+t,this.group.add(n)}e.add(this.group)}dispose(){this.group.removeFromParent();let e=new Set,t=new Set;this.group.traverse(n=>{n instanceof D&&(e.add(n.geometry),t.add(n.material))});for(let t of e)t.dispose();for(let e of t)e.dispose();this.group.clear()}},M=new B(0,1,0),N=`
varying vec3 v;
varying vec3 n;
varying vec2 coord;
void main(){
  coord = uv;
  v = (modelMatrix * vec4(position,1.)).xyz;
  n = mat3(modelMatrix)*normal;
  gl_Position = projectionMatrix * viewMatrix * vec4(v,1.);
}`,P=`
varying vec3 v;
varying vec3 n;
varying vec2 coord;
uniform float style;
void main(){
  vec3 N=normalize(n);
  vec3 V=normalize(cameraPosition-v);
  vec3 L=normalize(vec3(-.25,.84,.64));
  float light=max(0.,dot(N,L));
  float shine=max(0.,dot(reflect(-L,N),V));
  float rim=pow(1.-max(0.,dot(V,N)),3.);
  vec3 color=vec3(.078,.088,.108);
  if(style==1.) color=vec3(.27,.295,.33);
  if(style==2.) color=vec3(.035,.042,.054);
  float grain=fract(sin(dot(floor(coord*vec2(740.,120.)),vec2(42.3,237.4)))*7654.7);
  color *= .48+.66*light;
  color += (.18*pow(shine,8.)+.38*pow(shine,60.)+.32*rim)*vec3(.8,.88,1.);
  color += (grain-.5)*.043;
  if(style==3.) color=vec3(1.,.22,.058)+vec3(0.,.36,.15)*light;
  gl_FragColor=vec4(color,1.);
}`;function F(e){return new T({uniforms:{power:{value:0},radius:{value:.22}},vertexShader:`
varying vec2 coord;
void main(){
  coord = uv;
  gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,fragmentShader:`varying vec2 coord; uniform float power; uniform float radius;`+e,transparent:!0,depthWrite:!1,blending:2})}var I=class{head=new y;beam=new D(new x(.44,1.28),F(`
void main(){
  float x=abs(coord.x-.5)*2.;
  float t=coord.y;
  float w=.035+t*.028;
  vec3 beam=vec3(1.,.07,.014)*1.45*exp(-x*4.4);
  beam+=vec3(1.,.73,.58)*(1.-smoothstep(0.,w,x));
  gl_FragColor=vec4(beam*(.4+power),1.);
}`));spot=new D(new x(1.6,1.6),F(`
void main(){
  vec2 p = (coord-.5)*1.6;
  float d=length(p);
  float r=abs(d-radius);
  float tick=step(min(abs(p.x),abs(p.y)),.009);
  float guide=(1.-smoothstep(.004,.012,r))*.62+tick*(1.-smoothstep(.012,.036,r));
  vec3 hot=vec3(1.,.085,.024)*exp(-d*10.)*1.48;
  hot+=vec3(1.,.94,.76)*exp(-d*d*520.);
  hot+=vec3(1.,.35,.035)*exp(-d*5.)*power;
  gl_FragColor=vec4(hot*max(0.,.24+power)+guide*vec3(.94,.88,.72),1.);
}`));assembly=new y;axis=new B;pose=new v;eye=new B;materials=Array.from({length:4},(e,t)=>new T({vertexShader:N,fragmentShader:P,uniforms:{style:{value:t}}}));constructor(e){let t=0,r=(e,r,i,a)=>{let o=new n(r,e,i,64),b=new D(o,this.materials[a]);b.position.y=t+i/2,this.head.add(b),t+=i};r(.073,.073,.028,3),r(.104,.13,.083,1),r(.126,.126,.055,2),r(.137,.139,.04,3),r(.145,.245,.31,0),r(.245,.263,.035,1);for(let e=0;e<4;e++)r(.244,.244,.04,2),r(.272,.272,.048,0),r(.272,.266,.013,1);b(this.head,2569278,0,1.211,0,.67,.734,.592,.097),b(this.head,3568275,0,1.232,.026,.682,.569,.59,.071);for(let e=0;e<5;e++)o(this.head,u,0,1.09+e*.053,.327,.423,.026,.024);b(this.head,u,-.313,1.848,0,.358,.97,.357,.099).rotation.z=.385,b(this.head,0xff7143,-.127,1.763,0,.167,.278,.175).rotation.z=.369,w(this.head,1909032,.081,[[0,1.46,0],[.066,1.897,.022],[.27,2.316,.012],[.253,3.728,.2]]),this.beam.renderOrder=4,this.spot.position.z=.012,this.spot.renderOrder=3,this.assembly.add(this.head,this.spot,this.beam),e.add(this.assembly),this.hide()}hide(){this.assembly.visible=!1}aim(e,t){this.assembly.visible=!0,this.assembly.position.set(e,t,.008)}update(e,t,n,r,i){this.assembly.visible&&(this.axis.copy(r.direction).multiplyScalar(-Math.cos(r.pitch)).setZ(Math.sin(r.pitch)),this.pose.setFromUnitVectors(M,this.axis),this.head.position.copy(this.axis).multiplyScalar(1.26),this.head.quaternion.copy(this.pose),this.beam.position.copy(this.axis).multiplyScalar(.64),this.spot.rotation.z=r.radians,this.spot.scale.set(r.stretch,r.cross,1),this.spot.material.uniforms.radius.value=t,this.spot.material.uniforms.power.value=i?n:-1,this.beam.material.uniforms.power.value=n,this.eye.copy(e).sub(this.assembly.position),this.head.visible=!i||this.eye.normalize().dot(this.axis)<.91,this.beam.visible=i&&this.head.visible,this.eye.applyQuaternion(this.beam.quaternion.copy(this.pose).invert()),this.beam.quaternion.copy(this.pose),this.beam.rotateY(Math.atan2(this.eye.x,this.eye.z)))}dispose(){this.assembly.removeFromParent(),i(this.head),this.beam.material.dispose(),this.beam.geometry.dispose(),this.spot.material.dispose(),this.spot.geometry.dispose(),this.assembly.clear()}},L=[.136,.258,.42],R=new B(0,0,1),z=class{ctx;mask;flow;sparks;emitter;last=new B;unsubscribe;radius=L[1];spot=this.radius;active=!1;lastTime=0;power=0;silenceAfter=0;stamp=new B;get pose(){return this.flow.pose}constructor(e,t,n){this.ctx=e,this.mask=t,this.flow=n,this.sparks=new j(e.scene),this.emitter=new I(e.scene),this.unsubscribe=e.events.on(`toolSize`,e=>{this.radius=L[e]??this.radius})}preview(e){this.spot=this.radius*(.68+.32*this.pose.efficiency),this.emitter.aim(e.x,e.y)}hidePreview(){this.emitter.hide()}sweep(e,t,n){let r=this.active?this.last.distanceTo(e):0,i=r*1e3/Math.max(4,t-this.lastTime)/_,a=Math.max(1,Math.ceil(r/(this.radius*.3))),o=Math.max(0,Math.min(50,t-this.lastTime))/1e3,b=this.active?Math.max(o*1.65,r*1.25)/a:.21;this.spot=this.radius*(.68+.32*this.pose.efficiency+.13*Math.min(1,n));let j=this.spot/_,l=this.spot/4,u=0,w=this.flow.load*(.68+.42*this.pose.efficiency)+Math.min(.65,n)*24,A=!1;for(let t=1;t<=a;t++){let n=this.last.x+(e.x-this.last.x)*t/a,r=this.last.y+(e.y-this.last.y)*t/a,i=this.mask.paint(n/_+.5,r/4+.5,j,l,w,this.pose);this.mask.resisted&&(A=!0),this.flow.trace.apply(this.stamp.set(n,r,0),this.spot,b,this.flow.load,i>0),u+=i}A&&(this.ctx.platform.haptics?.pulse(`resist`),this.flow.note(`厚锈未透，稍停后再扫`)),this.lastTime=t,this.active=!0,this.last.copy(e),this.emitter.aim(e.x,e.y),this.ctx.audio.play(u,i),this.silenceAfter=.065,this.power=Math.min(1,Math.sqrt(u/390)),u&&this.sparks.emit(e,R,Math.ceil(3+this.power*21))}update(e){this.active&&this.silenceAfter>0&&(this.silenceAfter-=e,this.silenceAfter<=0&&this.ctx.audio.play(0,0)),this.power=Math.max(0,this.power-e*8),this.emitter.update(this.ctx.camera.position,this.spot,this.power,this.pose,this.active),this.sparks.update(e)}stop(){this.emitter.hide(),this.active=!1,this.ctx.audio.stop()}reset(){this.stop(),this.sparks.reset(),this.power=0}dispose(){this.stop(),this.unsubscribe(),this.emitter.dispose(),this.sparks.dispose()}},p=class extends l{id=`laser-rust`;mask;workpiece;laser;firing=!1;build(){this.ctx.cameraRig.frameSubject({pitch:.48,yaw:.17,roll:-.045,width:7.7,height:7.22,lift:.06}),t(this.surround,this.grain,!0),this.mask=new e(m,512,!1,(e,t)=>{let n=this.oxide(e,t);return n>190?45+(n-190)*.2:0}),this.workpiece=new c(this.ctx.scene,this.mask.texture,this.grain),this.flow.service.surface.bind(this.workpiece.group),this.flow.trace.contains=E,this.laser=new z(this.ctx,this.mask,this.flow)}get previewHeight(){return 0}poseTool(){this.laser.preview(this.tool.position)}hidePreview(){this.laser.hidePreview()}contact(e,t){if(!E(this.point.x,this.point.y))return this.firing&&this.flow.accept()&&this.laser.sweep(this.point,t.time,this.flow.dwellTime),this.updateCoverage(),this.flow.trace.stop(),this.drop();if(this.firing=!0,!this.flow.accept())return this.trip();this.laser.sweep(this.point,t.time,this.flow.dwellTime),this.updateCoverage()}updateCoverage(){this.guideMask(this.mask,_,4),this.progress(this.mask.progress)}hold(e,t){(this.firing||this.flow.load<=this.flow.step.max)&&this.contact(e,t)}trip(){this.drop(),this.flow.trace.apply(this.point,this.radius,.38,this.flow.load,!1),this.flow.load>this.flow.step.max&&(this.flow.mark(this.point),this.burst(this.point,14))}drop(){this.firing=!1,this.laser.stop()}animate(e){this.firing&&!this.flow.accept()&&this.trip(),this.laser.update(e),this.mask.update(e)}oxide(e,t){let n=this.grain.offset,{data:r,width:i,height:a}=this.grain.image,o=Math.floor((e+n.x)%1*i);return r[4*(Math.floor((t+n.y)%1*a)*i+o)]}restore(){this.grain.offset.set(Math.random(),Math.random()),this.mask.reset((e,t)=>this.oxide(e,t)>56);let e=()=>(Math.random()-.5)*.8;this.flow.service.setSites([[-1.93+e()*.7,.86+e(),.05],[e(),.96+e(),.06],[1.93+e()*.7,.86+e(),.05],[-1.52+e(),-.96+e(),.06],[1.53+e(),-.96+e(),.06]]),this.laser.reset()}dispose(){this.workpiece?.dispose(),this.laser?.dispose(),this.mask?.dispose(),super.dispose()}};export{p as LaserRust};