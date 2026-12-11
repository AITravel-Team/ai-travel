import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadComponent, renderComponent } from './renderHost.mjs';
const { BudgetEvidence } = loadComponent('src/components/ui/BudgetEvidence.tsx');
const ledger = {
  currency: 'VND',
  lines: [],
  knownLowVnd: 0,
  knownHighVnd: 0,
  totalLowVnd: null,
  totalHighVnd: null,
  complete: false,
  unknownActivityIds: ['a'],
  coverage: { included: [], excluded: [], unknown: ['transport'] },
};
test('unknown ledger shows a data gap, not a free or within-budget claim', () => {
  const { records } = renderComponent(BudgetEvidence, { ledger, budget: 100000 });
  assert.ok(
    records.some(
      (r) => r.host === 'Text' && r.children === 'Chưa đủ dữ liệu để đối chiếu tổng ngân sách',
    ),
  );
  assert.ok(!records.some((r) => typeof r.children === 'string' && r.children.includes('0 VND')));
});
test('budget range distinguishes risk from wholly over-budget without changing policy', () => {
  for (const [low, high, label] of [
    [50000, 150000, 'Khoảng dự toán có thể vượt ngân sách'],
    [110000, 150000, 'Khoảng dự toán vượt ngân sách'],
  ]) {
    const { records } = renderComponent(BudgetEvidence, {
      ledger: {
        ...ledger,
        complete: true,
        totalLowVnd: low,
        totalHighVnd: high,
        unknownActivityIds: [],
      },
      budget: 100000,
    });
    assert.ok(records.some((r) => r.host === 'Text' && r.children === label));
  }
});
