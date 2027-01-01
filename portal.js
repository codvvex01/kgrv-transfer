'use strict';
const $=s=>document.querySelector(s);
const source='https://github.com/codvvex01/kgrv-transfer-private';
const download=name=>source+'/raw/416b0b27eb1384b9efac311523eed5dd12e794b0/'+encodeURIComponent(name);
const paths={
 github:'M9 22v-4c-4 .9-4-2-6-2m12 6v-4a4 4 0 0 0-1-3c3 0 6-1 6-6a5 5 0 0 0-1-3 5 5 0 0 0 0-4s-1 0-4 2a12 12 0 0 0-6 0C6 2 5 2 5 2a5 5 0 0 0 0 4 5 5 0 0 0-1 3c0 5 3 6 6 6a4 4 0 0 0-1 3',
 external:'M6 18 18 6M6 6h12v12',download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',branch:'M6 5v11m12-7q0 7-10 8M3 19a3 3 0 1 0 6 0 3 3 0 1 0-6 0M15 6a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3M12 14v3',menu:'M3 5h18M3 12h18M3 19h18',search:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0m-2 6 5 5',folder:'M2 5h8l2 3h10v12H2z',right:'m9 6 6 6-6 6',shield:'m12 2 8 3v6q0 7-8 11-8-4-8-11V5zM8 11l3 3 5-5',x:'M5 5l14 14M5 19 19 5',copy:'M9 9h12v12H9zM5 15H3V3h12v2',
 box:'M12 2 2 7l10 5 10-5zM2 7v11l10 5 10-5V7M12 12v11',device:'M6 2h12v20H6zM11 18h2',server:'M3 4h18v6H3zM3 14h18v6H3zM6 7h1m-1 10h1',layers:'m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',ai:'M10 3Q9 11 2 12q7 1 8 9 2-8 9-9-7-1-9-9zM19 2v5m-2.5-2.5h5',gym:'M2 10v4m20-4v4M5 6v12m14-12v12M8 4v16M16 4v16m-8-8h8',db:'M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',img:'M3 3h18v18H3zM3 17l6-6 5 5 3-3 4 4M16 8h.1',doc:'M5 2h9l5 5v15H5zM13 2v6h6M9 12h6m-6 4h5',issue:'M12 7v6m0 4h.1M2 12a10 10 0 1 0 20 0 10 10 0 0 0-20 0',code:'M7 6l-5 6 5 6m10-12 5 6-5 6m-3-15-4 18'
};
function icon(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'}
const icons='box device server layers ai gym db grid img shield doc branch issue code'.split(' ');
document.querySelectorAll('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon));
$('.github').setAttribute('aria-label','GitHub · приватный репозиторий');
document.querySelectorAll('[data-file]').forEach(n=>n.href=download(n.dataset.file));
const aside=$('aside'),input=$('#q'),dialog=$('#view');
function menu(on){aside.classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',on)}
$('#menu').onclick=()=>{menu(!aside.classList.contains('open'));if(aside.classList.contains('open'))aside.scrollIntoView({block:'start'})};
sections.forEach(({title},i)=>{
 const a=document.createElement('a');a.href='#'+i;a.innerHTML=icon(icons[i]);a.append(title);
 a.onclick=()=>{input.value='';menu(false);if(location.hash==='#'+i)render();if(innerWidth<761)requestAnimationFrame(()=>$('.files').scrollIntoView())};
 $('#nav').append(a);
});
const size=f=>{const n=new TextEncoder().encode(f.body).length;return n>1024?(n/1024).toFixed(1)+' КБ':n+' Б'};
function render(){
 const idx=Number(location.hash.slice(1))||0,section=sections[idx]||sections[0],query=input.value.trim().toLowerCase();
 const result=$('#items');result.replaceChildren();
 [...$('#nav').children].forEach((a,i)=>{if(!query&&section===sections[i])a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 $('#where').textContent=query?'Поиск':section.title;
 $('#heading').textContent=query?'Результаты поиска':section===sections[0]?'Файлы проекта':section.title;
 for(const s of query?sections:[section])for(const f of s.files){
   if(query&&![s.title,f.name,f.desc,f.body].join(' ').toLowerCase().includes(query))continue;
   const el=document.createElement(f.link?'a':'button');el.className='row';
   if(f.link)el.href=download(f.link);else el.onclick=()=>openDoc(f);
   const img=f.name.endsWith('zip')?'box':f.name.endsWith('bundle')?'branch':/\.(css|py|json|sh)$/.test(f.name)?'code':'doc';
   el.innerHTML='<span class="badge '+(f.link?'hot':'')+'">'+icon(img)+'</span><span><strong></strong><small></small></span><span class="size"></span>'+icon(f.link?'lock':'right');
   el.querySelector('strong').textContent=f.name;el.querySelector('small').textContent=query?s.title+' · '+f.desc:f.desc;el.querySelector('.size').textContent=f.link?'GitHub':size(f);
   result.append(el);
 }
 $('#desc').textContent=query?'Найдено файлов — '+result.children.length:'Открытые материалы и ссылки на закрытые файлы GitHub.';
 if(!result.children.length)result.innerHTML='<p class="empty">Попробуйте другое название или раздел.</p>';
}
let objectURL;
function openDoc(f){
 $('#copylabel').textContent='Копировать';$('#name').textContent=f.name;$('#kind').innerHTML=icon('doc');
 const code=$('#text');code.replaceChildren();
 for(const piece of f.body.split(/(#[^\n]*|"[^"\n]*"|\b(?:from|import|in|for|as|with|if|raise|print|git|python3|set|sha256sum)\b|\b\d+\b|[.][\w-]+(?= \{)|--[\w-]+)/g)){
  if(!piece)continue;
  const type=piece.startsWith('#')?'key':piece.startsWith('"')?'str':/^\d+$/.test(piece)?'num':/^(from|import|in|for|as|with|if|raise|print|git|python3|set|sha256sum|[.][\w-]+|--[\w-]+)$/.test(piece)?'key':'';
  if(!type){code.append(piece);continue}
  const t=document.createElement('span');t.className=type;t.textContent=piece;code.append(t)
 }
 objectURL=URL.createObjectURL(new Blob([f.body],{type:'text/plain;charset=utf-8'}));$('#save').href=objectURL;$('#save').download=f.name;
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(f.body);$('#copylabel').textContent='Скопировано'}catch{const sel=getSelection(),r=document.createRange();r.selectNodeContents(code);sel.removeAllRanges();sel.addRange(r);$('#copylabel').textContent='Текст выделен'}};
 dialog.showModal();$('pre').scrollTop=0;
}
$('#close').onclick=()=>dialog.close();dialog.onclose=()=>URL.revokeObjectURL(objectURL);
$('#sum').onclick=()=>openDoc(sections[0].files.at(-1));
input.oninput=render;window.addEventListener('hashchange',()=>{input.value='';render()});
document.addEventListener('keydown',e=>{if(dialog.open)return;if(e.key==='/'&&document.activeElement!==input){e.preventDefault();input.focus()}if(e.key==='Escape'){input.value='';input.blur();render()}});
render();
