'use strict';

// Run from the project directory with node --test tests/engine.test.js.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const data = require('../src/data.js');
const createWorkflow = require('../src/engine.js');

const F = createWorkflow(data);
const furniture = 'pilote-meubles';
const ids = rows => rows.map(row => row.id);
const unique = (values, label) => assert.equal(new Set(values).size, values.length, label);
const sameMembers = (actual, expected, label) =>
  assert.deepEqual([...actual].sort(), [...expected].sort(), label);
const jsonCopy = value => JSON.parse(JSON.stringify(value));
const spec = (rules = [], inserts = [], custom = null) => ({ rules, inserts, custom });

function textFields(row, keys) {
  for (const key of keys.split(' ')) {
    assert.ok(typeof row[key] === 'string' && row[key].trim(),
      `${row.id || row.name || 'Record'} needs nonempty ${key}`);
  }
}

function record(book, step, type = 'accept', overrides = {}) {
  return F.event(book, {
    id: step.id, actor: step.actor, type, confirmed: step.guard,
    note: type === 'accept' ? step.proof : `${type} at ${step.id}`, ...overrides
  });
}

function finish(book) {
  const g = F.replay(book);
  for (const id of g.order) {
    if (!g.state[id]) book = record(book, g.by[id]);
  }
  assert.equal(F.replay(book).complete, true);
  return book;
}

// Follow prerequisites in the source rows, independent of the engine's successor list.
function affected(rows, root) {
  const result = new Set([root]);
  let prior;
  do {
    prior = result.size;
    for (const row of rows) {
      if (row.needs.some(id => result.has(id))) result.add(row.id);
    }
  } while (prior !== result.size);
  return [...result];
}

function assertRetained(old, next, invalid, reported = next.invalid) {
  const removed = new Set(invalid);
  const expected = Object.entries(old.state).filter(([id]) => !removed.has(id));
  sameMembers(reported, invalid, 'Wrong invalidation list');
  assert.deepEqual(next.state, Object.fromEntries(expected), 'Unaffected evidence must survive');
  assert.equal(next.done, expected.filter(([, s]) => s.state === 'done').length);
}

test('Catalog covers 8 families, 60 patterns, 40 principles and 80 operations without dangling links', () => {
  assert.equal(data.families.length, 8);
  unique(data.families, 'Duplicate family');
  for (const [rows, prefix, count, fields] of [
    [data.patterns, 'M', 60, 'entry action proof exit recovery layout'],
    [data.principles, 'P', 40, 'group rule test measure'],
    [data.operations, 'O', 80, 'input output check']
  ]) {
    sameMembers(ids(rows), Array.from({length: count}, (_, i) => prefix + String(i + 1).padStart(2, '0')));
    unique(rows.map(row => row.title), 'Duplicate catalog title');
    for (const row of rows) textFields(row, 'title ' + fields);
  }
  sameMembers(new Set(data.patterns.map(row => row.family)), [1, 2, 3, 4, 5, 6, 7, 8]);
  for (const key of ['operations', 'principles']) {
    for (const row of data.patterns) {
      assert.ok(row[key].length >= 2, `${row.id} needs complementary ${key}`);
      unique(row[key], `${row.id} repeats a link to ${key}`);
    }
    sameMembers(new Set(data.patterns.flatMap(row => row[key])), ids(data[key]), key);
  }
});

test('14 case files match their actors, stages, 170 evidence records, 56 stress tests and 70 rules', () => {
  assert.equal(data.cases.length, 14);
  unique(ids(data.cases), 'Duplicate case');
  sameMembers(Object.keys(data.mapping), ids(data.cases));
  sameMembers(Object.keys(data.rules), ids(data.cases));
  const decisions = data.cases.flatMap(c => c.steps);
  assert.equal(decisions.length, 170);
  unique(decisions.map(s => s.question), 'Repeated decision prompt');
  const proofs = [], tasks = [];
  for (const c of data.cases) {
    textFields(c, 'id title domain hook start finish discussion measure');
    const rows = data.mapping[c.id], rules = data.rules[c.id];
    const owners = c.roles.map(row => row.name);
    unique(owners, c.id);
    sameMembers(new Set(c.steps.map(s => s.actor)), owners, c.id);
    sameMembers(new Set(c.steps.map(s => s.stage)), ids(c.stages), c.id);
    sameMembers(Object.keys(rows), ids(c.steps), c.id);
    for (const role of c.roles) textFields(role, 'name role entry limit resume');
    for (const stage of c.stages) {
      textFields(stage, 'id title');
      assert.ok(stage.tasks.length, c.id);
      for (const task of stage.tasks) {
        textFields(task, 'id title');
        tasks.push(task.id);
      }
    }
    assert.equal(c.tests.length, 4, c.id);
    for (const item of c.tests) textFields(item, 'event response proof');
    for (const [i, step] of c.steps.entries()) {
      textFields(step, 'actor when place question action alternative recovery result visible');
      assert.notEqual(step.action, step.alternative);
      const row = rows[step.id];
      textFields(row, 'pattern proof');
      assert.ok(F.patterns[row.pattern], c.id);
      assert.equal(typeof row.guard, 'boolean');
      assert.ok(row.needs.every(id => ids(c.steps).slice(0, i).includes(id)), step.id);
      proofs.push(row.proof);
    }
    assert.equal(rules.length, 5, c.id);
    unique(ids(rules), c.id);
    for (const rule of rules) {
      textFields(rule, 'id before title trigger actor place action proof result recovery visible');
      assert.match(rule.id, /^R\d+$/);
      assert.ok(owners.includes(rule.actor) && rows[rule.before] && F.patterns[rule.pattern], c.id);
      assert.notEqual(rule.proof, rows[rule.before].proof);
    }
  }
  unique(proofs, 'Evidence needs to identify a specific decision');
  unique(tasks, 'Stage task IDs must be unique');
});

function assertDocument(g) {
  const doc = F.documentOf(g);
  assert.equal(doc.format, 'koa.plan/1.0');
  assert.equal(doc.id, g.c.id);
  assert.equal(doc.edition, g.edition);
  assert.deepEqual(doc.steps, g.steps);
  assert.deepEqual(doc.edges, g.edges);
  assert.deepEqual(doc.levels, g.rank);
  const patterns = [...new Set(g.steps.map(s => s.pattern))].map(id => F.patterns[id]);
  assert.deepEqual(doc.patterns, patterns);
  for (const key of ['principles', 'operations']) {
    const refs = new Set(patterns.flatMap(row => row[key]));
    sameMembers(ids(doc[key]), refs, key);
    for (const row of doc[key]) assert.deepEqual(row, F[key][row.id]);
  }
}

// Check the authored prerequisites after contracting each optional chain back to its anchor.
function assertComposition(c, g, selected) {
  const rows = data.mapping[c.id], rules = data.rules[c.id].filter(r => selected.includes(r.id));
  assert.equal(g.steps.length, c.steps.length + selected.length);
  sameMembers(ids(g.rules), selected);
  for (const base of c.steps) {
    const chain = rules.filter(r => r.before === base.id);
    let previous = rows[base.id].needs;
    for (const rule of chain) {
      const extra = g.by[rule.id];
      assert.equal(extra.source, 'constraint');
      assert.equal(extra.stage, base.stage);
      assert.equal(extra.guard, true);
      assert.deepEqual(extra.needs, previous);
      previous = [rule.id];
    }
    assert.deepEqual(g.by[base.id].needs, previous);
  }
  assert.equal(g.ready.length, 1);
  const terminal = c.steps.at(-1).id;
  assert.deepEqual(g.order.filter(id => !g.next[id].length), [terminal]);
  assert.equal(g.by[terminal].guard, true);
  sameMembers(g.order, ids(g.steps));
  sameMembers(g.rank.flat(), g.order);
  const edges = [];
  for (const s of g.steps) {
    const level = 1 + Math.max(0, ...s.needs.map(id => g.levels[id]));
    assert.equal(g.levels[s.id], level);
    assert.ok(g.rank[level - 1].includes(s.id));
    for (const id of s.needs) {
      assert.ok(g.order.indexOf(id) < g.order.indexOf(s.id));
      assert.ok(g.next[id].includes(s.id));
      edges.push({from: id, to: s.id, relay: g.by[id].actor !== s.actor, move: g.by[id].place !== s.place});
    }
  }
  assert.deepEqual(g.edges, edges);
  assert.deepEqual(g.stats, {
    steps: g.steps.length, roles: c.roles.length, links: edges.length,
    depth: g.rank.length, relays: edges.filter(e => e.relay).length,
    changes: edges.filter(e => e.move).length,
    joins: Object.values(rows).filter(s => s.needs.length > 1).length,
    forks: Object.keys(rows).filter(id => Object.values(rows).filter(s => s.needs.includes(id)).length > 1).length,
    guards: Object.values(rows).filter(s => s.guard).length + selected.length
  });
  assert.ok(g.stats.forks && g.stats.joins, c.id);
  assertDocument(g);
}

// Pick the last eligible line to exercise schedules that differ from the narrative.
function exercise(book, first) {
  const accepted = new Set();
  let g = first;
  for (let i = 0; i < first.steps.length; ++i) {
    const eligible = first.steps.filter(s => !accepted.has(s.id) && s.needs.every(id => accepted.has(id)));
    sameMembers(g.ready, ids(eligible));
    assert.equal(g.done, i);
    assert.equal(g.complete, false);
    const pick = eligible.at(-1);
    assert.ok(pick, 'No eligible step before the terminal decision');
    for (const s of first.steps) {
      if (s.needs.length > 1 && s.needs.includes(pick.id) &&
          s.needs.filter(id => !accepted.has(id)).length === 1) {
        assert.equal(F.status(g, s.id), 'wait');
        assert.throws(() => F.replay(record(book, s)), /prerequisites/i);
      }
    }
    book = record(book, pick);
    accepted.add(pick.id);
    g = F.replay(book);
    assert.deepEqual(g.state[pick.id], {state: 'done', note: pick.proof});
  }
  assert.equal(g.complete, true);
  assert.equal(g.done, first.steps.length);
  assert.deepEqual(g.ready, []);
  return {book, g};
}

test('All 448 distinct compositions reach completion and enforce every join and dependency', t => {
  const graphs = new Set(), patterns = new Set();
  let executions = 0, joins = 0;
  for (const c of data.cases) {
    const variants = F.variants(c.id);
    const independent = ids(data.rules[c.id]).reduce((sets, id) =>
      [...sets, ...sets.map(set => [...set, id])], [[]]);
    const key = selection => [...selection].sort().join(',');
    sameMembers(variants.map(key), independent.map(key), c.id);
    for (const selected of variants) {
      const label = c.id + ' ' + (key(selected) || 'baseline');
      try {
        const book = F.revise(F.fresh(c.id), spec(selected));
        const g = F.replay(book);
        assertComposition(c, g, selected);
        const reversed = F.compile(c.id, spec([...selected].reverse()));
        assert.deepEqual(g.steps, reversed.steps, 'Rule selection order must not change execution');
        const signature = JSON.stringify(g.steps.map(s => [s.id, s.needs]));
        assert.ok(!graphs.has(signature), 'Duplicate dependency graph');
        graphs.add(signature);
        g.steps.forEach(s => patterns.add(s.pattern));
        exercise(book, g);
        executions += g.steps.length;
        joins += g.stats.joins;
      } catch (error) {
        error.message = label + ' — ' + error.message;
        throw error;
      }
    }
  }
  assert.equal(graphs.size, 448);
  sameMembers(patterns, ids(data.patterns));
  t.diagnostic(`${graphs.size} dependency graphs, ${executions} acceptances, ${joins} joins checked one prerequisite early.`);
});

test('Reopening each baseline and fully constrained step clears exactly its dependent work', t => {
  let count = 0;
  for (const c of data.cases) {
    for (const selected of [[], ids(data.rules[c.id])]) {
      const book = finish(F.revise(F.fresh(c.id), spec(selected)));
      const old = F.replay(book);
      for (const step of old.steps) {
        const reset = affected(old.steps, step.id);
        sameMembers(F.children(old, step.id), reset);
        const reopened = F.replay(record(book, step, 'reopen'));
        assertRetained(old, reopened, reset, reopened.log.at(-1).invalid);
        assert.deepEqual(reopened.ready, [step.id]);
        assert.equal(reopened.complete, false);
        for (const id of reset.slice(1)) assert.equal(F.status(reopened, id), 'wait');
        ++count;
      }
    }
  }
  t.diagnostic(`${count} reopenings checked against an independent traversal.`);
});

test('Each of the 70 rule additions and removals preserves evidence outside the affected branch', () => {
  for (const c of data.cases) {
    const book = finish(F.fresh(c.id)), old = F.replay(book);
    for (const rule of data.rules[c.id]) {
      const edited = F.revise(book, spec([rule.id]));
      const g = F.replay(edited);
      const reset = affected(old.steps, rule.before);
      assertRetained(old, g, reset);
      assert.deepEqual(g.ready, [rule.id]);
      assert.equal(F.status(g, rule.before), 'wait');
      const removedEarly = F.replay(F.revise(edited, spec()));
      assert.deepEqual(removedEarly.state, g.state, 'Dropping a rule must not resurrect stale evidence');
      assert.deepEqual(removedEarly.ready, [rule.before]);
      const redone = finish(edited), beforeRemoval = F.replay(redone);
      const removed = F.replay(F.revise(redone, spec()));
      assertRetained(beforeRemoval, removed, [rule.id, ...reset]);
      assert.deepEqual(removed.ready, [rule.before]);
      assert.equal(removed.by[rule.id], undefined);
      assert.deepEqual(removed.steps, old.steps);
    }
  }
});

const insert = {
  id: 'X01', before: 'D05', actor: 'Judith', pattern: 'M32', guard: true,
  place: 'Orgo · First piece → Lot check', action: 'Compare the lot label and approved drawing.',
  proof: 'Judith matched F8 to the approved plan B.'
};

test('Insert and remove a custom checkpoint immediately before the D05 join', () => {
  const book = finish(F.fresh(furniture)), old = F.replay(book);
  const edited = F.revise(book, spec([], [insert])), g = F.replay(edited);
  const reset = affected(old.steps, 'D05');
  assertRetained(old, g, reset);
  assert.deepEqual(g.by.X01.needs, ['D03', 'D04']);
  assert.deepEqual(g.by.D05.needs, ['X01']);
  assert.equal(g.by.X01.stage, old.by.D05.stage);
  assert.equal(g.by.X01.source, 'manual');
  assert.equal(g.by.X01.recovery, F.patterns.M32.recovery);
  assert.deepEqual(g.ready, ['X01']);
  assert.throws(() => F.replay(record(edited, g.by.D05)), /prerequisites/i);
  assert.throws(() => F.replay(record(edited, g.by.X01, 'accept', {confirmed: false})), /confirmation/i);
  const redone = finish(edited);
  const removed = F.replay(F.revise(redone, spec()));
  assertRetained(F.replay(redone), removed, ['X01', ...reset]);
  assert.deepEqual(removed.steps, old.steps);
  assert.deepEqual(removed.ready, ['D05']);
  assert.equal(removed.log.filter(e => e.id === 'X01').length, 1);
});

test('Rules and custom inserts at one anchor form an ordered chain after both original inputs', () => {
  const rule = data.rules[furniture].find(r => r.before === 'D05');
  const second = {...insert, id: 'X02', actor: 'Éloi', guard: false};
  const g = F.compile(furniture, spec([rule.id], [insert, second]));
  assert.deepEqual(g.by[rule.id].needs, ['D03', 'D04']);
  assert.deepEqual(g.by.X01.needs, [rule.id]);
  assert.deepEqual(g.by.X02.needs, ['X01']);
  assert.deepEqual(g.by.D05.needs, ['X02']);
  finish(F.revise(F.fresh(furniture), g.spec));
});

function draft() {
  const step = (id, actor, pattern, needs, guard = false) => ({
    id, actor, pattern, needs, guard, place: `Library · ${id}`,
    action: F.patterns[pattern].action, proof: F.patterns[pattern].proof
  });
  // Deliberately list the join first to catch any reliance on array order.
  return {
    title: 'Weekend reading room', hook: 'A group requests two rooms.', finish: 'Both rooms are booked.',
    steps: [
      step('L04', 'Amy', 'M30', ['L02', 'L03'], true),
      step('L02', 'Jo', 'M10', ['L01']),
      step('L03', 'Jay', 'M10', ['L01']),
      step('L01', 'Amy', 'M01', [])
    ]
  };
}

test('Custom parallel work survives pauses, branch edits, rework and a JSON history round trip', () => {
  const original = draft();
  let book = F.fresh('custom', original);
  const start = F.replay(book), s = start.by;
  assert.deepEqual(start.rank, [['L01'], ['L02', 'L03'], ['L04']]);
  assert.equal(start.stats.roles, 3);
  assert.equal(start.stats.joins, 1);
  assertDocument(start);
  book = record(book, s.L01);
  book = record(book, s.L02, 'block', {note: 'Awaiting a room key.'});
  book = record(book, s.L03);
  const partial = F.replay(book);
  assert.equal(F.status(partial, 'L02'), 'blocked');
  assert.equal(F.status(partial, 'L04'), 'wait');
  assert.deepEqual(partial.ready, []);
  assert.equal(partial.complete, false);
  const changes = draft();
  changes.steps.find(row => row.id === 'L03').proof = 'Desk staff signed for the west room.';
  book = F.revise(book, spec([], [], changes));
  const revised = F.replay(book);
  assertRetained(partial, revised, ['L03']);
  assert.equal(revised.state.L02.note, 'Awaiting a room key.');
  assert.deepEqual(revised.ready, ['L03']);
  const back = F.replay(record(book, s.L01, 'reopen'));
  assertRetained(revised, back, ['L01', 'L02'], back.log.at(-1).invalid);
  book = record(book, s.L02, 'resume', {note: 'Key received.'});
  book = finish(book);
  const full = F.replay(book);
  book = record(book, s.L02, 'reopen', {note: 'Verify the east room again.'});
  const reopened = F.replay(book);
  assertRetained(full, reopened, ['L02', 'L04'], reopened.log.at(-1).invalid);
  book = finish(book);
  const serialized = jsonCopy(book);
  const final = F.replay(serialized);
  assert.deepEqual(final, F.replay(book));
  assert.deepEqual(serialized, book, 'Replay mutated the saved history');
  assert.equal(final.edition, 2);
  assert.equal(final.log.filter(e => e.type === 'edition').length, 2);
  assert.deepEqual(final.log.filter(e => e.id === 'L02').map(e => e.type),
    ['block', 'resume', 'accept', 'reopen', 'accept']);
  assert.equal(final.state.L03.note, 'Desk staff signed for the west room.');
  assert.equal(final.complete, true);
  assert.deepEqual(original, draft(), 'The first edition must stay unchanged');
  const newGoal = {...changes, finish: 'All weekend bookings are confirmed.'};
  const updated = F.replay(F.revise(book, spec([], [], newGoal)));
  assertRetained(final, updated, ids(final.steps));
  assert.deepEqual(updated.ready, ['L01']);
});

test('Invalid custom graphs reject cycles, missing IDs, duplicate IDs and malformed links', () => {
  const invalid = [
    [3, {needs: ['L04']}, /cycle/i],
    [1, {needs: ['L02']}, /cycle/i],
    [1, {needs: ['L99']}, /missing prerequisite/i],
    [1, {needs: ['L01', 'L01']}, /links/i],
    [1, {needs: 'L01'}, /links/i],
    [1, {id: undefined}, /custom step ID/i],
    [1, {id: 'L03'}, /duplicate/i],
    [1, {id: 'D01'}, /custom step ID/i],
    [1, {before: 'L03'}, /custom step ID/i],
    [1, {actor: '  '}, /owner/i],
    [1, {proof: '\n'}, /evidence/i],
    [1, {guard: 'true'}, /checkpoint/i],
    [1, {pattern: 'M99'}, /pattern/i],
    [1, {unexpected: true}, /unexpected field/i]
  ];
  for (const [index, patch, error] of invalid) {
    const custom = draft();
    Object.assign(custom.steps[index], patch);
    assert.throws(() => F.replay(F.fresh('custom', custom)), error, JSON.stringify(patch));
  }
});

test('Invalid configurations cannot assign an unknown owner, bypass a join or add unknown rules', () => {
  for (const [patch, error] of [
    [{actor: 'Unassigned'}, /insertion/i],
    [{before: 'D99'}, /insertion/i],
    [{needs: []}, /insertion/i],
    [{guard: null}, /checkpoint/i],
    [{proof: ' '}, /evidence/i],
    [{pattern: 'M00'}, /pattern/i]
  ]) {
    assert.throws(() => F.compile(furniture, spec([], [{...insert, ...patch}])), error);
  }
  assert.throws(() => F.compile(furniture, spec([], [insert, insert])), /duplicate/i);
  assert.throws(() => F.compile(furniture, spec(['R99'])), /unknown constraint/i);
  assert.throws(() => F.compile(furniture, spec(['R1', 'R1'])), /configuration/i);
  assert.throws(() => F.compile('custom', spec(['R1'], [], draft())), /unknown constraint/i);
  assert.throws(() => F.compile(furniture, spec([], [], draft())), /incompatible/i);
  assert.throws(() => F.replay(F.fresh('missing-case')), /unknown scenario/i);
});

test('Actor ownership, evidence and explicit checkpoint confirmation are mandatory on replay', () => {
  const book = F.fresh(furniture);
  const {D01, D02, D04} = F.replay(book).by;
  const denied = (b, s, type, patch, error) =>
    assert.throws(() => F.replay(record(b, s, type, patch)), error);
  denied(book, D01, 'accept', {actor: D02.actor}, /belongs to/i);
  denied(book, D01, 'accept', {id: 'D99'}, /evidence/i);
  denied(book, D01, 'accept', {note: ' '.repeat(5)}, /evidence/i);
  denied(book, D01, 'accept', {note: 'x'.repeat(901)}, /evidence/i);
  denied(book, D01, 'block', {note: ''}, /evidence/i);
  denied(book, D01, 'skip', {}, /unknown event/i);
  denied(book, D01, 'resume', {}, /not blocked/i);
  denied(book, D01, 'reopen', {}, /completed/i);
  denied(book, D02, 'accept', {}, /prerequisites/i);
  const blocked = record(book, D01, 'block');
  denied(blocked, D01, 'accept', {}, /prerequisites/i);
  denied(blocked, D01, 'block', {}, /cannot be blocked/i);
  denied(blocked, D01, 'resume', {actor: D02.actor}, /belongs to/i);
  const begun = record(book, D01);
  denied(begun, D01, 'accept', {}, /prerequisites/i);
  denied(begun, D01, 'reopen', {actor: D02.actor}, /belongs to/i);
  const checkpoint = record(begun, D02);
  assert.equal(F.status(F.replay(checkpoint), D04.id), 'ready');
  for (const confirmed of [undefined, null, false, 1, 'true']) {
    denied(checkpoint, D04, 'accept', {confirmed}, /confirmation/i);
  }
  const approved = F.replay(record(checkpoint, D04, 'accept', {confirmed: true}));
  assert.equal(F.status(approved, D04.id), 'done');
  assert.deepEqual(approved.ready, ['D03']);
  assert.equal(F.replay(book).done, 0, 'Failed events must leave the source untouched');
});

test('Imported history is validated from its first edition, including size and format limits', () => {
  const seed = F.fresh(furniture);
  const edited = F.revise(finish(seed), spec([], [insert]));
  const invalid = jsonCopy(edited);
  invalid.editions[0].events[0].note = ' ';
  assert.throws(() => F.replay(invalid), /evidence/i);
  assert.throws(() => F.replay({...seed, format: 'koa.plan/1.0'}), /format/i);
  assert.throws(() => F.replay({...seed, editions: []}), /format/i);
  assert.throws(() => F.replay({...seed, editions: Array(251).fill(seed.editions[0])}), /format/i);
  const oversized = {...seed.editions[0], events: Array(3001).fill({})};
  assert.throws(() => F.replay({...seed, editions: [oversized]}), /oversized history/i);
  assert.equal(F.replay(edited).edition, 2);
});

test('Five outcomes each generate eight functional draft configurations', () => {
  assert.equal(data.recipes.length, 5);
  const ids=new Set();
  for(const r of data.recipes){
    for(let mask=0;mask<8;mask++){
      const flags=['private','shift','review'].filter((v,i)=>mask & (1<<i));
      const draft=F.compose(r.id,flags);
      assert.equal(draft.steps.length,r.rows.length+flags.length);
      const b=F.fresh('custom',draft);
      const g=F.replay(b);
      assert.equal(g.steps.filter(s=>g.next[s.id].length===0).length,1);
      assert.equal(g.ready.length,1);
      assert.equal(F.replay(finish(b)).complete,true);
      ids.add(JSON.stringify(g.steps.map(s=>[s.pattern,s.needs])));
    }
  }
  assert.equal(ids.size,40);
  assert.throws(()=>F.compose('missing',[]));
  assert.throws(()=>F.compose('delivery',['shift','shift']));
});

test('The loading dock example holds release while the other 23 tables are packed',()=>{
  let b=F.shippingDemo(),g=F.replay(b);
  assert.equal(g.done,14);
  assert.equal(engineState('D16'),'wait');
  assert.equal(engineState('D14'),'done');
  assert.equal(engineState('D15'),'blocked');
  b=record(b,g.by.D15,'resume');
  b=record(b,g.by.D15);
  g=F.replay(b);
  assert.equal(engineState('D16'),'ready');
  b=record(b,g.by.D16);
  g=F.replay(record(b,g.by.D13,'reopen'));
  assert.equal(engineState('D16'),'wait');
  assert.equal(engineState('D10'),'done');
  assert.equal(engineState('D14'),'done');
  function engineState(id){return F.status(g,id)}
});
