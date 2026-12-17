import type { BudgetBasis, MoneyInput, TripInput } from '../../contracts/types';

export interface TripInputFormValues {
  region: string;
  startDate: string;
  numberOfDays: string;
  travelerCount: string;
  budgetAmount: string;
  budgetBasis: BudgetBasis | '';
  optionalPreferences?: string;
  transport?: string;
}

export type TripInputField =
  'region' | 'startDate' | 'numberOfDays' | 'travelerCount' | 'budgetAmount' | 'budgetBasis';

export type TripInputIssueCode =
  | 'unsupported-region'
  | 'required'
  | 'invalid-date'
  | 'date-in-past'
  | 'invalid-integer'
  | 'out-of-range'
  | 'invalid-basis'
  | 'invalid-budget'
  | 'group-total-out-of-range';

export interface TripInputValidationContext {
  todayAtDestination?: string;
}

export interface BudgetBasisSelection {
  basis: BudgetBasis;
  groupTotalVnd: number;
  displayAmount: string;
}

export type TripInputValidationResult =
  | {
      ready: true;
      value: TripInput;
      fieldErrors: {};
      contextError?: never;
    }
  | {
      ready: false;
      fieldErrors: Partial<Record<TripInputField, TripInputIssueCode>>;
      contextError?: 'destination-date-unavailable';
    };

export function prepareTripInputForValidation(
  values: TripInputFormValues,
  canonicalGroupTotalVnd?: number,
): TripInputFormValues {
  if (
    canonicalGroupTotalVnd === undefined ||
    (values.budgetBasis !== 'person' && values.budgetBasis !== 'group')
  ) {
    return values;
  }

  return {
    ...values,
    budgetAmount: String(canonicalGroupTotalVnd),
    budgetBasis: 'group',
  };
}

export function selectBudgetBasis(
  budget: Pick<MoneyInput, 'basis' | 'groupTotalVnd'>,
  basis: BudgetBasis,
  travelerCount: number,
): BudgetBasisSelection {
  if (!Number.isSafeInteger(budget.groupTotalVnd) || budget.groupTotalVnd <= 0) {
    throw new Error('Group budget must be a positive safe integer');
  }
  if (!Number.isSafeInteger(travelerCount) || travelerCount < 1 || travelerCount > 10) {
    throw new Error('Traveler count must be an integer from 1 to 10');
  }

  return {
    basis,
    groupTotalVnd: budget.groupTotalVnd,
    displayAmount: String(
      basis === 'group'
        ? budget.groupTotalVnd
        : Math.max(1, Math.round(budget.groupTotalVnd / travelerCount)),
    ),
  };
}

function isCalendarDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1) return false;

  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  );
}

function parsePositiveInteger(value: string): number | undefined {
  const normalized = value.trim();
  if (!/^\d+$/.test(normalized)) return undefined;

  const parsed = Number(normalized);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : undefined;
}

export function getGroupTotalVnd(
  amount: string,
  basis: BudgetBasis,
  travelerCount: number,
): number | undefined {
  const parsedAmount = parsePositiveInteger(amount);
  if (parsedAmount === undefined) return undefined;
  if (basis === 'group') return parsedAmount;
  if (!Number.isSafeInteger(travelerCount) || travelerCount < 1 || travelerCount > 10) {
    return undefined;
  }

  const total = parsedAmount * travelerCount;
  return Number.isSafeInteger(total) ? total : undefined;
}

export function validateTripInput(
  values: TripInputFormValues,
  context: TripInputValidationContext = {},
): TripInputValidationResult {
  const fieldErrors: Partial<Record<TripInputField, TripInputIssueCode>> = {};
  const region = values.region.trim();
  const startDate = values.startDate.trim();
  const daysText = values.numberOfDays.trim();
  const travelersText = values.travelerCount.trim();
  const budgetAmount = values.budgetAmount.trim();

  if (region.length === 0) fieldErrors.region = 'required';
  else if (!['Đà Nẵng', 'Hội An', 'Đà Nẵng - Hội An'].includes(region.replace(/[–—]/g, '-').replace(/\s+/g, ' ')))
    fieldErrors.region = 'unsupported-region';

  let contextError: 'destination-date-unavailable' | undefined;
  if (startDate.length === 0) {
    fieldErrors.startDate = 'required';
  } else if (!isCalendarDate(startDate)) {
    fieldErrors.startDate = 'invalid-date';
  } else if (
    context.todayAtDestination === undefined ||
    !isCalendarDate(context.todayAtDestination)
  ) {
    contextError = 'destination-date-unavailable';
  } else if (startDate < context.todayAtDestination) {
    fieldErrors.startDate = 'date-in-past';
  }

  let numberOfDays: 1 | 2 | 3 | undefined;
  if (daysText.length === 0) {
    fieldErrors.numberOfDays = 'required';
  } else if (!/^\d+$/.test(daysText)) {
    fieldErrors.numberOfDays = 'invalid-integer';
  } else {
    const parsedDays = Number(daysText);
    if (parsedDays === 1 || parsedDays === 2 || parsedDays === 3) {
      numberOfDays = parsedDays;
    } else {
      fieldErrors.numberOfDays = 'out-of-range';
    }
  }

  if (numberOfDays !== undefined && isCalendarDate(startDate)) {
    const last = new Date(startDate + 'T00:00:00Z');
    last.setUTCDate(last.getUTCDate() + numberOfDays - 1);
    if (last.getUTCFullYear() > 9999) fieldErrors.startDate = 'out-of-range';
  }

  let travelerCount: number | undefined;
  if (travelersText.length === 0) {
    fieldErrors.travelerCount = 'required';
  } else if (!/^\d+$/.test(travelersText)) {
    fieldErrors.travelerCount = 'invalid-integer';
  } else {
    const parsedTravelers = Number(travelersText);
    if (Number.isSafeInteger(parsedTravelers) && parsedTravelers >= 1 && parsedTravelers <= 10) {
      travelerCount = parsedTravelers;
    } else {
      fieldErrors.travelerCount = 'out-of-range';
    }
  }

  const budgetBasis = values.budgetBasis;
  if (budgetBasis === '') {
    fieldErrors.budgetBasis = 'required';
  } else if (budgetBasis !== 'person' && budgetBasis !== 'group') {
    fieldErrors.budgetBasis = 'invalid-basis';
  }

  let parsedBudget: number | undefined;
  if (budgetAmount.length === 0) {
    fieldErrors.budgetAmount = 'required';
  } else {
    parsedBudget = parsePositiveInteger(budgetAmount);
    if (parsedBudget === undefined) fieldErrors.budgetAmount = 'invalid-budget';
  }

  let groupTotalVnd: number | undefined;
  if (parsedBudget !== undefined && budgetBasis === 'group') {
    groupTotalVnd = parsedBudget;
  } else if (
    parsedBudget !== undefined &&
    budgetBasis === 'person' &&
    travelerCount !== undefined
  ) {
    groupTotalVnd = getGroupTotalVnd(budgetAmount, budgetBasis, travelerCount);
    if (groupTotalVnd === undefined) fieldErrors.budgetAmount = 'group-total-out-of-range';
  }

  if (
    Object.keys(fieldErrors).length > 0 ||
    contextError !== undefined ||
    numberOfDays === undefined ||
    travelerCount === undefined ||
    budgetBasis === '' ||
    groupTotalVnd === undefined
  ) {
    return {
      ready: false,
      fieldErrors,
      ...(contextError === undefined ? {} : { contextError }),
    };
  }

  return {
    ready: true,
    fieldErrors: {},
    value: {
      region,
      startDate,
      numberOfDays,
      travelerCount,
      ...(values.transport?.trim() ? { transport: values.transport.trim() } : {}),
      ...(values.optionalPreferences?.split(',').some(value => value.trim())
        ? { optionalPreferences: values.optionalPreferences.split(',').map(value => value.trim()).filter(Boolean) }
        : {}),
      budget: {
        rawAmount: budgetAmount,
        basis: budgetBasis,
        currency: 'VND',
        groupTotalVnd,
      },
    },
  };
}
