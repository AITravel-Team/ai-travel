import assert from 'node:assert/strict';
import { test } from 'node:test';
import { selectBudgetBasis, validateTripInput } from '../validateTripInput.ts';

const validValues = {
  region: 'Đà Nẵng – Hội An',
  startDate: '2026-12-01',
  numberOfDays: '2',
  travelerCount: '3',
  budgetAmount: '1',
  budgetBasis: 'group',
};

const dateContext = { todayAtDestination: '2026-11-24' };

test('requires all five fields and does not synthesize optional fields', () => {
  const result = validateTripInput({
    region: '',
    startDate: '',
    numberOfDays: '',
    travelerCount: '',
    budgetAmount: '',
    budgetBasis: '',
  }, dateContext);

  assert.equal(result.ready, false);
  assert.deepEqual(result.fieldErrors, {
    region: 'required',
    startDate: 'required',
    numberOfDays: 'required',
    travelerCount: 'required',
    budgetAmount: 'required',
    budgetBasis: 'required',
  });

  const valid = validateTripInput(validValues, dateContext);
  assert.equal(valid.ready, true);
  if (valid.ready) {
    assert.deepEqual(Object.keys(valid.value), [
      'region',
      'startDate',
      'numberOfDays',
      'travelerCount',
      'budget',
    ]);
    assert.equal(valid.value.budget.groupTotalVnd, 1);
    assert.equal('optionalPreferences' in valid.value, false);
    assert.equal('transport' in valid.value, false);
    assert.equal('startAnchor' in valid.value, false);
  }
});

test('accepts only valid calendar dates not earlier than the destination date', () => {
  assert.equal(validateTripInput(validValues, dateContext).ready, true);

  const invalidDate = validateTripInput({
    ...validValues,
    startDate: '2026-02-30',
  }, dateContext);
  assert.equal(invalidDate.ready, false);
  if (!invalidDate.ready) assert.equal(invalidDate.fieldErrors.startDate, 'invalid-date');

  const pastDate = validateTripInput({
    ...validValues,
    startDate: '2026-11-23',
  }, dateContext);
  assert.equal(pastDate.ready, false);
  if (!pastDate.ready) assert.equal(pastDate.fieldErrors.startDate, 'date-in-past');

  const missingContext = validateTripInput(validValues);
  assert.equal(missingContext.ready, false);
  if (!missingContext.ready) assert.equal(missingContext.contextError, 'destination-date-unavailable');
});

test('enforces days, traveler, and positive whole-VND bounds without a policy minimum', () => {
  for (const days of ['0', '4', '1.5', '-1']) {
    assert.equal(validateTripInput({ ...validValues, numberOfDays: days }, dateContext).ready, false);
  }
  for (const travelers of ['0', '11', '2.5', '-1']) {
    assert.equal(validateTripInput({ ...validValues, travelerCount: travelers }, dateContext).ready, false);
  }
  for (const amount of ['0', '-1', '1.5', '9007199254740992']) {
    assert.equal(validateTripInput({ ...validValues, budgetAmount: amount }, dateContext).ready, false);
  }

  const oneVnd = validateTripInput(validValues, dateContext);
  assert.equal(oneVnd.ready, true);
});

test('converts per-person input to the canonical group total and rejects unsafe totals', () => {
  const perPerson = validateTripInput({
    ...validValues,
    travelerCount: '3',
    budgetAmount: '333333',
    budgetBasis: 'person',
  }, dateContext);
  assert.equal(perPerson.ready, true);
  if (perPerson.ready) assert.equal(perPerson.value.budget.groupTotalVnd, 999999);

  const unsafeTotal = validateTripInput({
    ...validValues,
    travelerCount: '10',
    budgetAmount: '900719925474100',
    budgetBasis: 'person',
  }, dateContext);
  assert.equal(unsafeTotal.ready, false);
  if (!unsafeTotal.ready) assert.equal(unsafeTotal.fieldErrors.budgetAmount, 'group-total-out-of-range');
});

test('switches budget basis without recalculating the canonical group total', () => {
  const personBasis = selectBudgetBasis({
    basis: 'group',
    groupTotalVnd: 1_000_000,
  }, 'person');
  assert.deepEqual(personBasis, {
    basis: 'person',
    groupTotalVnd: 1_000_000,
  });

  const groupBasis = selectBudgetBasis(personBasis, 'group');
  assert.deepEqual(groupBasis, {
    basis: 'group',
    groupTotalVnd: 1_000_000,
  });
});
