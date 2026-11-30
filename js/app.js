const PRODUITS=[
{id:1,nom:"Chemise",cat:"Vêtements",prix:35,tailles:["S","M","L"],ico:"👚",bg:"#f9cfdb",nouveau:1},
{id:2,nom:"Pantalon taille haute",cat:"Vêtements",prix:55,tailles:["S","M","L","XL"],ico:"👖",bg:"#eadcc8",best:1},
{id:3,nom:"Robe fleurie d'été",cat:"Vêtements",prix:69,tailles:["S","M","L"],ico:"👗",bg:"#f5b5bd",best:1},
{id:4,nom:"Jupe plissée",cat:"Vêtements",prix:42,tailles:["S","M","L"],ico:"🩳",bg:"#d9d2d6",nouveau:1},
{id:5,nom:"Sac à main",cat:"Sacs",prix:45,tailles:["Unique"],ico:"👜",bg:"#fbd5e0",best:1},
{id:6,nom:"Sac bandoulière",cat:"Sacs",prix:49,tailles:["Unique"],ico:"👛",bg:"#ddd",nouveau:1},
{id:7,nom:"Cabas",cat:"Sacs",prix:38,tailles:["Unique"],ico:"🛍️",bg:"#efe3d0"},
{id:8,nom:"Escarpins",cat:"Chaussures",prix:79,tailles:["37","38","39","40"],ico:"👠",bg:"#f8c3d4",best:1},
{id:9,nom:"Baskets",cat:"Chaussures",prix:85,tailles:["37","38","39","40","41"],ico:"👟",bg:"#eee9ee",nouveau:1},
{id:10,nom:"Sandales",cat:"Chaussures",prix:59,tailles:["37","38","39","40"],ico:"👡",bg:"#f0e2cd"}];
const PHOTOS={
1:"https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=800&q=85",
2:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=85",
3:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=85",
4:"https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=85",
5:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85",
6:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=85",
7:"https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&q=85",
8:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=85",
9:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85",
10:"https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=800&q=85"};
const COL={1:"#e8899f",2:"#d8c0a0",3:"#c9344f",4:"#3a2a30",5:"#ee9db5",6:"#3a2a30",7:"#d8c0a0",8:"#e8648f",9:"#ffffff",10:"#d8c0a0"};
const SH={1:'<path d="M70 60L100 72L130 60L172 92L156 118L138 106V198H62V106L44 118L28 92Z"/><path d="M85 60L100 90L115 60" class="l"/><path d="M100 90V198" class="l"/>',
2:'<path d="M66 48H134L144 208H108L100 112L92 208H56Z"/><path d="M66 62H134" class="l"/>',
3:'<path d="M84 38L100 56L116 38L126 40L122 100L162 208H38L78 100L74 40Z"/><path d="M78 100H122" class="l"/><path d="M92 110L80 208M108 110L120 208" class="l"/>',
4:'<path d="M66 66H134L164 204H36Z"/><path d="M66 66H134" class="l"/><path d="M82 70L66 204M100 70V204M118 70L134 204" class="l"/>',
5:'<path d="M76 98C76 44 124 44 124 98" class="s"/><rect x="48" y="96" width="104" height="88" rx="16"/><path d="M48 124H152" class="l"/><circle cx="100" cy="124" r="7" fill="#f6dba0"/>',
6:'<path d="M60 96C60 40 140 40 140 96" class="s"/><rect x="46" y="94" width="108" height="86" rx="14"/><path d="M46 122C80 142 120 142 154 122" class="l"/><circle cx="100" cy="138" r="6" fill="#d8b36a"/>',
7:'<path d="M70 92C70 36 130 36 130 92" class="s"/><path d="M42 92H158L148 196H52Z"/><path d="M48 124H152" class="l"/>',
8:'<path d="M36 150C70 148 92 118 100 84L122 90C118 130 142 158 176 164V182H36Z"/><path d="M40 168L34 214H46L58 182Z"/>',
9:'<path d="M26 176V132C58 132 80 112 90 88C108 122 138 122 172 142C184 150 180 176 172 176Z"/><path d="M26 176H174V190H26Z" fill="#e6dce0"/><path d="M92 100L106 112M104 112L116 122" class="l"/>',
10:'<path d="M32 184C50 140 100 130 164 170V188H32Z"/><path d="M70 160C80 120 110 120 118 160M92 158C98 134 118 134 128 164" class="s"/>'};
function art(id,bg){const c=COL[id];const s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 250"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3f6"/><stop offset="1" stop-color="${bg}"/></linearGradient></defs><rect width="200" height="250" fill="url(#g)"/><ellipse cx="100" cy="222" rx="62" ry="9" fill="#7d0a3c" opacity=".12"/><g fill="${c}" stroke="#7d0a3c" stroke-width="2.5" stroke-linejoin="round" stroke-opacity=".55"><style>.l{fill:none;stroke-width:1.6}.s{fill:none;stroke-width:5;stroke-linecap:round}</style>${SH[id]}</g></svg>`;return "data:image/svg+xml,"+encodeURIComponent(s)}
const im=(p,cls="")=>`<img class="${cls}" src="${PHOTOS[p.id]}" alt="${p.nom}" onerror="this.onerror=null;this.src=art(${p.id},'${p.bg}')">`;
const $=s=>document.querySelector(s);
const get=k=>JSON.parse(localStorage.getItem(k)||"null");
const set=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const panier=()=>get("zelya_panier")||[];
const fmt=n=>n+" TND";
function badge(){const b=$("#nb");if(b)b.textContent=panier().reduce((a,l)=>a+l.qte,0)}
function carte(p){return `<article class="card"><div class="ph">${im(p)}</div><div class="in"><span class="tag">${p.cat}</span><h3>${p.nom}</h3><span class="price">${fmt(p.prix)}</span><label>Taille<select id="t${p.id}">${p.tailles.map(t=>`<option>${t}</option>`).join("")}</select></label><button class="btn" onclick="ajouter(${p.id},this)">Ajouter au panier</button></div></article>`}
function ajouter(id,b){const t=$("#t"+id).value,l=panier(),e=l.find(x=>x.id===id&&x.taille===t);
e?e.qte++:l.push({id,taille:t,qte:1});set("zelya_panier",l);badge();b.textContent="Ajouté ✓";setTimeout(()=>b.textContent="Ajouter au panier",1200)}
function accueil(){$("#hero").innerHTML=[3,5,8].map(i=>im(PRODUITS[i-1])).join("");$("#nouv").innerHTML=PRODUITS.filter(p=>p.nouveau).map(carte).join("");$("#best").innerHTML=PRODUITS.filter(p=>p.best).map(carte).join("")}
function catalogue(){const f=()=>{const c=$("#fc").value,t=$("#ft").value,m=+$("#fp").value;
const r=PRODUITS.filter(p=>(!c||p.cat===c)&&(!t||p.tailles.includes(t))&&(!m||p.prix<=m));
$("#liste").innerHTML=r.length?r.map(carte).join(""):'<p class="empty">Aucun article ne correspond. Modifiez vos filtres.</p>';$("#cnt").textContent=r.length+" article(s)"};
const opt=a=>'<option value="">Tous</option>'+[...new Set(a)].map(v=>`<option>${v}</option>`).join("");
$("#fc").innerHTML=opt(PRODUITS.map(p=>p.cat));$("#ft").innerHTML=opt(PRODUITS.flatMap(p=>p.tailles));
document.querySelectorAll(".filters select").forEach(s=>s.onchange=f);f()}
function total(){return panier().reduce((a,l)=>a+PRODUITS.find(p=>p.id===l.id).prix*l.qte,0)}
function rendrePanier(){const l=panier(),el=$("#lignes");$("#tot").textContent=fmt(total());
if(!l.length){el.innerHTML='<p class="empty">Votre panier est vide. <a href="catalogue.html">Voir le catalogue</a></p>';return}
el.innerHTML=l.map((x,i)=>{const p=PRODUITS.find(q=>q.id===x.id);return `<div class="line"><span>${im(p,"th")} <span>${p.nom}<br><small>Taille ${x.taille} · ${fmt(p.prix)}</small></span></span><span><button class="btn sec" onclick="qte(${i},-1)" aria-label="Moins">−</button> ${x.qte} <button class="btn sec" onclick="qte(${i},1)" aria-label="Plus">+</button></span></div>`}).join("")}
function qte(i,d){const l=panier();l[i].qte+=d;if(l[i].qte<1)l.splice(i,1);set("zelya_panier",l);badge();rendrePanier()}
function commander(e){e.preventDefault();if(!panier().length){alert("Ajoutez au moins un article au panier.");return}
const f=new FormData(e.target);
set("zelya_commande",{numero:"ZEL-"+Date.now().toString().slice(-6),nom:f.get("nom"),adresse:f.get("adresse")+", "+f.get("ville"),paiement:f.get("paiement"),total:total()});
set("zelya_etape",0);set("zelya_panier",[]);location.href="suivi.html"}
const ETAPES=["Commande confirmée","En préparation","En livraison","Livrée"];
function suivi(){const c=get("zelya_commande");
if(!c){$("#suivi").innerHTML='<p class="empty">Aucune commande en cours. <a href="catalogue.html">Commencer vos achats</a></p>';return}
const draw=n=>{$("#etapes").innerHTML=ETAPES.map((t,i)=>`<li class="${i<n?"done":i===n?"now":""}">${t}</li>`).join("")};
let n=get("zelya_etape")||0;draw(n);$("#num").textContent=c.numero;
$("#recap").innerHTML=`<p><b>${c.nom}</b><br>${c.adresse}</p><p>Paiement : ${c.paiement}</p><p class="total">Total : ${fmt(c.total)}</p>`;
$("#avance").onclick=()=>{n=Math.min(3,n+1);set("zelya_etape",n);draw(n)}}
document.addEventListener("DOMContentLoaded",badge);
