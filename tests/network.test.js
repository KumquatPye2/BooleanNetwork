import test from 'node:test';
import assert from 'node:assert/strict';
import { generateNetwork, evaluateNode, simulate, findAttractor, validateNetwork, maxFunction, parseFunction, toCSV } from '../public/network.js';

test('seeded generation is reproducible with distinct, valid inputs', () => {
  const config = { n: 64, k: 3, seed: 42 };
  const network = generateNetwork(config);
  assert.deepEqual(network, generateNetwork(config));
  assert.notDeepEqual(network, generateNetwork({ ...config, seed: 43 }));
  for (const node of network.nodes) {
    assert.equal(new Set(node.inputs).size, 3);
    assert.ok(node.inputs.every(id => id >= 0 && id < 64));
    assert.ok(BigInt(node.functionNumber) <= maxFunction(3));
  }
});

test('function numbers match the original NKC.dll convention', () => {
  // Verified against CalculateNextState on the original binary, not inferred.
  const cases = [ [1, [0,0,0,1]], [2, [0,0,1,0]], [4, [0,1,0,0]], [8, [1,0,0,0]], [6, [0,1,1,0]] ];
  for (const [fn, expected] of cases) {
    const node = { inputs: [0, 1], functionNumber: String(fn) };
    const actual = [[0,0], [0,1], [1,0], [1,1]].map(state => evaluateNode(node, state));
    assert.deepEqual(actual, expected);
  }
});

test('updates are synchronous and initial states stay intact', () => {
  const network = { version: 1, seed: 0, nodes: [
    { id: 0, initialState: 1, inputs: [1], functionNumber: '1' },
    { id: 1, initialState: 0, inputs: [0], functionNumber: '1' }
  ] };
  const before = structuredClone(network);
  const history = simulate(network, 3);
  assert.deepEqual(history, [[1,0],[0,1],[1,0],[0,1]]);
  assert.deepEqual(network, before);
  assert.deepEqual(findAttractor(history), { start: 0, period: 2, detectedAt: 2 });
});

test('detects fixed points, transient cycles, and no repeat', () => {
  assert.deepEqual(findAttractor([[0,0],[1,0],[1,0]]), { start: 1, period: 1, detectedAt: 2 });
  assert.deepEqual(findAttractor([[0,0],[1,0],[0,1],[1,0]]), { start: 1, period: 2, detectedAt: 3 });
  assert.equal(findAttractor([[0,0],[1,0],[0,1]]), null);
});

test('zero-input constants and maximum unsigned function work', () => {
  assert.equal(evaluateNode({ inputs: [], functionNumber: '0' }, [1]), 0);
  assert.equal(evaluateNode({ inputs: [], functionNumber: '1' }, [0]), 1);
  const node = { inputs: [0,1,2,3,4], functionNumber: '4294967295' };
  assert.equal(evaluateNode(node, [0,0,0,0,0]), 1);
  assert.equal(evaluateNode(node, [1,1,1,1,1]), 1);
  assert.equal(parseFunction('0006', 2), '6');
});

test('rejects invalid parameters and oversized runs', () => {
  for (const config of [{ n: 0, k: 0, seed: 1 }, { n: 4, k: 5, seed: 1 }, { n: 257, k: 1, seed: 1 }, { n: 4, k: 1, seed: -1 }, { n: ' ', k: 0, seed: 1 }, { n: 1, k: 0, seed: null }, { n: 1, k: false, seed: 1 }]) {
    assert.throws(() => generateNetwork(config));
  }
  assert.throws(() => parseFunction('16', 2));
  assert.throws(() => parseFunction('-1', 2));
  assert.throws(() => parseFunction('1.1', 2));
  assert.throws(() => simulate(generateNetwork({ n: 1, k: 0, seed: 1 }), 2001));
});

test('JSON round trip is lossless; malformed imports are rejected', () => {
  const network = generateNetwork({ n: 12, k: 2, seed: 0 });
  assert.deepEqual(validateNetwork(JSON.parse(JSON.stringify(network))), network);
  for (const mutate of [value => { value.version = 2; }, value => { value.nodes[0].id = 1; }, value => { value.nodes[0].initialState = 2; }, value => { value.nodes[0].inputs = [0,0]; }, value => { value.nodes[0].inputs = [12]; }, value => { value.nodes[0].functionNumber = '9007199254740993'; }]) {
    const bad = structuredClone(network); mutate(bad);
    assert.throws(() => validateNetwork(bad));
  }
});

test('supports the full configured experiment size', () => {
  const network = generateNetwork({ n: 256, k: 5, seed: 4294967295 });
  const history = simulate(network, 2000);
  assert.equal(history.length, 2001);
  assert.equal(history.at(-1).length, 256);
  assert.ok(history.at(-1).every(value => value === 0 || value === 1));
});

test('CSV includes the initial state and every step', () => {
  assert.equal(toCSV([[1,0],[0,1]]), 'step,node_0,node_1\n0,1,0\n1,0,1');
});
