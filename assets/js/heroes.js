let heroes=[], sel={element:'',role:''};
const $=id=>document.getElementById(id);
function tierClass(t){return ['S','A','B','C'].includes(t)?'tier-'+t:'tier-unknown';}
function tierLabel(t){return t==='?'?'티어 미확인':t+' 티어';}
function chips(id, vals, key){ $(id).innerHTML=vals.map(v=>`<span class="chip${sel[key]===v?' on':''}" data-v="${v}">${v||'전체'}</span>`).join('');
 $(id).querySelectorAll('.chip').forEach(c=>c.onclick=()=>{sel[key]=c.dataset.v;chips(id,vals,key);render();}); }
function render(){ const list=filterHeroes(heroes,$('q').value.trim(),sel.element,sel.role,$('grade').value);
 $('list').innerHTML=list.map(h=>`<div class="card hero-card" data-id="${h.id}"><span class="face"><i>${h.emoji}</i></span><b>${h.name}</b><span>${h.element} · ${h.role} · ${h.grade}${h.limited?' · 한정':''}</span><br><span class="tier-badge ${tierClass(h.tier)}">${tierLabel(h.tier)}</span></div>`).join('')||'<p>검색 결과가 없습니다.</p>';
 $('list').querySelectorAll('.hero-card').forEach(c=>c.onclick=()=>detail(c.dataset.id)); }
function detail(id){ const h=heroes.find(x=>x.id===id); if(!h)return;
 $('detail').innerHTML=`<h2>${h.emoji} ${h.name}</h2><p>${h.element} · ${h.role} · ${h.grade} · <span class="tier-badge ${tierClass(h.tier)}">${tierLabel(h.tier)}</span>${h.limited?' · <span class="tier-badge tier-limited">콜라보 한정</span>':''}</p>
 <p class="meta">출시: ${h.released||'미확인'}</p><p>${h.desc}</p>
 <table><tr><th>콘텐츠</th><th>등급</th></tr>${Object.entries(h.contents).map(([k,v])=>`<tr><td>${k}</td><td>${v}</td></tr>`).join('')}</table>
 <p class="meta">티어 기준: 국민트리 티어표 2026-11-30 (기드온은 S 추정). "-"는 미확인/활용 어려움입니다.</p>
 <p><a class="btn ghost small" href="../deck/?deck=${h.id}">덱 빌더에 넣기</a> <button class="btn" onclick="document.getElementById('detail').close()">닫기</button></p>`;
 $('detail').showModal(); }
fetch('../data/heroes.json').then(r=>r.json()).then(d=>{heroes=d.heroes;
 chips('elements',['','불','물','땅','빛','암흑'],'element');
 chips('roles',['','공격형','마법형','방어형','지원형','만능형'],'role');
 $('q').oninput=render; $('grade').onchange=render;
 const q=new URLSearchParams(location.search).get('q');
 if(q){$('q').value=q;}
 render();
 if(q){const exact=heroes.find(h=>h.name===q); if(exact)detail(exact.id);}});
