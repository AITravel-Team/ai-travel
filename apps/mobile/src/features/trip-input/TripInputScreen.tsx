import { PrototypeLayout } from '../../components/ui/PrototypeLayout';
import { TextField } from '../../components/ui/TextField';
import { ActionButton } from '../../components/ui/ActionButton';
import { useMemo, useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import {
  AccessibilityInfo,
  findNodeHandle,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  Platform,
} from 'react-native';
import type { BudgetBasis, TripInput } from '../../contracts/types';
import { semanticTheme, theme } from '../../theme';
import {
  getGroupTotalVnd,
  prepareTripInputForValidation,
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
const BASIS_OPTIONS: { value: BudgetBasis; label: string }[] = [
  { value: 'group', label: 'Cả nhóm' },
  { value: 'person', label: 'Theo người' },
];

function parseTravelerCount(value: string): number | undefined {
  const normalized = value.trim();
  if (!/^\d+$/.test(normalized)) return undefined;

  const parsed = Number(normalized);
  return Number.isSafeInteger(parsed) && parsed >= 1 && parsed <= 10 ? parsed : undefined;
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
    case 'unsupported-region':
      return 'Prototype chỉ hỗ trợ Đà Nẵng – Hội An.';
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
  const [budgetFocused, setBudgetFocused] = useState(false);
  const daysInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const regionRef = useRef<ComponentRef<typeof Pressable>>(null);
  const startDateInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const travelerCountInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const budgetBasisRefs = useRef<Record<BudgetBasis, ComponentRef<typeof Pressable> | null>>({
    person: null,
    group: null,
  });
  const budgetAmountInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const context = useMemo(() => ({ todayAtDestination }), [todayAtDestination]);
  const validation = useMemo(
    () => validateTripInput(
      prepareTripInputForValidation(values, canonicalGroupTotalVnd),
      context,
    ),
    [values, context, canonicalGroupTotalVnd],
  );

  function getError(field: TripInputField): string | undefined {
    if (validation.ready) return undefined;
    const code = validation.fieldErrors[field];
    return code === undefined ? undefined : issueMessage(code);
  }

  function updateField<K extends keyof TripInputFormValues>(
    field: K,
    value: TripInputFormValues[K],
  ) {
    if (
      field === 'travelerCount' &&
      typeof value === 'string' &&
      canonicalGroupTotalVnd !== undefined &&
      values.budgetBasis === 'person'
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
    const total =
      canonicalGroupTotalVnd ??
      (validation.ready
        ? validation.value.budget.groupTotalVnd
        : values.budgetBasis !== '' && travelerCount !== undefined
          ? getGroupTotalVnd(values.budgetAmount, values.budgetBasis, travelerCount)
          : undefined);

    if (total !== undefined && travelerCount !== undefined) {
      const selection = selectBudgetBasis(
        {
          basis: values.budgetBasis === '' ? basis : values.budgetBasis,
          groupTotalVnd: total,
        },
        basis,
        travelerCount,
      );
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
    if (Platform.OS === 'web') {
      (target as unknown as { focus?: () => void } | null)?.focus?.();
      return;
    }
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
        daysInputRef.current?.focus();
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

    if (values.budgetBasis !== 'person' && values.budgetBasis !== 'group') {
      focusFirstInvalid();
      return;
    }

    const inputValues = prepareTripInputForValidation(values, canonicalGroupTotalVnd);
    const result = validateTripInput(inputValues, context);
    if (!result.ready) {
      focusFirstInvalid(result.fieldErrors, result.contextError);
      return;
    }

    onGenerate({
      ...result.value,
      ...(values.optionalPreferences?.trim() ? { optionalPreferences: values.optionalPreferences.split(',').map(v => v.trim()).filter(Boolean) } : {}),
      ...(values.transport?.trim() ? { transport: values.transport.trim() } : {}),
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
  const dateContextError =
    !validation.ready && validation.contextError === 'destination-date-unavailable';
  const validationErrorCount = validation.ready
    ? 0
    : Object.keys(validation.fieldErrors).length
      + (validation.contextError === undefined ? 0 : 1);

  const total =
    canonicalGroupTotalVnd ??
    (values.budgetBasis !== ''
      ? getGroupTotalVnd(values.budgetAmount, values.budgetBasis, Number(values.travelerCount))
      : undefined);
  const dateDisplay = /^\d{4}-\d{2}-\d{2}$/.test(values.startDate)
    ? values.startDate.split('-').reverse().join('/')
    : values.startDate;
  function changeDate(text: string) {
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text);
    updateField('startDate', match ? `${match[3]}-${match[2]}-${match[1]}` : text);
  }
  const amountDisplay =
    !budgetFocused && /^\d+$/.test(values.budgetAmount)
      ? `${Number(values.budgetAmount).toLocaleString('vi-VN')} VND`
      : values.budgetAmount;
  return (
    <PrototypeLayout
      title={'Lên lịch cho\nchuyến đi của bạn.'}
      subtitle="Bắt đầu với năm thông tin cần thiết. Những lựa chọn khác có thể để trống."
      actions={<ActionButton label="Tạo lịch trình mẫu" busy={isSubmitting} disabled={!validation.ready} onPress={submit} />}
    >
      <View style={{ gap: semanticTheme.spacing.xs }}>
        <Pressable
          ref={regionRef}
          accessibilityRole="button"
          accessibilityLabel={`Khu vực: ${values.region || 'chưa chọn'}`}
          accessibilityState={{ selected: values.region === SUPPORTED_REGION }}
          disabled={isSubmitting}
          onPress={() => updateField('region', SUPPORTED_REGION)}
          style={styles.region}
        >
          <Text style={styles.label}>Điểm đến / khu vực *</Text>
          <Text style={styles.value}>{values.region || 'Chọn Đà Nẵng – Hội An'}</Text>
        </Pressable>
        {regionError && (
          <Text accessibilityLiveRegion="polite" style={styles.error}>
            ! {regionError}
          </Text>
        )}
      </View>
      <TextField
        ref={startDateInputRef}
        label="Ngày đi"
        required
        accessibilityLabel="Ngày khởi hành, bắt buộc"
        value={dateDisplay}
        onChangeText={changeDate}
        placeholder="DD/MM/YYYY"
        autoCorrect={false}
        autoCapitalize="none"
        editable={!isSubmitting}
        errorText={dateError}
        helperText={dateContextError ? 'Chưa thể kiểm tra ngày tại điểm đến.' : undefined}
      />
      <View style={styles.row}>
        <View style={styles.half}>
          <TextField
            ref={daysInputRef}
            label="Số ngày"
            required
            accessibilityLabel="Số ngày, bắt buộc"
            value={values.numberOfDays}
            onChangeText={(v) => updateField('numberOfDays', v)}
            keyboardType="number-pad"
            placeholder="1–3"
            editable={!isSubmitting}
            errorText={daysError}
          />
        </View>
        <View style={styles.half}>
          <TextField
            ref={travelerCountInputRef}
            label="Số người"
            required
            accessibilityLabel="Số người, bắt buộc"
            value={values.travelerCount}
            onChangeText={(v) => updateField('travelerCount', v)}
            keyboardType="number-pad"
            placeholder="1–10"
            editable={!isSubmitting}
            errorText={travelerError}
          />
        </View>
      </View>
      <View style={{ gap: semanticTheme.spacing.xs }}>
        <View
          accessibilityRole="radiogroup"
          accessibilityLabel="Cơ sở ngân sách"
          style={styles.row}
        >
          {BASIS_OPTIONS.map((option) => {
            const selected = values.budgetBasis === option.value;
            return (
              <Pressable
                key={option.value}
                ref={(node) => {
                  budgetBasisRefs.current[option.value] = node;
                }}
                accessibilityRole="radio"
                accessibilityLabel={`Ngân sách ${option.value === 'person' ? 'Mỗi người' : 'Cả nhóm'}`}
                accessibilityState={{ checked: selected, disabled: isSubmitting }}
                aria-checked={selected}
                disabled={isSubmitting}
                onPress={() => changeBudgetBasis(option.value)}
                style={[
                  styles.basis,
                  {
                    backgroundColor: selected
                      ? semanticTheme.color.action.primary
                      : semanticTheme.color.surface.default,
                    borderWidth: selected ? 0 : 1,
                  },
                ]}
              >
                <Text
                  style={[
                    semanticTheme.typography.action,
                    {
                      color: selected
                        ? theme.color.action.onPrimary
                        : semanticTheme.color.action.primary,
                      textAlign: 'center',
                    },
                  ]}
                >
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
        {basisError && (
          <Text accessibilityLiveRegion="polite" style={styles.error}>
            ! {basisError}
          </Text>
        )}
      </View>
      <TextField
        ref={budgetAmountInputRef}
        label={`Ngân sách * · ${values.budgetBasis === 'person' ? 'Theo người' : 'Cả nhóm'}`}
        accessibilityLabel="Số tiền ngân sách bằng VND, bắt buộc"
        value={amountDisplay}
        onFocus={() => setBudgetFocused(true)}
        onBlur={() => setBudgetFocused(false)}
        onChangeText={(v) => updateField('budgetAmount', v)}
        keyboardType="number-pad"
        placeholder="Nhập số VND nguyên"
        editable={!isSubmitting}
        errorText={budgetError}
        onSubmitEditing={submit}
      />
      <Text
        style={{
          ...semanticTheme.typography.bodyStrong,
          color: semanticTheme.color.action.primary,
        }}
      >
        Tổng nhóm: {total === undefined ? 'Chưa xác định' : formatVnd(total)}
      </Text>
      {values.budgetBasis === 'person' && canonicalGroupTotalVnd !== undefined && (
        <Text style={styles.meta}>Giá trị/người là xấp xỉ; tổng nhóm được giữ nguyên.</Text>
      )}
      <Text style={styles.meta}>
        Gồm ăn uống, di chuyển nội vùng, vé tham quan. Không gồm lưu trú, đi/đến khu vực và chi cá
        nhân.
      </Text>
      <Text
        accessibilityRole="header"
        style={{
          ...semanticTheme.typography.section,
          color: semanticTheme.color.text.primary,
        }}
      >
        Thêm lựa chọn của bạn
      </Text>
      <Text style={styles.meta}>Không bắt buộc, không tự gán giá trị.</Text>
      <TextField label="Sở thích · tùy chọn" placeholder="Chưa chọn" value={values.optionalPreferences || ''} onChangeText={(v) => updateField('optionalPreferences', v)} />
      <TextField label="Phương tiện · tùy chọn" placeholder="Chưa chọn" value={values.transport || ''} onChangeText={(v) => updateField('transport', v)} />
      <Text style={styles.meta}>Kết quả ở giai đoạn này là lịch trình mẫu.</Text>
      {!validation.ready && (
        <Text accessibilityLiveRegion="polite" style={styles.error}>
          {validationErrorCount} mục cần hoàn thiện hoặc sửa trước khi tạo lịch trình.
        </Text>
      )}
    </PrototypeLayout>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: semanticTheme.spacing.md },
  half: { flex: 1, minWidth: 0 },
  region: {
    minHeight: semanticTheme.layout.controlMinHeight,
    borderWidth: 1,
    borderColor: semanticTheme.color.border.control,
    borderRadius: semanticTheme.radius.control,
    paddingHorizontal: semanticTheme.spacing.lg,
    paddingVertical: semanticTheme.spacing.sm,
    gap: semanticTheme.spacing.xs,
  },
  label: {
    ...semanticTheme.typography.label,
    color: semanticTheme.color.text.secondary,
  },
  value: {
    ...semanticTheme.typography.bodyStrong,
    color: semanticTheme.color.text.primary,
  },
  basis: {
    flex: 1,
    minHeight: semanticTheme.layout.controlMinHeight,
    padding: semanticTheme.spacing.lg,
    borderColor: semanticTheme.color.border.control,
    borderRadius: semanticTheme.radius.control,
    justifyContent: 'center',
  },
  error: {
    ...semanticTheme.typography.label,
    color: semanticTheme.color.feedback.error.foreground,
  },
  meta: {
    ...semanticTheme.typography.caption,
    color: semanticTheme.color.text.secondary,
  },
});
