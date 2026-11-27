import { forwardRef, useState } from 'react';
import type { ComponentRef } from 'react';
import { TextInput, Text, View } from 'react-native';
import type { TextInputProps } from 'react-native';
import { theme as t } from '../../theme';
export interface TextFieldProps extends TextInputProps {
  label: string;
  required?: boolean;
  errorText?: string;
  helperText?: string;
}
export const TextField = forwardRef<ComponentRef<typeof TextInput>, TextFieldProps>(
  function TextField({ label, required, errorText, helperText, style, ...props }, ref) {
    const [focus, setFocus] = useState(false);
    return (
      <View style={{ gap: t.spacing.xs, flexShrink: 1 }}>
        <View
          style={{
            borderRadius: t.radius.control,
            borderWidth: 1,
            borderColor: errorText ? t.color.border.error : t.color.border.default,
            paddingHorizontal: t.spacing.md,
            paddingVertical: t.spacing.sm,
            gap: t.spacing.xs,
            minHeight: label ? 66 : t.layout.controlMinHeight,
            backgroundColor: props.editable === false ? t.color.action.disabled : t.color.surface.canvas,
          }}
        >
          {focus && (
            <View
              pointerEvents="none"
              style={{
                position: 'absolute',
                top: -4,
                left: -4,
                right: -4,
                bottom: -4,
                borderWidth: 2,
                borderColor: t.color.border.focus,
                borderRadius: t.radius.control + 4,
              }}
            />
          )}
          {!!label && (
            <Text style={{ ...t.typography.label, color: t.color.text.secondary }}>
              {label}
              {required ? ' *' : ''}
            </Text>
          )}
          <TextInput
            {...props}
            ref={ref}
            accessibilityLabel={props.accessibilityLabel || label}
            accessibilityHint={errorText || helperText || props.accessibilityHint}
            accessibilityState={{ disabled: props.editable === false }}
            aria-disabled={props.editable === false}
            placeholderTextColor={t.color.text.secondary}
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
                ...t.typography.bodyStrong,
                color: props.editable === false ? t.color.action.onDisabled : t.color.text.primary,
                padding: 0,
                minHeight: 24,
              },
              style,
            ]}
          />
        </View>
        {(errorText || helperText) && (
          <Text
            accessibilityLiveRegion="polite"
            style={{
              ...t.typography.label,
              color: errorText ? t.color.feedback.onError : t.color.text.secondary,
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
