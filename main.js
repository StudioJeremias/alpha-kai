{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wa=t=>"https://wa.me/5515998275126?text="+encodeURIComponent(t),nova=a=>{a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>{a.href=wa("Olá! Vi o site da Alpha Kai e quero saber como começar a treinar.");nova(a)});
$("[data-year]").textContent=new Date().getFullYear();
// títulos: cada palavra acende
$$("h2").forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const o=document.createElement("span");o.className="w";o.style.setProperty("--i",i);o.textContent=x;return i?[" ",o]:[o]}))});
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// dia e hora de Itapetininga. Domingo e a madrugada de segunda: pedir para confirmar
const agora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));return[p.weekday,+p.hour]};
const hora=()=>{const[d,h]=agora(),duv=d=="Sun"||d=="Mon"&&h<5;document.body.classList.toggle("on",!duv);$("[data-est]").textContent=duv?"24 horas":"Aberta agora";$("[data-status]").textContent=duv?"hoje, confirme no WhatsApp":"24 horas"};hora();setInterval(hora,6e4);
// o ômega é o relógio
const rel=$(".rel"),mk=$$(".mk"),bt=$("[data-soma]");nova(bt);
const vai=h=>{h=Math.max(0,Math.min(23,h));mk.forEach((m,i)=>{m.classList.toggle("f",i<h);m.classList.toggle("at",i==h)});const p=h<5?"da madrugada":h<12?"da manhã":h==12?"meio-dia":h<18?"da tarde":"da noite",n=h==0?"0h":h+"h";
$(".rh").textContent=n;$(".rp").textContent=h==0?"meia-noite":p;$("[data-conta]").textContent=h==0?"à meia-noite":h==1?"à 1h":"às "+n;rel.setAttribute("aria-valuenow",h);rel.setAttribute("aria-valuetext",n);bt.href=wa(`Olá! Vi o site da Alpha Kai e quero treinar por volta ${h==0?"da meia-noite":h==1?"da 1h":"das "+n}. Como faço para começar?`)};
const pega=e=>{const r=rel.getBoundingClientRect(),k=520/r.width,x=(e.clientX-r.left)*k+40-300,y=(e.clientY-r.top)*k-262;let a=(Math.atan2(y,x)*180/Math.PI-90+360)%360;vai(Math.round((a-32)/296*23))};
rel.onpointerdown=e=>{pega(e);if(e.pointerType=="mouse")rel.setPointerCapture(e.pointerId)};rel.onpointermove=e=>{if(e.buttons)pega(e)};
rel.onkeydown=e=>{const v=+rel.getAttribute("aria-valuenow"),n={ArrowRight:v+1,ArrowUp:v+1,ArrowLeft:v-1,ArrowDown:v-1,Home:0,End:23}[e.key];if(n!==undefined){e.preventDefault();vai(n)}};
vai(agora()[1]);
// tocar na logo repete a abertura
const lg=$(".topo__l");lg.onclick=()=>lg.getAnimations({subtree:true}).forEach(a=>{a.cancel();a.play()});
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-70px 0px 0px"}).observe(lg);
// cada bloco entra uma vez
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,conta=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(!calmo)e.querySelectorAll("[data-n]").forEach(conta)}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});
$$("[data-v],[data-w]").forEach(e=>olho.observe(e));}
