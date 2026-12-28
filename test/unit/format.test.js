import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatPercent } from '../../src/reporting/format.ts';

test('partial wheelchair information never reads as complete or absent', () => {
  assert.equal(formatPercent(2999 / 3000), '>99.9%');
  assert.equal(formatPercent(1 / 3000), '<0.1%');
  assert.equal(formatPercent(1), '100%');
  assert.equal(formatPercent(0), '0%');
  assert.equal(formatPercent(2 / 3), '66.7%');
  assert.equal(formatPercent(Number.NaN), 'n/a');
});
