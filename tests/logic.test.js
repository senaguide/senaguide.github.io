const assert = require('assert');
const { filterHeroes, roleDistribution, synergyNotes, enhanceCost, farmPlan, tierShareText } = require('../assets/js/logic.js');
const data = require('../data/heroes.json');
const heroes = data.heroes;
assert(heroes.length >= 120, 'heroes >= 120, got ' + heroes.length);
assert(data._note.includes('2026-12-18'), '_note has base date');
// unique ids/names, schema fields
assert.strictEqual(new Set(heroes.map(h => h.id)).size, heroes.length, 'unique ids');
assert.strictEqual(new Set(heroes.map(h => h.name)).size, heroes.length, 'unique names');
const ROLES = ['공격형', '마법형', '방어형', '지원형', '만능형', '미확인'];
const ELEMENTS = ['불', '물', '땅', '빛', '암흑', '미확인'];
heroes.forEach(h => {
  ['id', 'name', 'grade', 'role', 'element', 'emoji', 'tier', 'desc', 'contents', 'released'].forEach(k =>
    assert(h[k] !== undefined && h[k] !== '', h.name + ' missing ' + k));
  assert(['전설', '희귀'].includes(h.grade), h.name + ' grade');
  assert(ROLES.includes(h.role), h.name + ' role ' + h.role);
  assert(ELEMENTS.includes(h.element), h.name + ' element ' + h.element);
  assert(['S', 'A', 'B', 'C', '?'].includes(h.tier), h.name + ' tier ' + h.tier);
  assert.strictEqual(typeof h.limited, 'boolean', h.name + ' limited');
  ['모험', '레이드', '결투장', '성장던전', '공성전'].forEach(c =>
    assert(['S', 'A', 'B', 'C', '-'].includes(h.contents[c]), h.name + ' contents ' + c));
  assert(!h.desc.includes('샘플'), h.name + ' desc has sample text');
});
// key facts
const byId = Object.fromEntries(heroes.map(h => [h.id, h]));
assert.strictEqual(byId.gideon.tier, 'S');
assert(byId.gideon.desc.includes('추정'), 'gideon tier marked as estimate');
assert.strictEqual(byId.tanjiro.limited, true);
assert.strictEqual(byId.zenitsu.limited, true);
assert(heroes.filter(h => h.limited).length >= 8, 'collab limited heroes');
// deck preset ids referenced by decks page / deck.js must exist
const fs = require('fs');
const deckJs = fs.readFileSync(__dirname + '/../assets/js/deck.js', 'utf8');
[...deckJs.matchAll(/'([a-z0-9-]+(?:,[a-z0-9-]+)+)'/g)].forEach(m =>
  m[1].split(',').forEach(id => assert(byId[id], 'preset id missing: ' + id)));
// logic
assert(filterHeroes(heroes, '레이', '', '', '').length >= 2);
assert(filterHeroes(heroes, '', '불', '', '').every(h => h.element === '불'));
assert(filterHeroes(heroes, '', '', '마법형', '전설').every(h => h.role === '마법형' && h.grade === '전설'));
const deck = [heroes[0], heroes[1], heroes[2], heroes[3], null];
assert.strictEqual(Object.values(roleDistribution(deck)).reduce((a, b) => a + b, 0), 4);
assert(synergyNotes([null, null, null, null, null]).length >= 2);
const magic = heroes.filter(h => h.role === '마법형').slice(0, 3);
assert(synergyNotes([...magic, heroes[2], heroes[3]]).some(n => n.includes('마법형 3명')));
assert.strictEqual(enhanceCost(0, 1, 10000, 1.25), 10000);
assert(enhanceCost(0, 15, 10000, 1.25) > enhanceCost(0, 5, 10000, 1.25));
assert.deepStrictEqual(farmPlan(300, 6, 1.5, 1000), { runs: 50, minutes: 75, exp: 50000, leftoverKeys: 0 });
assert.strictEqual(tierShareText({ S: ['이브'], A: [] }), 'S: 이브\nA: -');
console.log('ALL TESTS PASS (' + heroes.length + ' heroes)');
