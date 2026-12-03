import assert from 'node:assert/strict';
import { test } from 'node:test';
import { validateTripInput } from '../../src/features/trip-input/validateTripInput.ts';

// W4-10/#44, FR-005 / US-005 / AC-014.
// Independent missing-field cases complement the existing all-fields-empty test.
// These are Node validation subsets, not UI/request-count or full AC acceptance.
const form = {
  region: 'Đà Nẵng – Hội An', startDate: '2026-12-03',
  numberOfDays: '2', travelerCount: '3',
  budgetAmount: '1000000', budgetBasis: 'group',
};
const context = { todayAtDestination: '2026-12-03' };
const fields = ['region', 'startDate', 'numberOfDays', 'travelerCount', 'budgetAmount', 'budgetBasis'];

for (const [index, field] of fields.entries()) {
  const caseId = `TC-W4-014-L${String(index + 1).padStart(2, '0')}`;
  test(`${caseId}: isolates invalid required ${field} while all other fields remain valid`, (t) => {
    // A valid control distinguishes field-specific rejection from an invalid fixture.
    assert.equal(validateTripInput(form, context).ready, true);
    for (const [variant, value] of [['empty', ''], ['blank', '   ']]) {
      const input = { ...form, [field]: value };
      const before = structuredClone(input);
      const actual = validateTripInput(input, context);
      const evidence = {
        caseId, variantId: `${caseId}-${variant}`, ac: 'AC-014', fr: 'FR-005', us: 'US-005',
        layer: 'Node input validation only', field, input, context,
        expected: { ready: false, invalidFields: [field], fieldErrorPresent: true, inputObjectUnchanged: true },
        actual: {
          ready: actual.ready,
          invalidFields: actual.ready ? [] : Object.keys(actual.fieldErrors),
          fieldErrorPresent: !actual.ready && Object.hasOwn(actual.fieldErrors, field),
          errorCode: actual.ready ? null : actual.fieldErrors[field],
          inputObjectUnchanged: JSON.stringify(input) === JSON.stringify(before),
        },
      };
      t.diagnostic(`QA_CASE ${JSON.stringify(evidence)}`);
      assert.equal(actual.ready, false, `${field}/${variant} must not validate as ready`);
      assert.equal(evidence.actual.fieldErrorPresent, true, `${field}/${variant} must identify the invalid field`);
      assert.deepEqual(evidence.actual.invalidFields, [field], 'Valid sibling fields must not receive fabricated errors');
      assert.deepEqual(input, before, 'Validation must not mutate the supplied input object');
    }
  });
}
