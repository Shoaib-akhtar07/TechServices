import assert from 'node:assert/strict';
import { limits, sizeCheck } from '../lib/size-check.mjs';
for (const kb of limits) {
  assert.match(sizeCheck(kb * 1000 - 1, kb), /below/);
  assert.match(sizeCheck(kb * 1000, kb), /exactly/);
  assert.match(sizeCheck(kb * 1000 + 1, kb), /over/);
}
assert.equal(sizeCheck(120, 0), '');
