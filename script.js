const WHATSAPP="557996461452"; // número com 55 + DDD, só dígitos
const link=m=>"https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(m);
const liga=()=>document.querySelectorAll("[data-msg]").forEach(a=>{a.href=link(a.dataset.msg);a.target="_blank";a.rel="noopener"});
let atual="Quartzo rosa",peca="colar";
function joia(){const s=document.getElementById("joia"),col=peca=="colar";let h="";
for(let i=0;i<30;i++){const a=i/30*Math.PI*2,x=150+95*Math.cos(a),y=(col?110:140)+(col?100:95)*Math.sin(a);
h+=`<circle class="conta" style="animation-delay:${i*25}ms" cx="${x}" cy="${y}" r="9"/>`}
h+=`<g class="pingente"><path d="M150 ${col?208:233}l17 18v35l-17 22-17-22v-35z"/></g>`;s.innerHTML=h;
pedir.dataset.msg=`Oi! Vocês têm ${peca} com ${atual}?`}
document.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{peca=b.dataset.p;document.querySelectorAll("[data-p]").forEach(x=>x.setAttribute("aria-pressed",x===b));joia();liga()});
const P={Amor:["Quartzo rosa","Ligado ao carinho e ao amor-próprio.","#e59ab0"],Calma:["Ametista","Associada à serenidade.","#8a5bb5"],"Proteção":["Turmalina negra","Tradicionalmente usada como amuleto de proteção.","#222"],Prosperidade:["Citrino","Ligado à alegria e à abundância.","#e0a526"],"Renovação":["Quartzo verde","Associado a novos começos.","#4f9d6e"]};
function escolhe(k,b){const[n,t,c]=P[k],d=document.getElementById("pedra");
document.querySelectorAll("#chips button").forEach(x=>x.setAttribute("aria-pressed",x===b));
d.style.setProperty("--cor",c);d.innerHTML=`<h3>${n}</h3><p>${t}</p><a data-msg="Oi! Quero conhecer ${n}">Perguntar sobre ${n}</a>`;
d.classList.remove("muda");void d.offsetWidth;d.classList.add("muda");document.body.style.setProperty("--cor",c);atual=n;joia();liga()}
Object.keys(P).forEach((k,i)=>{const b=document.createElement("button");b.textContent=k;b.onclick=()=>escolhe(k,b);chips.append(b);if(!i)escolhe(k,b)});
document.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{carta.textContent="";requestAnimationFrame(()=>carta.textContent=b.dataset.c)});

// brilhos ao toque e revelação das seções
const calmo=matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!calmo){let t=0;addEventListener("pointermove",e=>{if(Date.now()-t<70)return;t=Date.now();const i=document.createElement("i");i.className="brilho";i.style.left=e.clientX+"px";i.style.top=e.clientY+"px";document.body.append(i);setTimeout(()=>i.remove(),700)});
const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visto");o.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll("section:not(.topo)").forEach(x=>{x.classList.add("revela");o.observe(x)})}
