import { createElement, forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { Platform, Pressable, Text, TextInput, View } from 'react-native';
import type { ComponentRef } from 'react';
import { ActionButton } from './ActionButton';
import { useComponentTypography } from './ComponentTypography';
import { semanticTheme as t } from '../../theme';

function parseIsoDate(v: string): Date {
  const [y, m, d] = v.split('-').map(Number);
  return new Date(y!, m! - 1, d!, 12);
}

function toIsoDate(d: Date): string {
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-');
}

function addDays(baseIso: string, offset: number): string {
  const d = parseIsoDate(baseIso);
  d.setDate(d.getDate() + offset);
  return toIsoDate(d);
}

function formatVietnameseDate(iso: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  const d = parseIsoDate(iso);
  const weekdays = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const dayName = weekdays[d.getDay()] ?? '';
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  return `${dayName}, ${dd}/${mm}/${d.getFullYear()}`;
}

function weekendOffset(baseIso: string): number {
  const day = parseIsoDate(baseIso).getDay();
  // Days until Saturday (6); if already Sat/Sun, pick next Saturday or today+2
  if (day === 6) return 7;
  if (day === 0) return 6;
  return 6 - day;
}

export const TripDatePicker = forwardRef<
  ComponentRef<typeof TextInput>,
  {
    value: string;
    onChange: (value: string) => void;
    minimum?: string;
    errorText?: string;
    disabled?: boolean;
  }
>(function TripDatePicker({ value, onChange, minimum, errorText, disabled }, ref) {
  const type = useComponentTypography();
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement | null>(null);
  const triggerRef = useRef<ComponentRef<typeof View>>(null);

  useImperativeHandle(
    ref,
    () =>
      ({
        focus: () => {
          if (Platform.OS === 'web') input.current?.focus();
          else setOpen(true);
        },
      }) as ComponentRef<typeof TextInput>,
  );

  const baseIso = minimum && /^\d{4}-\d{2}-\d{2}$/.test(minimum) ? minimum : toIsoDate(new Date());
  const quickDates = [
    { label: 'Hôm nay', iso: baseIso },
    { label: 'Ngày mai', iso: addDays(baseIso, 1) },
    { label: 'Cuối tuần', iso: addDays(baseIso, weekendOffset(baseIso)) },
  ];

  if (Platform.OS === 'web') {
    return (
      <View style={{ gap: t.spacing.sm }}>
        <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>Ngày khởi hành</Text>
        {createElement('input', {
          ref: input,
          type: 'date',
          'aria-label': 'Ngày khởi hành, bắt buộc' + (errorText ? '. Lỗi: ' + errorText : ''),
          'aria-invalid': !!errorText,
          'aria-required': true,
          value,
          min: minimum,
          disabled,
          onChange: (e: { target: { value: string } }) => onChange(e.target.value),
          onInput: (e: { currentTarget: { value: string } }) => onChange(e.currentTarget.value),
          style: {
            minHeight: 48,
            padding: 12,
            borderRadius: 14,
            border: '1px solid ' + t.color.border.control,
            background: t.color.surface.default,
            color: t.color.text.primary,
            font: 'inherit',
            boxSizing: 'border-box',
            width: '100%',
          },
        })}
        <View style={{ flexDirection: 'row', gap: t.spacing.xs, flexWrap: 'wrap' }}>
          {quickDates.map((item) => {
            const active = value === item.iso;
            return (
              <Pressable
                key={item.label}
                accessibilityRole="button"
                accessibilityLabel={`Chọn ${item.label}`}
                disabled={disabled}
                onPress={() => onChange(item.iso)}
                style={{
                  minHeight: t.layout.controlMinHeight,
                  paddingHorizontal: t.spacing.md,
                  borderRadius: t.radius.control,
                  borderWidth: 1,
                  borderColor: active ? t.color.action.primary : t.color.border.subtle,
                  backgroundColor: active ? t.color.surface.selected : t.color.surface.default,
                  justifyContent: 'center',
                }}
              >
                <Text
                  style={{
                    ...type.label,
                    color: active ? t.color.action.primary : t.color.text.primary,
                  }}
                >
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
        {!!errorText && (
          <Text style={{ ...type.caption, color: t.color.feedback.error.foreground }}>
            {errorText}
          </Text>
        )}
      </View>
    );
  }

  const Picker = open ? require('@react-native-community/datetimepicker').default : null;
  const hasValue = /^\d{4}-\d{2}-\d{2}$/.test(value);

  return (
    <View ref={triggerRef} style={{ gap: t.spacing.sm }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: t.spacing.sm,
        }}
      >
        <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>Ngày khởi hành</Text>
        <Text style={{ ...type.caption, color: t.color.feedback.error.foreground }}>Bắt buộc</Text>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Ngày khởi hành, bắt buộc${hasValue ? ': ' + formatVietnameseDate(value) : ''}${errorText ? '. Lỗi: ' + errorText : ''}`}
        disabled={disabled}
        onPress={() => setOpen(true)}
        style={({ pressed }) => ({
          minHeight: 56,
          paddingHorizontal: t.spacing.md,
          paddingVertical: t.spacing.sm,
          borderRadius: t.radius.control,
          borderWidth: 1,
          borderColor: errorText
            ? t.color.feedback.error.foreground
            : hasValue
              ? t.color.action.primary
              : t.color.border.control,
          backgroundColor: pressed ? t.color.surface.selected : t.color.surface.default,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: t.spacing.md,
        })}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: t.spacing.sm, flex: 1 }}>
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: t.radius.control,
              backgroundColor: hasValue ? t.color.action.accent : t.color.surface.canvas,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ ...type.body }}>📅</Text>
          </View>
          <View style={{ flex: 1, gap: t.spacing.xs }}>
            <Text
              style={{
                ...type.bodyStrong,
                color: hasValue ? t.color.text.primary : t.color.text.secondary,
              }}
            >
              {hasValue ? formatVietnameseDate(value) : 'Chạm để chọn ngày đi'}
            </Text>
            <Text style={{ ...type.caption, color: t.color.text.secondary }}>
              {hasValue ? `Ngày đã chọn (${value})` : 'Mở lịch hoặc chọn nhanh bên dưới'}
            </Text>
          </View>
        </View>
        <Text style={{ ...type.label, color: t.color.action.primary }}>
          {hasValue ? 'Đổi' : 'Chọn ›'}
        </Text>
      </Pressable>

      {/* Quick Date Chips */}
      <View style={{ flexDirection: 'row', gap: t.spacing.xs }}>
        {quickDates.map((item) => {
          const active = value === item.iso;
          return (
            <Pressable
              key={item.label}
              accessibilityRole="button"
              accessibilityLabel={`Chọn nhanh ${item.label}`}
              disabled={disabled}
              onPress={() => {
                setOpen(false);
                onChange(item.iso);
              }}
              style={({ pressed }) => ({
                flex: 1,
                minHeight: t.layout.controlMinHeight,
                paddingHorizontal: t.spacing.sm,
                borderRadius: t.radius.control,
                borderWidth: 1,
                borderColor: active ? t.color.action.primary : t.color.border.subtle,
                backgroundColor: active
                  ? t.color.surface.selected
                  : pressed
                    ? t.color.surface.selected
                    : t.color.surface.default,
                alignItems: 'center',
                justifyContent: 'center',
              })}
            >
              <Text
                style={{
                  ...type.label,
                  color: active ? t.color.action.primary : t.color.text.primary,
                }}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {open && Picker && (
        <Picker
          mode="date"
          value={hasValue ? parseIsoDate(value) : parseIsoDate(baseIso)}
          minimumDate={minimum ? parseIsoDate(minimum) : undefined}
          onChange={(event: { type: string }, selected?: Date) => {
            if (Platform.OS === 'android') setOpen(false);
            if (event.type === 'set' && selected) onChange(toIsoDate(selected));
          }}
        />
      )}
      {open && Platform.OS === 'ios' && (
        <ActionButton label="Xong" onPress={() => setOpen(false)} />
      )}
      {!!errorText && (
        <Text style={{ ...type.caption, color: t.color.feedback.error.foreground }}>
          {errorText}
        </Text>
      )}
    </View>
  );
});
