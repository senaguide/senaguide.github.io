(function(){const opts=['신규 영웅','신규 콘텐츠','밸런스 패치','이벤트 보상'];
 const key='sena-poll-v1';let votes=JSON.parse(localStorage.getItem(key)||'[0,0,0,0]');
 const voted=localStorage.getItem(key+'-voted');
 const el=document.getElementById('poll');if(!el)return;
 function render(){const total=votes.reduce((a,b)=>a+b,0);
  el.innerHTML=opts.map((o,i)=>{const pct=total?Math.round(votes[i]/total*100):0;
   return `<button class="poll-opt" data-i="${i}">${o}${voted!==null?` — ${pct}% (${votes[i]}표)`:''}<div class="bar" style="margin-top:8px"><i style="width:${voted!==null?pct:0}%"></i></div></button>`;}).join('')
   +'<p class="meta">이 기기에서만 집계되는 데모 투표입니다.</p>';
  el.querySelectorAll('.poll-opt').forEach(b=>b.onclick=()=>{if(localStorage.getItem(key+'-voted')!==null)return;
   votes[+b.dataset.i]++;localStorage.setItem(key,JSON.stringify(votes));
   localStorage.setItem(key+'-voted',b.dataset.i);render();});}
 render();})();
