import{h as e,v as t}from"./index-V-8X079q.js";import{l}from"./Activity-C1AtEoPG.js";function r(e,t,r=!1){let i=l(t,r?75:42,r?7820377:4403499,e);return i.bumpScale=r?.016:.029,i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 uv0=vBumpMapUv;
      vec3 cells=texture2D(bumpMap,uv0).rgb;
      vec3 pores=texture2D(bumpMap,uv0*2.7).rgb;
      vec3 layers=texture2D(bumpMap,uv0*.53+cells.g*.012).rgb;
      float capillary=1.-smoothstep(.0,.038,abs(layers.r-.47));
      float pit=smoothstep(.71,.93,pores.g);
      float occlusion=.68+.41*cells.r+.27*cells.g+.065*pores.b;
      diffuseColor.rgb*=occlusion*(1.-.39*pit);
      diffuseColor.gb*=1.-.18*capillary*layers.g-.24*smoothstep(.46,.79,layers.r);
      diffuseColor.r*=.91+cells.r*.13;
    `)},i}function i(l,r,i,a){let o=l.attributes.position,s=new e(new Float32Array(o.count*3),3),c=new t,n=new t(i);for(let e=0;e<o.count;e++){let t=o.getX(e),l=o.getY(e),i=o.getZ(e),u=Math.sin(4*t+a)*Math.sin(5*l-i*3)*Math.cos(7*i+a),d=Math.cos(13*t-l*7+a)*Math.sin(11*l+i*19),f=1+.23*u+.092*d;o.setXYZ(e,t*f,l*f,i*f),c.setHex(r).lerp(n,Math.min(1,Math.max(0,.35+u*.43+d*.24+i*.32))),s.setXYZ(e,c.r,c.g,c.b)}return l.setAttribute(`color`,s),l.computeVertexNormals(),l}export{r as n,i as t};