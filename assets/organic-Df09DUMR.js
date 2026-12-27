import{x as e}from"./Activity-BwT7FvZY.js";function t(t,n,r=!1){let i=e(n,r?75:42,r?7820377:4403499,t);return i.bumpScale=r?.016:.029,i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 uv0=1.-abs(mod(vBumpMapUv,2.)-1.);
      vec3 cells=texture2D(bumpMap,uv0).rgb;
      vec3 pores=texture2D(bumpMap,1.-abs(mod(uv0*2.7,2.)-1.)).rgb;
      vec3 layers=texture2D(bumpMap,uv0*.53+cells.g*.012).rgb;
      float capillary=1.-smoothstep(.0,.038,abs(layers.r-.47));
      float pit=smoothstep(.71,.93,pores.g);
      float occlusion=.86+.18*cells.r+.14*cells.g+.042*pores.b;
      diffuseColor.rgb*=occlusion*(1.-.22*pit);
      diffuseColor.gb*=1.-.083*capillary*layers.g-.12*smoothstep(.46,.79,layers.r);
      diffuseColor.r*=.94+cells.r*.08;
    `)},i}export{t};