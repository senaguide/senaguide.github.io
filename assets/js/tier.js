const TIERS=['S','A','B','C','D']; let heroes=[], placed={}, selected=null;
const $=id=>document.getElementById(id);
const colors={S:'#b8860b',A:'#7b2d8b',B:'#2456a6',C:'#2e7d32',D:'#555'};
function token(h){return `<span class="token${selected===h.id?' sel':''}" draggable="true" data-id="${h.id}">${h.emoji} ${h.name}</span>`;}
function render(){
 $('tiers').innerHTML=TIERS.map(t=>`<div class="tier-row" data-tier="${t}"><div class="tier-label" style="background:${colors[t]}">${t}</div><div class="tier-items">${heroes.filter(h=>placed[h.id]===t).map(token).join('')}</div></div>`).join('');
 $('pool').innerHTML=heroes.filter(h=>!placed[h.id]).map(token).join('')||'<span class="meta">전부 배치했어요</span>';
 document.querySelectorAll('.token').forEach(el=>{
  el.onclick=e=>{e.stopPropagation();selected=selected===el.dataset.id?null:el.dataset.id;render();};
  el.ondragstart=e=>e.dataTransfer.setData('text/plain',el.dataset.id);});
 document.querySelectorAll('.tier-row').forEach(row=>{
  row.onclick=()=>{if(selected){placed[selected]=row.dataset.tier;selected=null;render();}};
  row.ondragover=e=>e.preventDefault();
  row.ondrop=e=>{e.preventDefault();placed[e.dataTransfer.getData('text/plain')]=row.dataset.tier;render();};});
 $('pool').onclick=()=>{if(selected){delete placed[selected];selected=null;render();}};
 $('pool').ondragover=e=>e.preventDefault();
 $('pool').ondrop=e=>{e.preventDefault();delete placed[e.dataTransfer.getData('text/plain')];render();};
}
$('reset').onclick=()=>{placed={};selected=null;render();};
$('copyText').onclick=async()=>{const tiers={};TIERS.forEach(t=>tiers[t]=heroes.filter(h=>placed[h.id]===t).map(h=>h.name));
 await navigator.clipboard.writeText('[세나 가이드 티어표]\n'+tierShareText(tiers));alert('복사했어요');};
$('saveImg').onclick=()=>{const c=$('canvas'),x=c.getContext('2d');
 x.fillStyle='#0d0d13';x.fillRect(0,0,c.width,c.height);
 x.fillStyle='#fff';x.font='bold 30px sans-serif';x.fillText('세나 가이드 티어표',30,48);
 TIERS.forEach((t,i)=>{const y=80+i*104;
  x.fillStyle=colors[t];x.fillRect(30,y,70,88);
  x.fillStyle='#fff';x.font='bold 34px sans-serif';x.fillText(t,52,y+56);
  x.fillStyle='#17171f';x.fillRect(112,y,c.width-142,88);
  x.fillStyle='#f5f5f7';x.font='20px sans-serif';
  const names=heroes.filter(h=>placed[h.id]===t).map(h=>h.emoji+h.name).join('  ');
  x.fillText(names||'-',128,y+52,c.width-170);});
 const a=document.createElement('a');a.download='sena-tier.png';a.href=c.toDataURL('image/png');a.click();};
fetch('../data/heroes.json').then(r=>r.json()).then(d=>{heroes=d.heroes;render();});
