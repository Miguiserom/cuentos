/* Efectos de imagen (pixel, dither, ascii) y portadas de relleno. Todo se calcula en el navegador. */
const RAMPA=" .:-=+*#%@";
const BAYER=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
const TINTES={"Terror":350,"Amor":325,"Aventura":35,"Ciencia ficción":185,"Fábula":110,"Misterio":265,"Humor":55,"Fantasía":285,"Drama":215,"Histórico":25};
const tinte=g=>TINTES[g]??330;

function aplicaEfecto(origen,destino,modo,hue){
  const W=destino.width,H=destino.height,x=destino.getContext("2d");
  const c=modo==="ascii"?10:modo==="pixel"?12:6,w=Math.ceil(W/c),h=Math.ceil(H/c);
  const t=document.createElement("canvas");t.width=w;t.height=h;
  const tc=t.getContext("2d",{willReadFrequently:true});tc.drawImage(origen,0,0,w,h);
  const d=tc.getImageData(0,0,w,h).data;
  x.fillStyle="#07060c";x.fillRect(0,0,W,H);x.textBaseline="top";x.font=`${c*1.15}px "Space Mono",monospace`;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const k=(j*w+i)*4,r=d[k],g=d[k+1],b=d[k+2],l=(.299*r+.587*g+.114*b)/255;
    if(modo==="pixel"){const q=v=>Math.round(v/64)*64;x.fillStyle=`rgb(${q(r)},${q(g)},${q(b)})`;x.fillRect(i*c,j*c,c,c)}
    else if(modo==="dither"){x.fillStyle=l>(BAYER[j%4][i%4]+.5)/16?`hsl(${hue} 95% 62%)`:"#14082a";x.fillRect(i*c,j*c,c,c)}
    else{x.fillStyle=`rgb(${Math.min(255,r*1.4)},${Math.min(255,g*1.4)},${Math.min(255,b*1.4)})`;x.fillText(RAMPA[Math.min(9,Math.floor(l*10))],i*c,j*c)}
  }
}

function azar(s){let n=0;for(const ch of s)n=(n*31+ch.charCodeAt(0))>>>0;return()=>(n=(n*1664525+1013904223)>>>0)/4294967296}

function portadaGenerada(id,genero,W,H){
  const c=document.createElement("canvas");c.width=W;c.height=H;
  const x=c.getContext("2d"),r=azar(id),h=tinte(genero);
  const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,`hsl(${h} 70% 16%)`);g.addColorStop(1,`hsl(${(h+50)%360} 80% 52%)`);
  x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<14;i++){
    x.fillStyle=`hsla(${(h+r()*90)%360} 80% ${30+r()*50}% / .55)`;const s=40+r()*H*.4;
    if(r()>.5){x.beginPath();x.arc(r()*W,r()*H,s/2,0,7);x.fill()}else x.fillRect(r()*W,r()*H,s,s*(.2+r()));
  }
  x.fillStyle="#fff";x.beginPath();x.arc(W*.72,H*.3,H*.15,0,7);x.fill();
  return c;
}

/* Calavera de relleno hasta que pongas portadas/calavera.jpg */
function calaveraGenerada(W,H){
  const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d"),cx=W/2,cy=H*.44,R=H*.32;
  const f=x.createLinearGradient(0,0,0,H);f.addColorStop(0,"#1a0b3a");f.addColorStop(1,"#4a0f3c");x.fillStyle=f;x.fillRect(0,0,W,H);
  const s=x.createRadialGradient(cx-R*.3,cy-R*.4,R*.1,cx,cy,R*1.3);s.addColorStop(0,"#fff4e6");s.addColorStop(1,"#7d7290");
  x.fillStyle=s;x.beginPath();x.ellipse(cx,cy,R*1.05,R,0,0,7);x.fill();x.fillRect(cx-R*.6,cy+R*.5,R*1.2,R*.75);
  x.fillStyle="#0a0412";
  for(const k of[-1,1]){x.beginPath();x.ellipse(cx+k*R*.42,cy+R*.05,R*.28,R*.32,0,0,7);x.fill()}
  x.beginPath();x.moveTo(cx,cy+R*.25);x.lineTo(cx-R*.12,cy+R*.6);x.lineTo(cx+R*.12,cy+R*.6);x.fill();
  for(let i=0;i<7;i++)x.fillRect(cx-R*.6+i*R*.2,cy+R*.88,R*.025,R*.37);
  return c;
}

/* Carga portadas/<id>.jpg; si no existe (o el navegador la bloquea) usa la generada. */
function cargaPortada(ruta,generador,W,H){
  return new Promise(ok=>{
    const im=new Image();
    im.onload=()=>{
      const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
      const k=Math.max(W/im.width,H/im.height),w=im.width*k,h=im.height*k;
      x.drawImage(im,(W-w)/2,(H-h)/2,w,h);
      try{x.getImageData(0,0,1,1);ok(c)}catch(e){ok(generador())}
    };
    im.onerror=()=>ok(generador());
    im.src=ruta;
  });
}
