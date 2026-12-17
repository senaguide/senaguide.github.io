// Pure logic shared by pages and node tests.
function filterHeroes(heroes, q, element, role, grade) {
  return heroes.filter(h =>
    (!q || h.name.includes(q)) &&
    (!element || h.element === element) &&
    (!role || h.role === role) &&
    (!grade || h.grade === grade));
}
function roleDistribution(deck) {
  const d = {};
  deck.filter(Boolean).forEach(h => { d[h.role] = (d[h.role] || 0) + 1; });
  return d;
}
function synergyNotes(deck) {
  const heroes = deck.filter(Boolean), notes = [];
  const byEl = {}, byRole = roleDistribution(deck);
  heroes.forEach(h => { byEl[h.element] = (byEl[h.element] || 0) + 1; });
  Object.entries(byEl).forEach(([el, n]) => { if (n >= 3) notes.push(el + " 속성 " + n + "명: 속성 시너지 조건 확인"); });
  if ((byRole["마법형"] || 0) >= 3) notes.push("마법형 3명 이상: 마법 편성 조건 발동 가능");
  if ((byRole["공격형"] || 0) >= 3) notes.push("공격형 3명 이상: 공격 편성 조건 발동 가능");
  if (!byRole["지원형"]) notes.push("지원형 없음: 회복/버프 공백 주의");
  if (!byRole["방어형"] && !byRole["만능형"]) notes.push("전열 없음: 방어형 또는 만능형 배치 권장");
  if (heroes.length === 5 && !notes.length) notes.push("균형 잡힌 편성입니다");
  return notes;
}
function enhanceCost(from, to, unitCost, growth) {
  // Assumption-based estimate: cost per step = unitCost * growth^(step)
  let total = 0;
  for (let s = from; s < to; s++) total += Math.round(unitCost * Math.pow(growth, s));
  return total;
}
function farmPlan(keys, keyPerRun, minutesPerRun, expPerRun) {
  const runs = keyPerRun > 0 ? Math.floor(keys / keyPerRun) : 0;
  return { runs, minutes: runs * minutesPerRun, exp: runs * expPerRun, leftoverKeys: keys - runs * keyPerRun };
}
function tierShareText(tiers) {
  return Object.entries(tiers).map(([t, names]) => t + ": " + (names.join(", ") || "-")).join("\n");
}
if (typeof module !== "undefined") module.exports = { filterHeroes, roleDistribution, synergyNotes, enhanceCost, farmPlan, tierShareText };
