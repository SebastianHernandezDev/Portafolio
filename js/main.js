const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let lang=store.get('lang')||(navigator.language.startsWith('en')?'en':'es');
const L=()=>D[lang];

/* Todo el contenido se crea con nodos DOM y textContent (sin innerHTML). */
function h(tag,o={},kids=[]){const e=document.createElement(tag);
  for(const k in o){if(k==='class')e.className=o[k];else if(k==='text')e.textContent=o[k];else e.setAttribute(k,o[k])}
  [].concat(kids).forEach(c=>{if(c)e.append(c)});return e}
const tags=(a,c='tags')=>h('div',{class:c},a.map(x=>h('span',{text:x})));
const ext=(href,text)=>h('a',{href,target:'_blank',rel:'noopener noreferrer',text});
const fill=(sel,nodes)=>$(sel).replaceChildren(...nodes);
const card=(cls,kids)=>h('article',{class:'card rv '+cls},kids);

function render(){
  const l=L();
  document.documentElement.lang=lang;document.title=l.title;$('meta[name=description]').content=l.desc;
  $('#lg').textContent=lang==='es'?'EN':'ES';
  $$('[data-i]').forEach(e=>e.textContent=l[e.dataset.i]);
  $$('#nv a').forEach((a,i)=>a.textContent=l.nav[i]);
  fill('#heroSk',[...l.hero.map(t=>h('span',{text:t})),h('span',{class:'ln',text:l.learn})]);
  fill('#svc',l.svc.map(([t,d,v])=>card(v?'soon':'',[h('span',{class:'tag',text:l.lv[v?2:0]}),h('h3',{text:t}),h('p',{text:d})])));
  fill('#stackG',l.stack.map(s=>card(s.lv===0?'hl':s.lv===2?'soon':'',[h('span',{class:'tag',text:l.lv[s.lv]}),h('h3',{text:s.t}),tags(s.a)])));
  fill('#eduL',l.edu.map(([t,d])=>h('div',{},[h('h3',{text:t}),h('p',{text:d})])));
  fill('#proj',l.projects.map(p=>card(p.hl?'hl':'',[
    h('span',{class:'tag',text:p.tag}),h('h3',{text:p.n}),
    p.pb&&h('p',{},[h('b',{text:l.pbl+': '}),p.pb]),h('p',{text:p.d}),
    p.me&&h('p',{class:'me'},[h('b',{text:l.rl+': '}),p.me]),tags(p.s),
    h("div",{class:"links"},p.links?p.links.map(([t,u])=>ext(u.startsWith("http")?u:GH+u,t)):[ext(GH+p.gh,l.ghb),p.demo&&ext(p.demo,l.demo)])])));
  const q=l.plan;
  fill('#plan',[h('h3',{class:'plan-h',text:l.planT}),card('soon',[h('span',{class:'tag',text:q.tag}),h('h3',{text:q.n}),h('p',{text:q.d}),
    h('ol',{class:'steps'},q.steps.map(s=>h('li',{text:s}))),tags(q.s),h('p',{class:'me',text:q.st})])]);
  fill('#aboutTxt',l.aboutTxt.map(t=>h('p',{text:t})));
  fill('#soft',l.soft.map(t=>h('span',{text:t})));
  observe();
}

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
const observe=()=>$$('.rv:not(.in)').forEach(e=>io.observe(e));

let ri=0,ci=0,del=false,tm;
function type(){
  clearTimeout(tm);const r=L().roles[ri%L().roles.length];
  if(reduce){$('#typed').textContent=r;tm=setTimeout(()=>{ri++;type()},3500);return}
  ci+=del?-1:1;$('#typed').textContent=r.slice(0,ci);
  let w=del?30:60;
  if(!del&&ci===r.length){del=true;w=2000}else if(del&&ci===0){del=false;ri++;w=300}
  tm=setTimeout(type,w);
}

/* terminal */
const out=$('#tout'),inp=$('#tin');
function print(lines,cls){[].concat(lines).forEach(x=>{const d=document.createElement('div');d.textContent=x;if(cls)d.className=cls;out.append(d)});out.scrollTop=out.scrollHeight}
const cmds={
  help:()=>L().t.help,
  whoami:()=>L().t.who,
  skills:()=>L().stack.map(s=>`[${L().lv[s.lv]}] ${s.t}: ${s.a.join(', ')}`),
  projects:()=>L().projects.map(p=>`- ${p.n}: ${p.links?p.links[0][1]:GH+p.gh}`),
  contact:()=>L().t.contact,
  lang:()=>{setLang(lang==='es'?'en':'es');return L().t.lang},
  clear:()=>{out.replaceChildren();return[]}
};
function run(v){print('> '+v,'p');const f=Object.hasOwn(cmds,v)?cmds[v]:null;print(f?f():L().t.nf.replace('{c}',v.slice(0,40)))}
inp.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const v=inp.value.trim().toLowerCase();inp.value='';if(v)run(v)});
function intro(){
  const b=L().t.boot;
  if(reduce){print(b);print(L().t.help,'h');return}
  let i=0;(function n(){if(i<b.length){print(b[i++]);setTimeout(n,380)}else print(L().t.help,'h')})();
}

function setLang(l){lang=l;store.set('lang',l);ri=0;ci=0;del=false;render();type()}
$('#lg').onclick=()=>setLang(lang==='es'?'en':'es');

const setTheme=t=>{document.documentElement.dataset.theme=t;store.set('theme',t);$('#th').setAttribute('aria-pressed',t==='light')};
setTheme(store.get('theme')||(matchMedia('(prefers-color-scheme:light)').matches?'light':'dark'));
$('#th').onclick=()=>setTheme(document.documentElement.dataset.theme==='light'?'dark':'light');

const hd=$('#hd'),bg=$('#bg');
const menu=o=>{hd.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};
bg.onclick=()=>menu(!hd.classList.contains('open'));
$$('#nv a').forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
addEventListener('scroll',()=>{const d=document.documentElement;$('#bar').style.width=(d.scrollTop/(d.scrollHeight-d.clientHeight)*100)+'%'},{passive:true});
if(!reduce)addEventListener('pointermove',e=>{document.body.style.setProperty('--x',e.clientX+'px');document.body.style.setProperty('--y',e.clientY+'px')},{passive:true});

render();type();intro();