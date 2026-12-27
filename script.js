const WHATSAPP=""; // número com 55 + DDD, só dígitos
const link=m=>"https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(m);
const liga=()=>document.querySelectorAll("[data-msg]").forEach(a=>{a.href=link(a.dataset.msg);a.target="_blank";a.rel="noopener"});
const P={Amor:["Quartzo rosa","Ligado ao carinho e ao amor-próprio.","#e59ab0"],Calma:["Ametista","Associada à serenidade.","#8a5bb5"],"Proteção":["Turmalina negra","Tradicionalmente usada como amuleto de proteção.","#222"],Prosperidade:["Citrino","Ligado à alegria e à abundância.","#e0a526"],"Renovação":["Quartzo verde","Associado a novos começos.","#4f9d6e"]};
function escolhe(k,b){const[n,t,c]=P[k],d=document.getElementById("pedra");
document.querySelectorAll("#chips button").forEach(x=>x.setAttribute("aria-pressed",x===b));
d.style.setProperty("--cor",c);d.innerHTML=`<h3>${n}</h3><p>${t}</p><a data-msg="Oi! Quero conhecer ${n}">Perguntar sobre ${n}</a>`;
d.classList.remove("muda");void d.offsetWidth;d.classList.add("muda");liga()}
Object.keys(P).forEach((k,i)=>{const b=document.createElement("button");b.textContent=k;b.onclick=()=>escolhe(k,b);chips.append(b);if(!i)escolhe(k,b)});
document.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>carta.textContent=b.dataset.c);
