/*
 * Finite Strike controller regression tests (Node built-ins only).
 * Usage:
 *   node typewriter-strike-regression.cjs [candidate.js] [draft.21-baseline.js]
 *
 * Executes the actual parser helpers and RotationController from the supplied JS
 * in a VM. Uses controlled DOM/animation/clock stand-ins, not a whole browser.
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const candidate = process.argv[2] || path.join(__dirname, 'typewriter-2.9.0-draft.21-pe101.1.js');
const baseline = process.argv[3];
const results = [];

function load(sourcePath, trace) {
  const src = fs.readFileSync(sourcePath, 'utf8');
  const get = (start, end) => {
    const a = src.indexOf(start);
    const b = src.indexOf(end, a + start.length);
    assert(a >= 0 && b > a, 'Expected source markers not present: ' + start);
    return src.slice(a, b);
  };
  const controller = get('  class RotationController {', '  /* ========================================================================\n   *  Heading-aware scheduler');
  const syntax = get('  function splitWords(arg) {', '  function preprocessCommands(root) {');
  const sandbox = {
    console,
    dispatch: (event, payload) => trace.push(['event', payload.phase, payload.word, payload.cycle, payload.timing.terminalStrike]),
    abortError: () => new DOMException('Aborted', 'AbortError'),
    isAbortError: error => error.name === 'AbortError',
    document: {
      createElement() {
        return {
          className: '', style: {}, classList: { add() {} },
          animate() { return { finished: Promise.resolve(), cancel() {} }; },
          remove() { this.parent.line = null; },
        };
      },
    },
  };
  // Keep the raw default in the test instead of simulating the app's configuration.
  const defaultLine = src.match(/strike: \{ speedMs: null, holdMs: null, strikeHoldMs: null(?:, terminalStrike: (true|false))? \}/);
  assert(defaultLine, 'Missing expected Strike config declaration');
  return {
    ...vm.runInNewContext(syntax + '\n' + controller + '\n({ RotationController, parseDynamicCommand })', sandbox),
    defaultTerminalStrike: defaultLine[1] === 'true',
  };
}

async function run(sourcePath, {
  command = 'Strike', arg = 'Restart a PC|Design, build and maintain structures',
  flag, abortAtWait = -1, abortDraw = -1, abortDelete = -1, abortOnCycle = -1,
  empty = false, zeroHold = false,
} = {}) {
  const trace = [];
  const { RotationController, parseDynamicCommand, defaultTerminalStrike } = load(sourcePath, trace);
  const meta = parseDynamicCommand(command, arg);
  if (empty) meta.words = [];
  const abortController = new AbortController();
  let waits = 0, draws = 0, deletes = 0;
  const failIfAborted = () => {
    if (abortController.signal.aborted) throw new DOMException('Aborted', 'AbortError');
  };
  const slot = { word: '', line: null };
  slot.querySelector = selector => selector === '.rotation-strike' ? slot.line : null;
  slot.appendChild = line => { slot.line = line; line.parent = slot; };
  const wait = async ms => {
    trace.push(['wait', ms]);
    if (++waits === abortAtWait) abortController.abort();
    failIfAborted();
  };
  const app = {
    parameters: {
      rotation: {
        speedMs: 500, holdMs: 1000, blankHoldMs: 250, strikeHoldRatio: 0.4,
        effects: { strike: { terminalStrike: flag === undefined ? defaultTerminalStrike : flag,
          ...(zeroHold ? { holdMs: 0, strikeHoldMs: 0 } : {}) } },
      },
      playback: { rate: 1, baseCharacterMs: 50 },
    },
    currentNote: { id: 'test' }, abortController, wait, waitLoop: wait,
    waitIfPaused: async () => failIfAborted(),
    waitForAnimations: async animations => {
      if (++draws === abortDraw) abortController.abort();
      failIfAborted();
      await Promise.all(animations.map(a => a.finished));
    },
  };
  const controller = new RotationController(app);
  controller.ensureSlot = () => slot;
  controller.currentFace = s => s;
  controller.typeWord = async (p,s,w) => { failIfAborted(); s.word=w; trace.push(['type',w]); };
  controller.deleteWord = async (p,s) => {
    trace.push(['delete',s.word]);
    if (++deletes === abortDelete) abortController.abort();
    failIfAborted(); s.word='';
  };
  controller.cubeTo = async(s,w) => { failIfAborted(); s.word=w; trace.push(['slot',w]); };
  const strike = controller.animateStrike.bind(controller);
  const clear = controller.clearStrike.bind(controller);
  const emit = controller.emitCycle.bind(controller);
  controller.animateStrike = async(s,...a) => { trace.push(['strike',s.word]); await strike(s,...a); };
  controller.clearStrike = s => { if (s.line) trace.push(['clear',s.word]); clear(s); };
  controller.emitCycle = (...args) => {
    emit(...args);
    if (args[3] === abortOnCycle) abortController.abort();
  };
  const player = { signal: abortController.signal, effectivePlaybackRate: () => 1 };
  let error = null;
  try {
    await controller.runOperation(player, { meta, node:slot });
    await Promise.all([...controller.loopPromises]);
  } catch (e) { error=e.name; }
  return { word:slot.word, struck:!!slot.line, trace, error };
}
const strikes = r => r.trace.filter(x=>x[0]==='strike').map(x=>x[1]);
const events = r => r.trace.filter(x=>x[0]==='event');
const waits = r => r.trace.filter(x=>x[0]==='wait').map(x=>x[1]);
const semTrace = r => r.trace.map(x=>x[0]==='event'?x.slice(0,4):x);
const good = 'Design, build and maintain structures';
const bad = 'Restart a PC';
async function test(label, fn) {
  try { await fn(); results.push({test:label,result:'PASS'}); }
  catch(e) { results.push({test:label,result:'FAIL',error:e.message}); }
}

(async () => {
  await test('Default correction: final phrase is never struck', async()=>{
    const r=await run(candidate);
    assert.equal(r.error,null); assert.equal(r.word,good); assert.equal(r.struck,false);
    assert.deepEqual(strikes(r),[bad]); assert.deepEqual(waits(r),[1000,400]);
    assert.deepEqual(events(r).at(-1),['event','final-settle',good,2,false]);
  });
  await test('Explicit false matches default', async()=>{
    assert.deepEqual(await run(candidate,{flag:false}),await run(candidate));
  });
  await test('Explicit true retains legacy terminal strike', async()=>{
    const r=await run(candidate,{flag:true});
    assert.equal(r.word,good); assert.equal(r.struck,true);
    assert.deepEqual(strikes(r),[bad,good]); assert.deepEqual(waits(r),[1000,400,1000]);
    assert.deepEqual(events(r).at(-1),['event','final-strike',good,2,true]);
    if(baseline) assert.deepEqual(semTrace(r),semTrace(await run(baseline,{flag:true})));
  });
  await test('Three alternatives: all rejected phrases, no final strike', async()=>{
    const r=await run(candidate,{arg:'Capitalism|Stealing data|Some models do not disclose their parameters'});
    assert.deepEqual(strikes(r),['Capitalism','Stealing data']);
    assert.equal(r.word,'Some models do not disclose their parameters'); assert.equal(r.struck,false);
    assert.equal(events(r).at(-1)[3],3);
  });
  await test('Single word (false) is accepted immediately', async()=>{
    const r=await run(candidate,{arg:'Correct'});
    assert.deepEqual(strikes(r),[]); assert.deepEqual(waits(r),[]);
    assert.deepEqual(events(r).at(-1),['event','final-settle','Correct',1,false]);
  });
  await test('Single word (true) is struck once', async()=>{
    const r=await run(candidate,{arg:'Reject',flag:true});
    assert.deepEqual(strikes(r),['Reject']); assert.equal(r.struck,true);
  });
  await test('Zero configured holds still never strikes accepted phrase', async()=>{
    const r=await run(candidate,{zeroHold:true});
    assert.deepEqual(strikes(r),[bad]); assert.deepEqual(waits(r),[0,0]); assert.equal(r.struck,false);
  });
  await test('Empty operation is a no-op', async()=>{
    const r=await run(candidate,{empty:true});
    assert.deepEqual(r.trace,[]);
  });
  await test('Abort during rejected-phrase draw cleans line', async()=>{
    const r=await run(candidate,{abortDraw:1});
    assert.equal(r.error,'AbortError'); assert.equal(r.struck,false); assert.equal(events(r).length,0);
  });
  await test('Abort during rejected-phrase hold cleans line', async()=>{
    const r=await run(candidate,{abortAtWait:2});
    assert.equal(r.error,'AbortError'); assert.equal(r.struck,false); assert.equal(events(r).length,0);
  });
  await test('Abort during rejected-phrase deletion cleans line', async()=>{
    const r=await run(candidate,{abortDelete:1});
    assert.equal(r.error,'AbortError'); assert.equal(r.struck,false); assert.equal(events(r).length,0);
  });
  await test('Navigation triggered by final replacement event suppresses stale settle', async()=>{
    const r=await run(candidate,{abortOnCycle:1});
    assert.equal(r.error,'AbortError'); assert.equal(r.struck,false);
    assert(!events(r).some(e=>e[1]==='final-settle'));
  });
  await test('Legacy mode abort during terminal animation cleans line', async()=>{
    const r=await run(candidate,{flag:true,abortDraw:2});
    assert.equal(r.error,'AbortError'); assert.equal(r.struck,false);
    assert(!events(r).some(e=>e[1]==='final-strike'));
  });
  for(const command of ['Slot','Delete']) await test(command+' unaffected',async()=>{
    const r=await run(candidate,{command});
    assert.equal(r.word,good);assert.equal(r.struck,false);assert.equal(strikes(r).length,0);
    if(baseline) assert.deepEqual(semTrace(r),semTrace(await run(baseline,{command})));
  });
  for(const flag of [false,true]) await test('StrikeRotation unchanged with terminalStrike='+flag,async()=>{
    const r=await run(candidate,{command:'StrikeRotation',flag,abortAtWait:5});
    assert(!events(r).some(e=>e[1]==='final-settle'||e[1]==='final-strike'));
    assert.deepEqual(strikes(r),[bad,good]);
    if(baseline) assert.deepEqual(semTrace(r),semTrace(await run(baseline,{command:'StrikeRotation',flag,abortAtWait:5})));
  });
  console.table(results);
  const failed=results.filter(r=>r.result==='FAIL');
  console.log(`${results.length-failed.length}/${results.length} controller tests passed.`);
  if(failed.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
