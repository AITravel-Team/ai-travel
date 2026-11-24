import { useMemo, useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import {
  AccessibilityInfo,
  ActivityIndicator,
  findNodeHandle,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { BudgetBasis, TripInput } from '../../contracts/types';
import { theme } from '../../theme';
import {
  getGroupTotalVnd,
  selectBudgetBasis,
  validateTripInput,
} from './validateTripInput';
import type {
  BudgetBasisSelection,
  TripInputField,
  TripInputFormValues,
  TripInputIssueCode,
} from './validateTripInput';

const SUPPORTED_REGION = 'Đà Nẵng – Hội An';
const DAY_OPTIONS = [1, 2, 3] as const;
const BASIS_OPTIONS: { value: BudgetBasis; label: string }[] = [
  { value: 'person', label: 'Mỗi người' },
  { value: 'group', label: 'Cả nhóm' },
];

function parseTravelerCount(value: string): number | undefined {
  const normalized = value.trim();
  if (!/^\d+$/.test(normalized)) return undefined;

  const parsed = Number(normalized);
  return Number.isSafeInteger(parsed) && parsed >= 1 && parsed <= 10
    ? parsed
    : undefined;
}

export interface TripInputScreenProps {
  values: TripInputFormValues;
  todayAtDestination?: string;
  canonicalGroupTotalVnd?: number;
  isSubmitting?: boolean;
  onValuesChange: (values: TripInputFormValues) => void;
  onBudgetBasisChange: (selection: BudgetBasisSelection) => void;
  onBudgetAmountEdited: () => void;
  onGenerate: (input: TripInput) => void;
}

function issueMessage(code: TripInputIssueCode): string {
  switch (code) {
    case 'required':
      return 'Vui lòng điền trường bắt buộc này.';
    case 'invalid-date':
      return 'Nhập ngày hợp lệ theo định dạng YYYY-MM-DD.';
    case 'date-in-past':
      return 'Ngày khởi hành không thể trước hôm nay tại điểm đến.';
    case 'invalid-integer':
      return 'Nhập một số nguyên.';
    case 'out-of-range':
      return 'Giá trị nằm ngoài phạm vi cho phép.';
    case 'invalid-basis':
      return 'Chọn cách tính ngân sách.';
    case 'invalid-budget':
      return 'Nhập số VND nguyên lớn hơn 0.';
    case 'group-total-out-of-range':
      return 'Tổng ngân sách vượt giới hạn biểu diễn.';
  }
}

function formatVnd(amount: number): string {
  return `${amount.toLocaleString('vi-VN')} VND`;
}

export function TripInputScreen({
  values,
  todayAtDestination,
  canonicalGroupTotalVnd,
  isSubmitting = false,
  onValuesChange,
  onBudgetBasisChange,
  onBudgetAmountEdited,
  onGenerate,
}: TripInputScreenProps) {
  const [submitted, setSubmitted] = useState(false);
  const regionRef = useRef<ComponentRef<typeof Pressable>>(null);
  const startDateInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const dayOptionRefs = useRef<Record<number, ComponentRef<typeof Pressable> | null>>({});
  const travelerCountInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const budgetBasisRefs = useRef<Record<BudgetBasis, ComponentRef<typeof Pressable> | null>>({
    person: null,
    group: null,
  });
  const budgetAmountInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const context = useMemo(
    () => ({ todayAtDestination }),
    [todayAtDestination],
  );
  const validation = useMemo(
    () => validateTripInput(values, context),
    [values, context],
  );

  function getError(field: TripInputField): string | undefined {
    if (!submitted || validation.ready) return undefined;
    const code = validation.fieldErrors[field];
    return code === undefined ? undefined : issueMessage(code);
  }

  function updateField<K extends keyof TripInputFormValues>(
    field: K,
    value: TripInputFormValues[K],
  ) {
    if (
      field === 'travelerCount'
      && typeof value === 'string'
      && canonicalGroupTotalVnd !== undefined
      && values.budgetBasis === 'person'
    ) {
      const travelerCount = parseTravelerCount(value);
      if (travelerCount !== undefined) {
        const selection = selectBudgetBasis(
          { basis: 'person', groupTotalVnd: canonicalGroupTotalVnd },
          'person',
          travelerCount,
        );
        onValuesChange({
          ...values,
          travelerCount: value,
          budgetAmount: selection.displayAmount,
        });
        return;
      }
    }

    onValuesChange({ ...values, [field]: value });
    if (field === 'budgetAmount') onBudgetAmountEdited();
  }

  function changeBudgetBasis(basis: BudgetBasis) {
    const travelerCount = parseTravelerCount(values.travelerCount);
    const total = canonicalGroupTotalVnd
      ?? (validation.ready
        ? validation.value.budget.groupTotalVnd
        : values.budgetBasis !== '' && travelerCount !== undefined
          ? getGroupTotalVnd(values.budgetAmount, values.budgetBasis, travelerCount)
          : undefined);

    if (total !== undefined && travelerCount !== undefined) {
      const selection = selectBudgetBasis({
        basis: values.budgetBasis === '' ? basis : values.budgetBasis,
        groupTotalVnd: total,
      }, basis, travelerCount);
      onBudgetBasisChange(selection);
      onValuesChange({
        ...values,
        budgetBasis: basis,
        budgetAmount: selection.displayAmount,
      });
      return;
    }

    onValuesChange({ ...values, budgetBasis: basis });
  }

  function focusAccessibilityTarget(target: ComponentRef<typeof Pressable> | null) {
    const nodeHandle = findNodeHandle(target);
    if (typeof nodeHandle === 'number') AccessibilityInfo.setAccessibilityFocus(nodeHandle);
  }

  function focusFirstInvalid(
    fieldErrors: Partial<Record<TripInputField, TripInputIssueCode>> = validation.ready
      ? {}
      : validation.fieldErrors,
    contextError: 'destination-date-unavailable' | undefined = validation.ready
      ? undefined
      : validation.contextError,
  ) {
    if (contextError !== undefined) {
      startDateInputRef.current?.focus();
      return;
    }

    const fieldOrder: TripInputField[] = [
      'region',
      'startDate',
      'numberOfDays',
      'travelerCount',
      'budgetBasis',
      'budgetAmount',
    ];
    const firstInvalidField = fieldOrder.find((field) => fieldErrors[field] !== undefined);

    switch (firstInvalidField) {
      case 'region':
        focusAccessibilityTarget(regionRef.current);
        break;
      case 'startDate':
        startDateInputRef.current?.focus();
        break;
      case 'numberOfDays':
        focusAccessibilityTarget(dayOptionRefs.current[1] ?? null);
        break;
      case 'travelerCount':
        travelerCountInputRef.current?.focus();
        break;
      case 'budgetBasis':
        focusAccessibilityTarget(budgetBasisRefs.current.person);
        break;
      case 'budgetAmount':
        budgetAmountInputRef.current?.focus();
        break;
      default:
        break;
    }
  }

  function submit() {
    if (isSubmitting) return;
    setSubmitted(true);

    if (values.budgetBasis === '') {
      focusFirstInvalid();
      return;
    }

    const inputValues = canonicalGroupTotalVnd === undefined
      ? values
      : {
        ...values,
        budgetAmount: String(canonicalGroupTotalVnd),
        budgetBasis: 'group' as const,
      };
    const result = validateTripInput(inputValues, context);
    if (!result.ready) {
      focusFirstInvalid(result.fieldErrors, result.contextError);
      return;
    }

    onGenerate({
      ...result.value,
      budget: {
        ...result.value.budget,
        rawAmount: values.budgetAmount,
        basis: values.budgetBasis,
        groupTotalVnd: canonicalGroupTotalVnd ?? result.value.budget.groupTotalVnd,
      },
    });
  }

  const regionError = getError('region');
  const dateError = getError('startDate');
  const daysError = getError('numberOfDays');
  const travelerError = getError('travelerCount');
  const budgetError = getError('budgetAmount');
  const basisError = getError('budgetBasis');
  const dateContextError = !validation.ready
    && validation.contextError === 'destination-date-unavailable';

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Text accessibilityRole="header" style={styles.title}>Lên kế hoạch chuyến đi</Text>
            <Text style={styles.intro}>
              Nhập thông tin chuyến đi để tạo lịch trình mẫu.
            </Text>
            <Text style={styles.requiredNote}>Các trường có nhãn “bắt buộc” cần được điền.</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={styles.label}>Điểm đến / khu vực (bắt buộc)</Text>
              <Pressable
                ref={regionRef}
                accessibilityRole="button"
                accessibilityLabel={`Khu vực: ${values.region || 'chưa chọn'}`}
                accessibilityState={{ selected: values.region === SUPPORTED_REGION }}
                disabled={isSubmitting}
                onPress={() => updateField('region', SUPPORTED_REGION)}
                style={styles.control}
              >
                <Text>
                  {values.region || `Chọn ${SUPPORTED_REGION}`}
                  {values.region === SUPPORTED_REGION ? '  ✓' : ''}
                </Text>
              </Pressable>
              {regionError ? (
                <Text accessibilityLiveRegion="polite" style={styles.errorText}>
                  ! {regionError}
                </Text>
              ) : null}
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Ngày khởi hành (bắt buộc)</Text>
              <TextInput
                ref={startDateInputRef}
                accessibilityLabel="Ngày khởi hành, bắt buộc"
                accessibilityHint={dateError}
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isSubmitting}
                onChangeText={(value) => updateField('startDate', value)}
                placeholder="YYYY-MM-DD"
                returnKeyType="next"
                style={[styles.control, dateError ? styles.invalidControl : null]}
                value={values.startDate}
              />
              {dateError ? (
                <Text accessibilityLiveRegion="polite" style={styles.errorText}>
                  ! {dateError}
                </Text>
              ) : null}
              {!dateError && dateContextError && values.startDate.length > 0 ? (
                <Text accessibilityLiveRegion="polite" style={styles.helperText}>
                  Chưa thể kiểm tra ngày tại điểm đến.
                </Text>
              ) : null}
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Số ngày (bắt buộc)</Text>
              <View style={styles.choiceRow}>
                {DAY_OPTIONS.map((days) => {
                  const selected = values.numberOfDays === String(days);
                  return (
                    <Pressable
                      key={days}
                      ref={(node) => {
                        dayOptionRefs.current[days] = node;
                      }}
                      accessibilityRole="radio"
                      accessibilityLabel={`${days} ngày`}
                      accessibilityState={{ selected }}
                      disabled={isSubmitting}
                      onPress={() => updateField('numberOfDays', String(days))}
                      style={[styles.choice, selected ? styles.choiceSelected : null]}
                    >
                      <Text>{selected ? '✓ ' : ''}{days} ngày</Text>
                    </Pressable>
                  );
                })}
              </View>
              {daysError ? (
                <Text accessibilityLiveRegion="polite" style={styles.errorText}>
                  ! {daysError}
                </Text>
              ) : null}
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Số người (bắt buộc)</Text>
              <TextInput
                ref={travelerCountInputRef}
                accessibilityLabel="Số người, bắt buộc"
                accessibilityHint={travelerError ?? 'Nhập số nguyên từ 1 đến 10.'}
                editable={!isSubmitting}
                keyboardType="number-pad"
                onChangeText={(value) => updateField('travelerCount', value)}
                placeholder="1–10"
                returnKeyType="next"
                style={[styles.control, travelerError ? styles.invalidControl : null]}
                value={values.travelerCount}
              />
              {travelerError ? (
                <Text accessibilityLiveRegion="polite" style={styles.errorText}>
                  ! {travelerError}
                </Text>
              ) : null}
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Ngân sách (bắt buộc)</Text>
              <View style={styles.choiceRow}>
                {BASIS_OPTIONS.map((option) => {
                  const selected = values.budgetBasis === option.value;
                  return (
                    <Pressable
                      key={option.value}
                      ref={(node) => {
                        budgetBasisRefs.current[option.value] = node;
                      }}
                      accessibilityRole="radio"
                      accessibilityLabel={`Ngân sách ${option.label}`}
                      accessibilityState={{ selected }}
                      disabled={isSubmitting}
                      onPress={() => changeBudgetBasis(option.value)}
                      style={[styles.choice, selected ? styles.choiceSelected : null]}
                    >
                      <Text>{selected ? '✓ ' : ''}{option.label}</Text>
                    </Pressable>
                  );
                })}
              </View>
              {basisError ? (
                <Text accessibilityLiveRegion="polite" style={styles.errorText}>
                  ! {basisError}
                </Text>
              ) : null}
              <TextInput
                ref={budgetAmountInputRef}
                accessibilityLabel="Số tiền ngân sách bằng VND, bắt buộc"
                accessibilityHint={budgetError ?? 'Nhập số VND nguyên lớn hơn 0.'}
                editable={!isSubmitting}
                keyboardType="number-pad"
                onChangeText={(value) => updateField('budgetAmount', value)}
                placeholder="Nhập số tiền VND"
                returnKeyType="done"
                onSubmitEditing={submit}
                style={[styles.control, budgetError ? styles.invalidControl : null]}
                value={values.budgetAmount}
              />
              {budgetError ? (
                <Text accessibilityLiveRegion="polite" style={styles.errorText}>
                  ! {budgetError}
                </Text>
              ) : null}
              {canonicalGroupTotalVnd !== undefined ? (
                <Text style={styles.helperText}>
                  {values.budgetBasis === 'person'
                    ? 'Số tiền/người là xấp xỉ; '
                    : ''}
                  Tổng nhóm được giữ nguyên: {formatVnd(canonicalGroupTotalVnd)}.
                </Text>
              ) : null}
              <Text style={styles.helperText}>
                Gồm ăn uống, di chuyển nội vùng và vé tham quan. Không gồm lưu trú,
                chi phí đi/đến khu vực hoặc chi cá nhân.
              </Text>
            </View>
          </View>

          {submitted && !validation.ready ? (
            <Text accessibilityLiveRegion="polite" style={styles.errorSummary}>
              Kiểm tra các trường được đánh dấu để tiếp tục.
            </Text>
          ) : null}

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Tạo lịch trình mẫu"
            accessibilityState={{ busy: isSubmitting, disabled: isSubmitting }}
            disabled={isSubmitting}
            onPress={submit}
            style={styles.primaryAction}
          >
            {isSubmitting ? (
              <View style={styles.busyContent}>
                <ActivityIndicator accessibilityLabel="Đang tạo lịch trình mẫu" size="small" />
                <Text style={styles.primaryActionText}>Đang tạo lịch trình…</Text>
              </View>
            ) : (
              <Text style={styles.primaryActionText}>Tạo lịch trình</Text>
            )}
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const controlMinHeight = theme.spacing.xl + theme.spacing.md;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.color.surface.canvas,
  },
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  header: {
    gap: theme.spacing.xs,
  },
  title: {
    fontWeight: '700',
  },
  intro: {
    marginTop: theme.spacing.xs,
  },
  requiredNote: {
    marginTop: theme.spacing.xs,
  },
  form: {
    gap: theme.spacing.md,
  },
  field: {
    gap: theme.spacing.xs,
  },
  label: {
    fontWeight: '700',
  },
  control: {
    minHeight: controlMinHeight,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderWidth: 1,
    borderRadius: theme.radius.control,
    justifyContent: 'center',
  },
  invalidControl: {
    borderWidth: 2,
  },
  choiceRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  choice: {
    minHeight: controlMinHeight,
    flexGrow: 1,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderWidth: 1,
    borderRadius: theme.radius.control,
    justifyContent: 'center',
  },
  choiceSelected: {
    borderWidth: 2,
  },
  helperText: {
    marginTop: theme.spacing.xs,
  },
  errorText: {
    fontWeight: '700',
  },
  errorSummary: {
    fontWeight: '700',
  },
  primaryAction: {
    minHeight: controlMinHeight,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderWidth: 2,
    borderRadius: theme.radius.control,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing.sm,
  },
  primaryActionText: {
    fontWeight: '700',
  },
  busyContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
});
