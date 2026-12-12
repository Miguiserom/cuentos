/* Páginas, filtros por género y deslizador antes/después. */
const $=(s,r=document)=>r.querySelector(s);
const vista=$("#vista");
const GENEROS=["Todos",...new Set(CUENTOS.map(c=>c.genero))];
const EFECTOS=[["pixel","Pixel"],["dither","Dither"],["ascii","ASCII"]];
const reducir=matchMedia("(prefers-reduced-motion: reduce)").matches;
let filtro="Todos",ruta=0;

function el(t,cl,html){const e=document.createElement(t);if(cl)e.className=cl;if(html!=null)e.innerHTML=html;return e}

function creaSlider(origen,hue){
  const W=origen.width,H=origen.height,caja=el("div","slider"),despues=document.createElement("canvas");
  despues.width=W;despues.height=H;despues.className="despues";
  const asa=el("button",null,"<span>◄ ►</span>");asa.className="asa";
  asa.setAttribute("role","slider");asa.setAttribute("aria-label","Comparar original y efecto");
  asa.setAttribute("aria-valuemin",0);asa.setAttribute("aria-valuemax",100);
  caja.append(origen,despues,el("b","et izq","ANTES"),el("b","et der","DESPUÉS"),asa);
  let p=100,arrastra=false;
  const pon=v=>{p=Math.max(0,Math.min(100,v));caja.style.setProperty("--p",p);asa.setAttribute("aria-valuenow",Math.round(p))};
  const desde=e=>{const r=caja.getBoundingClientRect();pon((e.clientX-r.left)/r.width*100)};
  caja.addEventListener("pointerdown",e=>{caja.setPointerCapture(e.pointerId);arrastra=true;desde(e)});
  caja.addEventListener("pointermove",e=>{if(arrastra)desde(e)});
  caja.addEventListener("pointerup",()=>{arrastra=false});
  asa.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")pon(p-5);if(e.key==="ArrowRight")pon(p+5)});
  const barra=el("div","efectos");
  const pinta=m=>{aplicaEfecto(origen,despues,m,hue);barra.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m===m))};
  EFECTOS.forEach(([m,t])=>{const b=el("button",null,t);b.dataset.m=m;b.onclick=()=>pinta(m);barra.append(b)});
  pinta("dither");pon(100);
  if(reducir)pon(50);
  else{const t0=performance.now(),paso=t=>{const k=Math.min(1,(t-t0)/1400);pon(100-55*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(paso)};requestAnimationFrame(paso)}
  const cont=el("div");cont.append(caja,barra);return cont;
}

function tarjeta(c){
  const a=el("a","tarjeta"),cv=document.createElement("canvas");a.href="#"+c.id;cv.width=480;cv.height=300;
  a.append(cv,el("div","info",`<span class="tag">${c.genero}</span><h3>${c.titulo}</h3><small>${c.min} min</small>`));
  cargaPortada(`portadas/${c.id}.jpg`,()=>portadaGenerada(c.id,c.genero,480,300),480,300).then(o=>aplicaEfecto(o,cv,"pixel",tinte(c.genero)));
  return a;
}

async function home(k){
  const h=el("section","hero");
  h.append(el("h1",null,"TINTA Y<br><span class=\"acc\">PÍXEL</span>"),el("p","sub",`${CUENTOS.length} cuentos escritos. Arrastra la barra y mira la calavera en dither.`));
  vista.replaceChildren(h);
  const o=await cargaPortada("portadas/calavera.jpg",()=>calaveraGenerada(1100,560),1100,560);
  if(k!==ruta)return;
  h.append(creaSlider(o,330));
  const tipos=el("section","tipos");tipos.append(el("p","tipos-et","/TIPO DE CUENTO"));
  const nav=document.createElement("nav");nav.id="generos";nav.setAttribute("aria-label","Géneros");tipos.append(nav);
  const g=el("section","rejilla");
  CUENTOS.filter(c=>filtro==="Todos"||c.genero===filtro).forEach(c=>g.append(tarjeta(c)));
  vista.append(tipos,g);marcaGeneros();
}

async function cuento(i,k){
  const c=CUENTOS[i],d=el("article","lector"),v=el("a","volver","← TODOS");v.href="#";
  d.append(v);vista.replaceChildren(d);
  const o=await cargaPortada(`portadas/${c.id}.jpg`,()=>portadaGenerada(c.id,c.genero,1100,480),1100,480);
  if(k!==ruta)return;
  d.append(creaSlider(o,tinte(c.genero)),el("div","meta",`<span class="tag">${c.genero}</span> ${c.min} min`),el("h2",null,c.titulo));
  c.texto.forEach(t=>d.append(el("p",null,t)));
  const ant=CUENTOS[i-1],sig=CUENTOS[i+1],pie=el("div","pie");
  pie.append(ant?el("a",null,"← "+ant.titulo):el("span"),sig?el("a",null,sig.titulo+" →"):el("span"));
  if(ant)pie.firstChild.href="#"+ant.id;if(sig)pie.lastChild.href="#"+sig.id;
  d.append(pie);
}

function marcaGeneros(){
  const nav=$("#generos");if(!nav)return;
  nav.replaceChildren(...GENEROS.map(g=>{
    const b=el("button",null,g);b.setAttribute("aria-pressed",g===filtro);
    b.onclick=()=>{filtro=g;if(location.hash.length>1)location.hash="";else enruta()};
    return b;
  }));
}

function enruta(){
  const k=++ruta,i=CUENTOS.findIndex(c=>c.id===location.hash.slice(1));
  marcaGeneros();scrollTo(0,0);
  i>=0?cuento(i,k):home(k);
}
addEventListener("hashchange",enruta);enruta();
