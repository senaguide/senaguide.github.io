// 추천 덱 프리셋 (decks/ 페이지와 동일 구성, 기준일 2026-12-18)
const PRESETS=[
 ['결투장 만능덱','gelidus,gideon,aris,eileene,karma'],
 ['결투장 공덱','seonran,eileene,eve,pye,hayeon'],
 ['결투장 마덱','dongyoung,millia,bael,yoon,hayeon'],
 ['탄지로·젠이츠 공덱','seonran,tanjiro,zenitsu,eileene,hayeon'],
 ['기드온 총력전덱','giyu,hayeon,gideon,aris,judas'],
 ['기드온 길드전 3인덱','gideon,judas,hayeon'],
 ['레이드 파멸의 눈동자','sein,evan,yui,rachel,biscuit'],
 ['레이드 우마왕','espada,black-rose,karon,biscuit,lina'],
 ['레이드 강철의 포식자','pascal,asura,victoria,lucy,biscuit'],
 ['공성전 월 수호자의 성','juri,miho,evan,biscuit,nata'],
 ['공성전 화 포디나의 성','chloe,lina,biscuit,miho,nata'],
 ['공성전 수 불멸의 성','lina,biscuit,ryan,miho,nata'],
 ['공성전 목 죽음의 성','biscuit,dwaeo,ryan,rachel,eileene'],
 ['공성전 금 고대용의 성','sieg,rachel,biscuit,ryan,eileene'],
 ['공성전 토 혹한의 성','biscuit,poongyeon,ryan,eileene,rachel'],
 ['공성전 일 지옥의 성','biscuit,eileene,xiao,pye,sein'],
 ['모험 광역 편성 예시','seonran,eve,tanjiro,hayeon,lina'],
];
let heroes=[], deck=[null,null,null,null,null], activeSlot=0;
const $=id=>document.getElementById(id);
function loadDeck(ids){
 deck=ids.split(',').slice(0,5).map(id=>heroes.find(h=>h.id===id)||null);
 while(deck.length<5)deck.push(null);
 activeSlot=deck.findIndex(x=>!x); if(activeSlot<0)activeSlot=0;
 render();
}
function render(){
 $('slots').innerHTML=deck.map((h,i)=>`<div class="slot${h?' filled':''}" data-i="${i}" style="${i===activeSlot?'outline:2px solid var(--accent)':''}">
  <span class="e">${h?h.emoji:'＋'}</span><b>${h?h.name:'빈 슬롯'}</b><br><span class="meta">${h?h.element+' · '+h.role:''}</span></div>`).join('');
 $('slots').querySelectorAll('.slot').forEach(s=>s.onclick=()=>{activeSlot=+s.dataset.i;render();});
 $('pool').innerHTML=heroes.map(h=>`<span class="token" data-id="${h.id}">${h.emoji} ${h.name}</span>`).join('');
 $('pool').querySelectorAll('.token').forEach(el=>el.onclick=()=>{
  const h=heroes.find(x=>x.id===el.dataset.id);
  const dup=deck.findIndex(x=>x&&x.id===h.id); if(dup>=0)deck[dup]=null;
  deck[activeSlot]=h; const next=deck.findIndex(x=>!x); if(next>=0)activeSlot=next; render();});
 const dist=roleDistribution(deck), notes=synergyNotes(deck);
 $('analysis').innerHTML='<b>역할 분포</b><br>'+(Object.entries(dist).map(([k,v])=>`${k} ${v}`).join(' · ')||'아직 편성 없음')
  +'<br><b>시너지·점검</b><br>'+notes.map(n=>'• '+n).join('<br>');
 const ids=deck.map(h=>h?h.id:'').join(',');
 history.replaceState(null,'',ids.replace(/,/g,'')?'?deck='+ids:location.pathname);
}
$('clear').onclick=()=>{deck=[null,null,null,null,null];activeSlot=0;render();};
$('copyUrl').onclick=async()=>{await navigator.clipboard.writeText(location.href);alert('공유 링크를 복사했어요');};
fetch('../data/heroes.json').then(r=>r.json()).then(d=>{heroes=d.heroes;
 const sel=$('preset');
 if(sel){PRESETS.forEach(([label,ids])=>{const o=document.createElement('option');o.value=ids;o.textContent=label;sel.appendChild(o);});
  sel.onchange=()=>{if(sel.value)loadDeck(sel.value);};}
 const q=new URLSearchParams(location.search).get('deck');
 if(q)loadDeck(q); else render();});
