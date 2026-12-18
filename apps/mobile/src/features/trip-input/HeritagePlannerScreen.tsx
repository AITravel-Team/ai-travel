import { v5 } from '../../theme';
import { Card, Badge } from '../../components/ui/V5Primitives';
import { useEffect, useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import {
  AccessibilityInfo,
  findNodeHandle,
  Image,
  Keyboard,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import type { TripInputScreenProps } from './TripInputScreen';
import type { TripInputFormValues } from './validateTripInput';
import {
  getGroupTotalVnd,
  prepareTripInputForValidation,
  validateTripInput,
} from './validateTripInput';
import { HeritagePage } from '../../components/ui/HeritagePage';
import { heritagePhotos } from '../../components/ui/HeritageMedia';
import { TripDatePicker } from '../../components/ui/TripDatePicker';
import { ActionButton } from '../../components/ui/ActionButton';
import { TextAction } from '../../components/ui/TextAction';
import { TextField } from '../../components/ui/TextField';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { semanticTheme as t } from '../../theme';
import { heritage as h } from '../../theme/heritage';

const COMBINED_REGION = 'Đà Nẵng – Hội An';
const REGION_PHOTO_HEIGHT = 120;

function Stepper({
  label,
  quickValues,
  value,
  onChange,
  max,
  errorText,
}: {
  label: string;
  quickValues: readonly number[];
  value: string;
  onChange: (v: string) => void;
  max: number;
  errorText?: string;
}) {
  const type = useComponentTypography();
  const { fontScale } = useWindowDimensions();
  const n = Number(value);

  return (
    <View style={{ gap: t.spacing.sm }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', minHeight: 48, gap: t.spacing.sm }}>
        <Text style={{ ...type.bodyStrong, flex: 1, color: t.color.text.primary }}>{label}</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={'Giảm ' + label.toLowerCase()}
          accessibilityState={{ disabled: !value || n <= 1 }}
          disabled={!value || n <= 1}
          onPress={() => onChange(String(n - 1))}
          style={{
            minWidth: 48,
            minHeight: 48,
            borderRadius: t.radius.control,
            backgroundColor: t.color.surface.canvas,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              ...type.bodyStrong,
              color: !value || n <= 1 ? t.color.text.disabled : t.color.action.primary,
            }}
          >
            −
          </Text>
        </Pressable>
        <TextInput
          accessibilityLabel={label + ', bắt buộc' + (errorText ? '. Lỗi: ' + errorText : '')}
          aria-required
          aria-invalid={!!errorText}
          value={value}
          onChangeText={onChange}
          keyboardType="number-pad"
          placeholder={label === 'Số ngày' ? '1–3' : '1–10'}
          placeholderTextColor={t.color.text.secondary}
          style={{
            ...type.bodyStrong,
            width: t.layout.controlMinHeight * Math.max(1, fontScale),
            textAlign: 'center',
            minHeight: 48,
            borderRadius: t.radius.control,
            borderWidth: 1,
            borderColor: errorText ? t.color.feedback.error.foreground : t.color.border.subtle,
            color: t.color.text.primary,
          }}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={'Tăng ' + label.toLowerCase()}
          accessibilityState={{ disabled: n >= max }}
          disabled={n >= max}
          onPress={() => onChange(String(value ? Math.min(n + 1, max) : 1))}
          style={{
            minWidth: 48,
            minHeight: 48,
            borderRadius: t.radius.control,
            backgroundColor: t.color.surface.canvas,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              ...type.bodyStrong,
              color: n >= max ? t.color.text.disabled : t.color.action.primary,
            }}
          >
            +
          </Text>
        </Pressable>
      </View>

      {/* Quick number chips */}
      <View style={{ flexDirection: 'row', gap: t.spacing.xs, flexWrap: 'wrap' }}>
        {quickValues.map((q) => {
          const active = value === String(q);
          return (
            <Pressable
              key={q}
              accessibilityRole="button"
              accessibilityLabel={`Chọn ${q} ${label === 'Số ngày' ? 'ngày' : 'người'}`}
              onPress={() => onChange(String(q))}
              style={{
                minWidth: 48,
                minHeight: t.layout.controlMinHeight,
                paddingHorizontal: t.spacing.md,
                borderRadius: t.radius.control,
                borderWidth: 1,
                borderColor: active ? t.color.action.primary : t.color.border.subtle,
                backgroundColor: active ? t.color.surface.selected : t.color.surface.canvas,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text
                style={{
                  ...type.label,
                  color: active ? t.color.action.primary : t.color.text.primary,
                }}
              >
                {q} {label === 'Số ngày' ? 'ngày' : 'người'}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export function HeritagePlannerScreen({
  values: storedValues,
  onValuesChange,
  onBudgetAmountEdited,
  onGenerate,
  todayAtDestination,
  canonicalGroupTotalVnd,
  isSubmitting = false,
}: TripInputScreenProps) {
  const type = useComponentTypography();
  const [step, setStep] = useState(1);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const titleRef = useRef<ComponentRef<typeof Text>>(null);
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  useEffect(() => {
    let active = true;
    Keyboard.dismiss();
    scrollRef.current?.scrollTo({ y: 0, animated: false });
    const timer = setTimeout(() => {
      if (Platform.OS === 'web') (titleRef.current as unknown as { focus?: () => void })?.focus?.();
      else
        void AccessibilityInfo.isScreenReaderEnabled().then((enabled) => {
          if (!active || !enabled || !titleRef.current) return;
          const tag = findNodeHandle(titleRef.current);
          if (tag) AccessibilityInfo.setAccessibilityFocus(tag);
        });
    }, 150);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [step]);

  // Existing per-person drafts are presented as their equivalent group total.
  // Never reinterpret a stored per-person amount as a group amount.
  const priorTotal =
    canonicalGroupTotalVnd ??
    (storedValues.budgetBasis === 'person'
      ? getGroupTotalVnd(storedValues.budgetAmount, 'person', Number(storedValues.travelerCount))
      : undefined);

  const values: TripInputFormValues = {
    ...storedValues,
    budgetBasis: 'group',
    budgetAmount: priorTotal !== undefined ? String(priorTotal) : storedValues.budgetAmount,
  };

  const update = (field: keyof TripInputFormValues, value: string) => {
    if (field === 'budgetAmount') onBudgetAmountEdited();
    onValuesChange({ ...values, [field]: value, budgetBasis: 'group' });
  };

  const total = getGroupTotalVnd(values.budgetAmount, 'group', Number(values.travelerCount));
  const validation = validateTripInput(prepareTripInputForValidation(values), {
    todayAtDestination,
  });
  const errors = validation.ready ? {} : validation.fieldErrors;
  const transportReady = values.transport === 'Xe máy' || values.transport === 'Ô tô';
  const stepReady =
    step === 1
      ? !validation.contextError &&
        !['region', 'startDate', 'numberOfDays', 'travelerCount'].some((k) =>
          Object.hasOwn(errors, k),
        )
      : validation.ready && (step !== 3 || transportReady);

  const selected = (values.optionalPreferences ?? '')
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean);

  const togglePreference = (label: string) =>
    update(
      'optionalPreferences',
      (selected.includes(label) ? selected.filter((x) => x !== label) : [...selected, label]).join(
        ', ',
      ),
    );

  const stepMeta =
    step === 1
      ? {
          badge: 'Bước 1/3 · Điểm đến & Thời gian',
          title: 'Lên kế hoạch chuyến đi',
          subtitle: 'Chọn khu vực, ngày khởi hành và thông tin nhóm của bạn.',
          hero: require('../../assets/figma/destination-hero.png'),
        }
      : step === 2
        ? {
            badge: 'Bước 2/3 · Ngân sách',
            title: 'Ngân sách dự kiến',
            subtitle: 'Nhập tổng ngân sách cả nhóm để AI cân đối điểm tham quan phù hợp.',
            hero: require('../../assets/figma/my-khe.png'),
          }
        : {
            badge: 'Bước 3/3 · Hoàn tất',
            title: 'Phong cách & Di chuyển',
            subtitle: 'Chọn phương tiện di chuyển và sở thích để AI tối ưu lịch trình.',
            hero: require('../../assets/r2/chua-cau.png'),
          };

  const fieldNames: Record<string, string> = {
    region: 'chọn khu vực chuyến đi',
    startDate: 'chọn ngày khởi hành hợp lệ',
    numberOfDays: 'nhập số ngày từ 1 đến 3',
    travelerCount: 'nhập số người từ 1 đến 10',
    budgetAmount: 'nhập tổng ngân sách hợp lệ',
  };

  const relevant =
    step === 1 ? ['region', 'startDate', 'numberOfDays', 'travelerCount'] : ['budgetAmount'];
  const incomplete = relevant.filter((k) => Object.hasOwn(errors, k)).map((k) => fieldNames[k]);
  const blockedReason = validation.contextError
    ? 'Chưa xác định được ngày hiện tại tại điểm đến.'
    : incomplete.length
      ? 'Cần hoàn thành: ' + incomplete.join('; ') + '.'
      : undefined;

  return (
    <HeritagePage scrollRef={scrollRef}>
      {/* Visual Hero Header */}
      <View
        style={{
          borderRadius: t.radius.readingSurface,
          overflow: 'hidden',
          backgroundColor: t.color.text.primary,
        }}
      >
        <Image
          accessible={false}
          source={stepMeta.hero}
          resizeMode="cover"
          style={StyleSheet.absoluteFill}
        />
        <View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: t.color.text.primary, opacity: 0.62 },
          ]}
        />
        <View style={{ padding: t.spacing.lg, gap: t.spacing.sm }}>
          <View
            style={{
              alignSelf: 'flex-start',
              paddingHorizontal: t.spacing.sm,
              paddingVertical: t.spacing.xs,
              borderRadius: t.radius.readingSurface,
              backgroundColor: t.color.action.accent,
            }}
          >
            <Text style={{ ...type.caption, color: t.color.action.onAccent }}>
              ✦ AI TRAVEL · {stepMeta.badge}
            </Text>
          </View>

          <View accessible={false} style={{ flexDirection: 'row', gap: v5.space.xs }}>
            {[1, 2, 3].map((index) => (
              <View
                key={index}
                style={{
                  height: 4,
                  flex: 1,
                  borderRadius: v5.radius.full,
                  backgroundColor: index <= step ? t.color.action.accent : t.color.surface.default,
                  opacity: index <= step ? 1 : 0.35,
                }}
              />
            ))}
          </View>

          <Text
            ref={titleRef}
            accessible
            accessibilityRole="header"
            tabIndex={-1}
            style={{ ...type.title, color: t.color.surface.default }}
          >
            {stepMeta.title}
          </Text>
          <Text style={{ ...type.label, color: t.color.border.subtle }}>{stepMeta.subtitle}</Text>
        </View>
      </View>

      {step === 1 ? (
        <>
          {/* 1. Region */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: t.spacing.sm,
            }}
          >
            <Text accessibilityRole="header" style={{ ...type.bodyStrong, color: t.color.text.primary }}>
              1. Chọn điểm đến
            </Text>
            <Text style={{ ...type.caption, color: t.color.feedback.error.foreground }}>Bắt buộc</Text>
          </View>

          <View
            accessibilityRole="radiogroup"
            accessibilityLabel="Khu vực chuyến đi"
            style={{ gap: t.spacing.sm }}
          >
            <View style={{ flexDirection: 'row', gap: h.layout.gap }}>
              {(
                [
                  { photo: 'bridge', destination: 'Đà Nẵng', sub: 'Biển & Cầu Rồng' },
                  { photo: 'oldTown', destination: 'Hội An', sub: 'Phố cổ & Di sản' },
                ] as const
              ).map(({ photo, destination, sub }) => {
                const checked = values.region === destination;
                return (
                  <Pressable
                    key={photo}
                    accessibilityRole="radio"
                    accessibilityLabel={'Chọn ' + destination}
                    accessibilityState={{ checked }}
                    onPress={() => update('region', destination)}
                    style={{
                      flex: 1,
                      minWidth: 48,
                      overflow: 'hidden',
                      borderRadius: v5.radius.card,
                      borderWidth: checked ? 2 : 1,
                      borderColor: checked ? v5.colors.primary : v5.colors.divider,
                      backgroundColor: checked ? v5.colors.successSurface : v5.colors.surface,
                    }}
                  >
                    <View style={{ width: '100%', height: REGION_PHOTO_HEIGHT, overflow: 'hidden' }}>
                      <Image
                        accessible={false}
                        source={heritagePhotos[photo]}
                        resizeMode="cover"
                        style={[StyleSheet.absoluteFill, { width: '100%', height: REGION_PHOTO_HEIGHT }]}
                      />
                    </View>
                    <View
                      style={{
                        minHeight: 56,
                        paddingHorizontal: v5.space.md,
                        paddingVertical: t.spacing.xs,
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: t.spacing.xs,
                      }}
                    >
                      <View style={{ flex: 1 }}>
                        <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>
                          {destination}
                        </Text>
                        <Text style={{ ...type.caption, color: t.color.text.secondary }}>{sub}</Text>
                      </View>
                      <RegionRadio checked={checked} />
                    </View>
                  </Pressable>
                );
              })}
            </View>

            <Pressable
              accessibilityRole="radio"
              accessibilityLabel="Chọn Đà Nẵng và Hội An"
              accessibilityState={{ checked: values.region === COMBINED_REGION }}
              onPress={() => update('region', COMBINED_REGION)}
              style={{
                minHeight: 72,
                padding: t.spacing.sm,
                borderWidth: values.region === COMBINED_REGION ? 2 : 1,
                backgroundColor:
                  values.region === COMBINED_REGION ? v5.colors.successSurface : v5.colors.surface,
                borderColor:
                  values.region === COMBINED_REGION ? v5.colors.primary : v5.colors.divider,
                borderRadius: v5.radius.card,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: t.spacing.md,
              }}
            >
              <Image
                accessible={false}
                source={require('../../assets/figma/destination-hero.png')}
                resizeMode="cover"
                style={{ width: 64, height: 56, borderRadius: t.radius.control }}
              />
              <View style={{ flex: 1, gap: t.spacing.xs }}>
                <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>
                  Kết hợp cả Đà Nẵng &amp; Hội An
                </Text>
                <Text style={{ ...type.caption, color: t.color.text.secondary }}>
                  Trải nghiệm trọn vẹn biển xanh &amp; phố cổ
                </Text>
              </View>
              <RegionRadio checked={values.region === COMBINED_REGION} />
            </Pressable>
          </View>

          {/* 2. Start Date */}
          <TripDatePicker
            value={values.startDate}
            onChange={(v) => update('startDate', v)}
            minimum={todayAtDestination}
            errorText={
              values.startDate && errors.startDate
                ? 'Chọn ngày hợp lệ, không trước hôm nay.'
                : undefined
            }
          />

          {/* 3. Days & Travelers */}
          <Card>
            <View style={{ gap: t.spacing.md }}>
              <Stepper
                label="Số ngày"
                quickValues={[1, 2, 3]}
                value={values.numberOfDays}
                onChange={(v) => update('numberOfDays', v)}
                max={3}
                errorText={
                  values.numberOfDays && errors.numberOfDays
                    ? 'Số ngày phải là số nguyên từ 1 đến 3.'
                    : undefined
                }
              />
              <View style={{ height: 1, backgroundColor: t.color.border.subtle }} />
              <Stepper
                label="Số người"
                quickValues={[1, 2, 4, 6, 10]}
                value={values.travelerCount}
                onChange={(v) => update('travelerCount', v)}
                max={10}
                errorText={
                  values.travelerCount && errors.travelerCount
                    ? 'Số người phải là số nguyên từ 1 đến 10.'
                    : undefined
                }
              />
            </View>
          </Card>

          {(['numberOfDays', 'travelerCount'] as const).map((field) =>
            values[field] && errors[field] ? (
              <Text
                key={field}
                accessibilityLiveRegion="polite"
                style={{ ...type.caption, color: t.color.feedback.error.foreground }}
              >
                {field === 'numberOfDays'
                  ? 'Số ngày phải là số nguyên từ 1 đến 3.'
                  : 'Số người phải là số nguyên từ 1 đến 10.'}
              </Text>
            ) : null,
          )}
          {validation.contextError && (
            <Text style={{ ...type.caption, color: t.color.text.secondary }}>
              Chưa xác định được ngày hiện tại tại điểm đến. Vui lòng thử lại.
            </Text>
          )}
        </>
      ) : step === 2 ? (
        <>
          <Badge label={`${values.region} · ${values.numberOfDays} ngày · ${values.travelerCount} người`} />

          <Card>
            <View style={{ gap: t.spacing.md }}>
              <TextField
                label="Tổng ngân sách cả nhóm (VND)"
                accessibilityLabel="Tổng ngân sách chuyến đi bằng VND, bắt buộc"
                placeholder="Ví dụ: 3000000"
                keyboardType="number-pad"
                errorText={
                  values.budgetAmount && errors.budgetAmount
                    ? 'Ngân sách phải là số nguyên dương trong giới hạn số tiền hợp lệ.'
                    : undefined
                }
                required
                value={values.budgetAmount}
                onChangeText={(v) => update('budgetAmount', v)}
              />

              <View
                style={{
                  padding: t.spacing.md,
                  borderRadius: t.radius.control,
                  backgroundColor: t.color.surface.canvas,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Text style={{ ...type.label, color: t.color.text.secondary }}>
                  Dự kiến mỗi người
                </Text>
                <Text style={{ ...type.section, color: v5.colors.primary }}>
                  {total !== undefined
                    ? `${total % Number(values.travelerCount) ? '≈ ' : ''}${Math.round(total / Number(values.travelerCount)).toLocaleString('vi-VN')} đ`
                    : 'Chưa nhập'}
                </Text>
              </View>
            </View>
          </Card>

          <View style={{ gap: t.spacing.sm }}>
            <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>
              Chọn nhanh mức ngân sách
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: t.spacing.sm }}>
              {[1000000, 2000000, 3000000, 5000000].map((amount) => {
                const active = values.budgetAmount === String(amount);
                return (
                  <Pressable
                    key={amount}
                    accessibilityRole="button"
                    accessibilityLabel={`Chọn ngân sách ${amount.toLocaleString('vi-VN')} đồng`}
                    onPress={() => update('budgetAmount', String(amount))}
                    style={{
                      flexBasis: '48%',
                      flexGrow: 1,
                      minHeight: t.layout.controlMinHeight,
                      borderRadius: t.radius.control,
                      borderWidth: 1,
                      borderColor: active ? v5.colors.primary : t.color.border.subtle,
                      backgroundColor: active ? v5.colors.successSurface : t.color.surface.default,
                      alignItems: 'center',
                      justifyContent: 'center',
                      paddingHorizontal: t.spacing.sm,
                    }}
                  >
                    <Text
                      style={{
                        ...type.bodyStrong,
                        color: active ? v5.colors.primary : t.color.text.primary,
                      }}
                    >
                      {amount.toLocaleString('vi-VN')} đ
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <Text style={{ ...type.caption, color: t.color.text.secondary }}>
            Gồm ăn uống, vé tham quan và di chuyển nội vùng. Không gồm lưu trú, đi/đến vùng và chi
            cá nhân. Dự toán có thể chưa đủ các khoản này nếu nguồn dữ liệu còn thiếu.
          </Text>
        </>
      ) : (
        <>
          {/* Transport Selection - Side-by-side cards */}
          <View style={{ gap: t.spacing.sm }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>
                1. Phương tiện di chuyển
              </Text>
              <Text style={{ ...type.caption, color: t.color.feedback.error.foreground }}>
                Bắt buộc
              </Text>
            </View>
            <View style={{ flexDirection: 'row', gap: t.spacing.sm }}>
              {[
                { label: 'Xe máy', icon: '🛵', sub: 'Linh hoạt, tiết kiệm' },
                { label: 'Ô tô', icon: '🚗', sub: 'Thoải mái cho nhóm' },
              ].map((item) => {
                const active = values.transport === item.label;
                return (
                  <Pressable
                    key={item.label}
                    accessibilityRole="radio"
                    accessibilityLabel={item.label}
                    accessibilityState={{ checked: active }}
                    onPress={() => update('transport', item.label)}
                    style={{
                      flex: 1,
                      minHeight: 72,
                      padding: t.spacing.md,
                      borderRadius: t.radius.control,
                      borderWidth: active ? 2 : 1,
                      borderColor: active ? v5.colors.primary : v5.colors.divider,
                      backgroundColor: active ? v5.colors.successSurface : v5.colors.surface,
                      gap: t.spacing.xs,
                    }}
                  >
                    <Text style={{ ...type.section }}>{item.icon}</Text>
                    <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>
                      {item.label}
                    </Text>
                    <Text style={{ ...type.caption, color: t.color.text.secondary }}>
                      {item.sub}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Preferences */}
          <View style={{ gap: t.spacing.sm }}>
            <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>
              2. Trải nghiệm bạn yêu thích (tùy chọn)
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: t.spacing.sm }}>
              {[
                { icon: '🏛️', label: 'Văn hóa & di sản' },
                { icon: '🏖️', label: 'Biển & thiên nhiên' },
                { icon: '🍜', label: 'Ẩm thực địa phương' },
              ].map((item) => {
                const active = selected.includes(item.label);
                return (
                  <Pressable
                    key={item.label}
                    accessibilityRole="checkbox"
                    accessibilityLabel={item.label}
                    accessibilityState={{ checked: active }}
                    aria-checked={active}
                    onPress={() => togglePreference(item.label)}
                    style={{
                      minHeight: v5.touch,
                      paddingHorizontal: t.spacing.md,
                      paddingVertical: t.spacing.sm,
                      borderWidth: 1,
                      borderColor: active ? v5.colors.primary : v5.colors.divider,
                      borderRadius: v5.radius.control,
                      backgroundColor: active ? v5.colors.successSurface : v5.colors.surface,
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: t.spacing.xs,
                    }}
                  >
                    <Text style={{ ...type.label, color: t.color.text.primary }}>
                      {active ? '✓ ' : item.icon + ' '}
                      {item.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <TextAction
              expanded={preferencesOpen}
              label="Thêm ghi chú sở thích khác"
              onPress={() => setPreferencesOpen(!preferencesOpen)}
            />
            {preferencesOpen && (
              <TextField
                label="Sở thích của bạn"
                value={values.optionalPreferences ?? ''}
                onChangeText={(v) => update('optionalPreferences', v)}
                placeholder="Ví dụ: thích chụp ảnh, đi cùng trẻ nhỏ..."
              />
            )}
          </View>

          {/* Trip Summary Card */}
          <Card>
            <View style={{ flexDirection: 'row', gap: t.spacing.md, alignItems: 'center' }}>
              <Image
                accessible={false}
                source={
                  values.region === 'Đà Nẵng'
                    ? heritagePhotos.bridge
                    : values.region === 'Hội An'
                      ? heritagePhotos.oldTown
                      : require('../../assets/figma/destination-hero.png')
                }
                resizeMode="cover"
                style={{ width: 72, height: 72, borderRadius: t.radius.control }}
              />
              <View style={{ flex: 1, gap: t.spacing.xs }}>
                <Text style={{ ...type.section, color: v5.colors.primary }}>Tóm tắt chuyến đi</Text>
                <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>
                  📍 {values.region}
                </Text>
                <Text style={{ ...type.label, color: t.color.text.secondary }}>
                  📅 {values.startDate} · {values.numberOfDays} ngày · {values.travelerCount} người
                </Text>
                <Text style={{ ...type.label, color: t.color.text.secondary }}>
                  💰 {total?.toLocaleString('vi-VN')} đ · 🚘 {values.transport || 'Chưa chọn'}
                </Text>
              </View>
            </View>
          </Card>

          <Text style={{ ...type.caption, color: t.color.text.secondary }}>
            Thông tin chuyến đi được gửi đến dịch vụ AI. Bạn sẽ xem lại trước khi nhận và lưu lịch.
          </Text>
        </>
      )}

      {step === 3 && !transportReady && (
        <Text accessibilityLiveRegion="polite" style={{ ...type.caption, color: t.color.text.secondary }}>
          Chọn Xe máy hoặc Ô tô để tạo lịch trình.
        </Text>
      )}
      {!stepReady && blockedReason && (
        <Text accessibilityLiveRegion="polite" style={{ ...type.caption, color: t.color.text.secondary }}>
          {blockedReason}
        </Text>
      )}

      <ActionButton
        accessibilityHint={!stepReady ? blockedReason : undefined}
        label={step === 3 ? 'Tạo lịch trình' : 'Tiếp tục'}
        disabled={!stepReady || isSubmitting}
        busy={isSubmitting}
        onPress={() => {
          if (step < 3) setStep(step + 1);
          else if (validation.ready && transportReady) onGenerate(validation.value);
        }}
      />
      {step > 1 && <TextAction label="Quay lại" onPress={() => setStep(step - 1)} />}
    </HeritagePage>
  );
}

function RegionRadio({ checked }: { checked: boolean }) {
  return (
    <View
      accessible={false}
      style={{
        width: 18,
        height: 18,
        borderRadius: 9,
        borderWidth: 1.5,
        borderColor: checked ? v5.colors.primary : t.color.text.secondary,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {checked && (
        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: v5.colors.primary }} />
      )}
    </View>
  );
}
