import { forwardRef, useState } from 'react';
import type { ComponentRef } from 'react';
import { TextInput, Text, View, Platform } from 'react-native';
import type { TextInputProps } from 'react-native';
import { semanticTheme as t, v5 } from '../../theme';
import { useComponentTypography } from './ComponentTypography';
export interface TextFieldProps extends TextInputProps {
  label: string;
  required?: boolean;
  errorText?: string;
  helperText?: string;
  labelPlacement?: 'inside' | 'above';
}
export const TextField = forwardRef<ComponentRef<typeof TextInput>, TextFieldProps>(
  function TextField(
    { label, required, errorText, helperText, labelPlacement = 'inside', style, ...props },
    ref,
  ) {
    const type = useComponentTypography();
    const [focus, setFocus] = useState(false);
    const disabled = props.editable === false || props.readOnly === true;
    const borderWidth = t.focus.field.borderWidth;
    const labelAbove = labelPlacement === 'above';
    // Reserve the focused border INSIDE the control, so half-width fields never clip or reflow.
    return (
      <View style={{ gap: t.spacing.xs, flexShrink: 1, minWidth: 0 }}>
        {!!label && labelAbove && (
          <Text style={{ ...type.label, color: t.color.text.primary }}>
            {label}
            {required ? ' *' : ''}
          </Text>
        )}
        <View
          style={{
            position: 'relative',
            borderRadius: t.radius.control,
            borderWidth: 1,
            borderColor: errorText ? t.color.feedback.error.foreground : v5.colors.outline,
            paddingHorizontal: t.spacing.lg,
            paddingVertical: label && !labelAbove ? v5.space.sm : 0,
            gap: labelAbove ? 0 : t.spacing.xs,
            minHeight: t.layout.controlMinHeight,
            justifyContent: labelAbove ? 'center' : undefined,
            backgroundColor: disabled ? t.color.surface.disabled : t.color.surface.default,
          }}
        >
          {focus && !disabled && (
            <View
              pointerEvents="none"
              accessible={false}
              style={{
                position: 'absolute',
                inset: -1,
                borderRadius: t.radius.control,
                borderWidth,
                borderColor: errorText
                  ? t.color.feedback.error.foreground
                  : t.focus.field.borderColor,
              }}
            />
          )}
          {!!label && !labelAbove && (
            <Text style={{ ...type.label, color: t.color.text.secondary }}>
              {label}
              {required ? ' *' : ''}
            </Text>
          )}
          <TextInput
            {...props}
            ref={ref}
            accessibilityLabel={(props.accessibilityLabel || label) + (errorText ? '. Lỗi: ' + errorText : '')}
            accessibilityHint={errorText || helperText || props.accessibilityHint}
            accessibilityState={{ ...props.accessibilityState, disabled }}
            aria-disabled={disabled}
            aria-invalid={!!errorText}
            aria-required={required}
            placeholderTextColor={t.color.text.secondary}
            onChangeText={(value) => {
              if (!disabled) props.onChangeText?.(value);
            }}
            onFocus={(e) => {
              setFocus(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocus(false);
              props.onBlur?.(e);
            }}
            style={[
              {
                ...type.bodyStrong,
                fontSize: v5.type.bodyLarge.fontSize,
                color: disabled ? t.color.text.disabled : t.color.text.primary,
                padding: 0,
                minHeight: v5.touch,
              },
              Platform.OS === 'web' ? { outlineWidth: 0, outlineStyle: 'solid' } : undefined,
              style,
            ]}
          />
        </View>
        {!!(errorText || helperText) && (
          <Text
            accessibilityLiveRegion="polite"
            style={{
              ...type.caption,
              color: errorText ? t.color.feedback.error.foreground : t.color.text.secondary,
            }}
          >
            {errorText ? '! ' : ''}
            {errorText || helperText}
          </Text>
        )}
      </View>
    );
  },
);
