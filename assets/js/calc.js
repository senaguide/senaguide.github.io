const $=id=>document.getElementById(id);
function calc(){
 const from=+$('from').value,to=+$('to').value,unit=+$('unit').value,g=+$('growth').value;
 $('enhanceOut').innerHTML=to>from?`예상 총비용: <b>${enhanceCost(from,to,unit,g).toLocaleString()} 골드</b> (가정 기반 추정)`:'목표 강화가 현재보다 커야 합니다.';
 const p=farmPlan(+$('keys').value,+$('kpr').value,+$('mpr').value,+$('epr').value);
 $('farmOut').innerHTML=`입장 <b>${p.runs}회</b> · 예상 시간 <b>${Math.round(p.minutes)}분</b> · 경험치 <b>${p.exp.toLocaleString()}</b> · 남은 열쇠 ${p.leftoverKeys}`;
}
['from','to','unit','growth','keys','kpr','mpr','epr'].forEach(id=>$(id).oninput=calc);calc();
