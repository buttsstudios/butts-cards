// so the date may only be shown from state that is set after mount. Static guard.
// Run: node --test tests/hydration-date.node-test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const src = readFileSync(new URL('../app/page.tsx', import.meta.url), 'utf8');

test('no JSX expression calls the date helper during render', () => {
  const offenders = src.split('\n')
    .map((l, i) => [i + 1, l])
    .filter(([, l]) => /(^|[^$])\{\s*(today|todayKey)\(\)\s*\}/.test(l) && !/^\s*(const|let|\/\/)/.test(l));
  assert.deepEqual(offenders, [], 'date helper called inside JSX: ' + JSON.stringify(offenders));
});

test('the displayed date comes from mount-time state', () => {
  assert.match(src, /const \[day, setDay\] = useState\(''\)/);
  assert.match(src, /setDay\((today|todayKey)\(\)\)/);
});
