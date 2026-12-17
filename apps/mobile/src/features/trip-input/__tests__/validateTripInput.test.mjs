import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  getGroupTotalVnd,
  prepareTripInputForValidation,
  selectBudgetBasis,
  validateTripInput,
} from '../validateTripInput.ts';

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

test('rejects unsupported regions and invalid budget basis values', () => {
  const unsupportedRegion = validateTripInput({
    ...validValues,
    region: 'Hà Nội',
  }, dateContext);
  assert.equal(unsupportedRegion.ready, false);
  if (!unsupportedRegion.ready) {
    assert.equal(unsupportedRegion.fieldErrors.region, 'unsupported-region');
  }

  const invalidBasis = validateTripInput({
    ...validValues,
    budgetBasis: 'invalid',
  }, dateContext);
  assert.equal(invalidBasis.ready, false);
  if (!invalidBasis.ready) {
    assert.equal(invalidBasis.fieldErrors.budgetBasis, 'invalid-basis');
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

test('computes a group total only from validated input values', () => {
  assert.equal(getGroupTotalVnd('333333', 'person', 3), 999999);
  assert.equal(getGroupTotalVnd('1000000', 'group', 3), 1000000);
  assert.equal(getGroupTotalVnd('900719925474100', 'person', 10), undefined);
  assert.equal(getGroupTotalVnd('1', 'person', 0), undefined);
});

test('switches budget basis without recalculating the canonical group total', () => {
  const personBasis = selectBudgetBasis({
    basis: 'group',
    groupTotalVnd: 1_000_000,
  }, 'person', 3);
  assert.deepEqual(personBasis, {
    basis: 'person',
    groupTotalVnd: 1_000_000,
    displayAmount: '333333',
  });

  const groupBasis = selectBudgetBasis(personBasis, 'group', 3);
  assert.deepEqual(groupBasis, {
    basis: 'group',
    groupTotalVnd: 1_000_000,
    displayAmount: '1000000',
  });

  const nearestVnd = selectBudgetBasis({
    basis: 'group',
    groupTotalVnd: 1_001,
  }, 'person', 2);
  assert.equal(nearestVnd.displayAmount, '501');
  assert.equal(nearestVnd.groupTotalVnd, 1_001);

  const minimumPositiveAmount = selectBudgetBasis({
    basis: 'group',
    groupTotalVnd: 1,
  }, 'person', 10);
  assert.equal(minimumPositiveAmount.displayAmount, '1');
  assert.throws(() => selectBudgetBasis({
    basis: 'group',
    groupTotalVnd: 1_000,
  }, 'person', 0), /Traveler count/);
});

test('canonical group total cannot make a missing or invalid budget basis valid', () => {
  const missingBasis = prepareTripInputForValidation({
    ...validValues,
    budgetAmount: '',
    budgetBasis: '',
  }, 1_000_000);
  assert.equal(missingBasis.budgetAmount, '');
  assert.equal(missingBasis.budgetBasis, '');

  const invalidBasis = prepareTripInputForValidation({
    ...validValues,
    budgetAmount: '',
    budgetBasis: 'invalid',
  }, 1_000_000);
  assert.equal(invalidBasis.budgetAmount, '');
  assert.equal(invalidBasis.budgetBasis, 'invalid');
  const invalidResult = validateTripInput(invalidBasis, dateContext);
  assert.equal(invalidResult.ready, false);
  if (!invalidResult.ready) {
    assert.equal(invalidResult.fieldErrors.budgetBasis, 'invalid-basis');
    assert.equal(invalidResult.fieldErrors.budgetAmount, 'required');
  }

  const validBasis = prepareTripInputForValidation({
    ...validValues,
    budgetAmount: '1',
    budgetBasis: 'person',
  }, 1_000_000);
  assert.equal(validBasis.budgetBasis, 'group');
  assert.equal(validBasis.budgetAmount, '1000000');
  const validResult = validateTripInput(validBasis, dateContext);
  assert.equal(validResult.ready, true);
  if (validResult.ready) assert.equal(validResult.value.budget.groupTotalVnd, 1_000_000);
});


test('preserves selected transport and preferences in generated input', () => {
  for (const transport of ['Xe máy', 'Ô tô', 'Đi bộ']) {
    const result = validateTripInput({ ...validValues, transport: ` ${transport} `, optionalPreferences: ' Biển, Văn hóa, ' }, dateContext);
    assert.equal(result.ready, true);
    assert.equal(result.value.transport, transport);
    assert.deepEqual(result.value.optionalPreferences, ['Biển', 'Văn hóa']);
  }
  const blank = validateTripInput({ ...validValues, transport: ' ', optionalPreferences: ' , ' }, dateContext);
  assert.equal(blank.ready, true);
  assert.equal('transport' in blank.value, false);
  assert.equal('optionalPreferences' in blank.value, false);
});


test('AC-018 accepts today/future dates without an arbitrary advance-booking cap and rejects year overflow', () => {
  const today={todayAtDestination:'2026-12-08'};
  for(const startDate of ['2026-12-08','2028-02-29','9999-12-29']) assert.equal(validateTripInput({...validValues,startDate,numberOfDays:'3'},today).ready,true);
  for(const startDate of ['2026-12-07','2027-02-29','0000-01-01','9999-12-31']) assert.equal(validateTripInput({...validValues,startDate,numberOfDays:'3'},today).ready,false);
});

test('AC-022 group total is positive integer VND up to the safe-integer ceiling, independent of people', () => {
  for(const travelerCount of ['1','10']) {
    const result=validateTripInput({...validValues,travelerCount,budgetAmount:'9007199254740991'},dateContext);
    assert.equal(result.ready,true);assert.equal(result.value.budget.groupTotalVnd,Number.MAX_SAFE_INTEGER);
  }
  for(const budgetAmount of ['0','-1','1.5','1e6','9007199254740992']) assert.equal(validateTripInput({...validValues,budgetAmount},dateContext).ready,false);
});

test('accepts each individual destination and the combined region', () => {
  for (const region of ['Đà Nẵng', 'Hội An', 'Đà Nẵng – Hội An']) {
    assert.equal(validateTripInput({ ...validValues, region }, dateContext).ready, true);
  }
});
