let heroes=[], deck=[null,null,null,null,null], activeSlot=0;
const $=id=>document.getElementById(id);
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
 const q=new URLSearchParams(location.search).get('deck');
 if(q)deck=q.split(',').slice(0,5).map(id=>heroes.find(h=>h.id===id)||null);
 while(deck.length<5)deck.push(null);
 render();});
