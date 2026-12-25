'use strict';
const pages=window.manual, groups=window.groups, sequence=groups.flatMap(g=>g[1]);
const $=id=>document.getElementById(id);
const links=()=>groups.map(([name,ids])=>'<div class="nav-group"><div class="nav-label">'+name+'</div>'+ids.map(id=>'<a class="nav-item" href="#/'+id+'" data-page="'+id+'">'+(pages[id].nav||pages[id].title)+'</a>').join('')+'</div>').join('');
$('side-nav').innerHTML=links();
let current='', headingObserver;
function route(){
 const tokens=location.hash.replace(/^#\/?/,'').split('/');
 const page=pages[tokens[0]]?tokens[0]:'intro';
 if(page!==current){
  current=page;const doc=pages[page], idx=sequence.indexOf(page);
  const prev=idx>0?sequence[idx-1]:null, next=idx>=0&&idx<sequence.length-1?sequence[idx+1]:null;
  document.title=doc.title+' | cat-velne Documentation';
  $('main').innerHTML='<nav class="breadcrumb" aria-label="パンくずリスト"><a href="#/home">ドキュメント</a><span>／</span>'+(page==='home'?'':'<a href="#/intro">HairMotion Manager</a><span>／</span>')+'<span>'+(doc.nav||doc.title)+'</span></nav><div class="doc-head"><h1>'+doc.title+'</h1><p class="lead">'+doc.intro+'</p></div><article class="doc-body">'+doc.body+'</article>'+(prev||next?'<nav class="page-end" aria-label="前後のページ">'+(prev?'<a href="#/'+prev+'"><small>前のページ</small>'+(pages[prev].nav||pages[prev].title)+'</a>':'<div></div>')+(next?'<a class="next" href="#/'+next+'"><small>次のページ</small>'+(pages[next].nav||pages[next].title)+'</a>':'<div></div>')+'</nav>':'')+'<p class="copyright">© 2026 cat-velne.</p>';
  restoreChecks();
  document.querySelectorAll('.nav-item').forEach(a=>a.dataset.page===page?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  const headings=[...$('main').querySelectorAll('h2[id]')];$('toc').innerHTML='<div class="toc-inner"><h2>このページの目次</h2>'+headings.map(h=>'<a href="#/'+page+'/'+h.id+'" data-anchor="'+h.id+'">'+h.textContent+'</a>').join('')+'</div>';
  if(headingObserver)headingObserver.disconnect();
  if('IntersectionObserver' in window){headingObserver=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){document.querySelectorAll('.toc a').forEach(a=>a.classList.toggle('active',a.dataset.anchor===e.target.id));}}},{rootMargin:'-95px 0px -65% 0px'});headings.forEach(h=>headingObserver.observe(h));}
  window.scrollTo({top:0,behavior:'instant'});
  closeMenu();
 }
 if(tokens[1]){
  const el=$(tokens[1]);if(el&&$('main').contains(el)) requestAnimationFrame(()=>el.scrollIntoView({block:'start'}));
 }
}
function closeMenu(){$('sidebar').classList.remove('open');$('overlay').hidden=true;$('menu').setAttribute('aria-expanded','false');}
$('menu').onclick=()=>{const state=$('sidebar').classList.toggle('open');$('overlay').hidden=!state;$('menu').setAttribute('aria-expanded',String(state))};
$('overlay').onclick=closeMenu;
function syncTheme(){const dark=document.documentElement.dataset.theme==='dark';$('theme').textContent=dark?'☀':'☾';$('theme').title=dark?'ライトモード':'ダークモード';$('theme').setAttribute('aria-label',$('theme').title)}
$('theme').onclick=()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem('cv-theme',next)}catch{}syncTheme()};syncTheme();
const searchable=Object.entries(pages).map(([id,doc])=>{const elm=document.createElement('div');elm.innerHTML=doc.body;elm.querySelectorAll('h2,h3,p,li,td,th,figcaption').forEach(el=>el.append(' '));return {id,title:doc.nav||doc.title,intro:doc.intro,text:(elm.textContent||'').replace(/\s+/g,' ').trim()}});
function renderSearch(){
 let query=$('search-input').value.trim().toLocaleLowerCase();const terms=query.split(/\s+/).filter(Boolean);
 const items=searchable.filter(d=>terms.every(t=>(d.title+' '+d.intro+' '+d.text).toLocaleLowerCase().includes(t))).sort((a,b)=>Number(b.title.toLocaleLowerCase().includes(query))-Number(a.title.toLocaleLowerCase().includes(query)));
 $('search-results').replaceChildren();
 if(!items.length){const p=document.createElement('p');p.className='search-empty';p.textContent='一致するページが見つかりませんでした。別のキーワードを入力してください。';$('search-results').append(p);return}
 for(const d of (query?items:items.filter(x=>x.id!=='home').slice(0,6))){const a=document.createElement('a');a.href='#/'+d.id;a.className='result';a.textContent=d.title;const sub=document.createElement('span');const i=d.text.toLocaleLowerCase().indexOf(query);sub.textContent=query&&i>=0?d.text.slice(Math.max(0,i-24),i+75).trim():d.intro;a.append(sub);a.onclick=()=>{ $('search-dialog').close(); if(current===d.id)window.scrollTo({top:0,behavior:'smooth'});};$('search-results').append(a)}
}
function openSearch(){if(!$('search-dialog').open)$('search-dialog').showModal();$('search-input').focus();renderSearch();}
$('search-open').onclick=openSearch;$('search-close').onclick=()=>$('search-dialog').close();$('search-input').oninput=renderSearch;
$('search-dialog').addEventListener('click',e=>{if(e.target===$('search-dialog')){const b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)e.target.close()}})
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}if(e.key==='Escape')closeMenu()});
function restoreChecks(){for(const box of document.querySelectorAll('input[data-check]')){try{box.checked=localStorage.getItem('cv-check-'+box.dataset.check)==='true'}catch{}}}
$('main').addEventListener('change',e=>{const box=e.target.closest('input[data-check]');if(!box)return;try{localStorage.setItem('cv-check-'+box.dataset.check,String(box.checked))}catch{}});
$('main').addEventListener('click',e=>{if(!e.target.closest('.reset-checks'))return;for(const box of document.querySelectorAll('input[data-check]')){box.checked=false;try{localStorage.removeItem('cv-check-'+box.dataset.check)}catch{}}});
window.addEventListener('hashchange',route);route();

$('main').addEventListener('click',async e=>{const button=e.target.closest('[data-copy]');if(!button)return;const target=$(button.dataset.copy),status=button.parentElement.querySelector('.copy-status');if(!target)return;try{await navigator.clipboard.writeText(target.textContent);status.textContent='コピーしました。'}catch{status.textContent='自動コピーできませんでした。テンプレートを選択してコピーしてください。';}});
