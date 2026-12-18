const $=(s)=>document.querySelector(s),$$=(s)=>[...document.querySelectorAll(s)];
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let lang=store.get('lang')||(navigator.language.startsWith('en')?'en':'es');
const L=()=>D[lang];

function render(){
  document.documentElement.lang=lang;
  $('#lg').textContent=lang==='es'?'EN':'ES';
  $$('[data-i]').forEach(e=>e.textContent=L()[e.dataset.i]);
  $$('#nv a').forEach((a,i)=>a.textContent=L().nav[i]);
  $('#aboutTxt').innerHTML=L().aboutTxt.map(t=>`<p>${t}</p>`).join('');
  $('#svc').innerHTML=L().svc.map(([t,d])=>`<div class="card rv"><h3>${t}</h3><p>${d}</p></div>`).join('');
  $('#soft').innerHTML=L().soft.map(t=>`<span>${t}</span>`).join('');
  $('#stackG').innerHTML=L().stack.map(([t,a],i)=>`<div class="card rv${i===0?' hl':''}"><h3>${t}</h3><div class="tags" style="margin:0">${a.map(x=>`<span>${x}</span>`).join('')}</div></div>`).join('');
  $('#proj').innerHTML=L().projects.map(p=>`<article class="card rv"><span class="tag">${p.tag}</span><h3>${p.n}</h3><p>${p.d}</p>${p.me?`<p class="me"><b>${L().rl}:</b> ${p.me}</p>`:''}<div class="tags">${p.s.map(x=>`<span>${x}</span>`).join('')}</div><div class="links"><a target="_blank" rel="noopener" href="${GH}${p.gh}">${L().ghb}</a>${p.demo?`<a target="_blank" rel="noopener" href="${p.demo}">${L().demo}</a>`:''}</div></article>`).join('');
  $('#heroSk').innerHTML=L().hero.map(t=>`<span>${t}</span>`).join('')+`<span class="ln">${L().learn}</span>`;
  $('#eduL').innerHTML=L().edu.map(([t,d])=>`<div><h3>${t}</h3><p>${d}</p></div>`).join('');
  observe();
}

/* aparición suave al hacer scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
const observe=()=>$$('.rv:not(.in)').forEach(e=>io.observe(e));

/* roles que se escriben solos */
let ri=0,ci=0,del=false,tm;
function type(){
  clearTimeout(tm);const r=L().roles[ri%L().roles.length];
  if(reduce){$('#typed').textContent=r;tm=setTimeout(()=>{ri++;type()},2800);return}
  ci+=del?-1:1;$('#typed').textContent=r.slice(0,ci);
  let w=del?30:70;
  if(!del&&ci===r.length){del=true;w=1800}else if(del&&ci===0){del=false;ri++;w=300}
  tm=setTimeout(type,w);
}

/* terminal */
const out=$('#tout'),inp=$('#tin');
function print(lines,cls){[].concat(lines).forEach(l=>{const d=document.createElement('div');d.textContent=l;if(cls)d.className=cls;out.append(d)});out.scrollTop=out.scrollHeight}
const cmds={
  help:()=>L().t.help,
  whoami:()=>L().t.who,
  skills:()=>L().stack.map(([t,a])=>`${t}: ${a.join(', ')}`),
  projects:()=>L().projects.map(p=>`- ${p.n}: ${GH}${p.gh}`),
  contact:()=>L().t.contact,
  lang:()=>{setLang(lang==='es'?'en':'es');return L().t.lang},
  clear:()=>{out.innerHTML='';return[]}
};
function run(v){print('$ '+v,'p');const f=cmds[v];print(f?f():L().t.nf.replace('{c}',v))}
inp.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const v=inp.value.trim().toLowerCase();inp.value='';if(v)run(v)});
function intro(){
  const c='whoami';
  if(reduce){run(c);print(L().t.help,'h');return}
  let i=0;const iv=setInterval(()=>{inp.value=c.slice(0,++i);if(i===c.length){clearInterval(iv);setTimeout(()=>{inp.value='';run(c);print(L().t.help,'h')},350)}},110);
}

function setLang(l){lang=l;store.set('lang',l);ri=0;ci=0;del=false;render();type()}
$('#lg').onclick=()=>setLang(lang==='es'?'en':'es');

/* tema */
const setTheme=t=>{document.documentElement.dataset.theme=t;store.set('theme',t)};
setTheme(store.get('theme')||(matchMedia('(prefers-color-scheme:light)').matches?'light':'dark'));
$('#th').onclick=()=>setTheme(document.documentElement.dataset.theme==='light'?'dark':'light');

/* menú móvil, progreso de scroll y brillo que sigue al mouse */
$('#bg').onclick=()=>$('#hd').classList.toggle('open');
$$('#nv a').forEach(a=>a.onclick=()=>$('#hd').classList.remove('open'));
addEventListener('scroll',()=>{const h=document.documentElement;$('#bar').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
if(!reduce)addEventListener('pointermove',e=>{document.body.style.setProperty('--x',e.clientX+'px');document.body.style.setProperty('--y',e.clientY+'px')},{passive:true});

render();type();intro();
