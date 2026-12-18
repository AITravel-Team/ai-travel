import { useState } from 'react';
import { Animated, Image, Platform, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { semanticTheme as t, v5 } from '../../theme';
import { useComponentTypography } from './ComponentTypography';
import { useHoverFeedback } from './useHoverFeedback';
export const navigationItems = [
  {
    label: 'Trang chủ',
    route: '/' as const,
    icon: require('./assets/nav-home.png'),
    selectedIcon: require('./assets/nav-home-selected.png'),
  },
  {
    label: 'Khám phá',
    route: '/explore' as const,
    icon: require('./assets/nav-explore.png'),
    selectedIcon: require('./assets/nav-explore-selected.png'),
  },
  {
    label: 'AI Planner',
    route: '/trip-input' as const,
    icon: require('./assets/nav-planner.png'),
    selectedIcon: require('./assets/nav-planner-selected.png'),
  },
  {
    label: 'Chuyến đi',
    route: '/saved-trips' as const,
    icon: require('./assets/nav-trips.png'),
    selectedIcon: require('./assets/nav-trips-selected.png'),
  },
  {
    label: 'Cá nhân',
    route: '/personal' as const,
    icon: require('./assets/nav-personal.png'),
    selectedIcon: require('./assets/nav-personal-selected.png'),
  },
] as const;
export type NavigationRoute = (typeof navigationItems)[number]['route'];

function NavigationTab({
  item,
  selected,
  focused,
  disabled,
  largeText,
  onSelect,
  onFocus,
  onBlur,
}: {
  item: (typeof navigationItems)[number];
  selected: boolean;
  focused: boolean;
  disabled: boolean;
  largeText: boolean;
  onSelect: () => void;
  onFocus: () => void;
  onBlur: () => void;
}) {
  const type = useComponentTypography();
  const { hoverProgress, lift, onHoverIn, onHoverOut } = useHoverFeedback();
  const active = selected || focused;
  const planner = item.route === '/trip-input';
  const ink = disabled ? t.color.text.disabled
    : active ? v5.colors.primary : v5.colors.secondary;

  return (
    <View style={{ flex: 1, minWidth: t.layout.controlMinHeight, ...(largeText ? {flexBasis:'30%'} : {}) }}>
      <Animated.View style={{ transform: [{ translateY: lift }] }}>
        <Pressable
          accessibilityRole="tab"
          accessibilityLabel={item.label}
          accessibilityState={{ selected, disabled }}
          aria-selected={selected}
          disabled={disabled}
          onFocus={onFocus}
          onBlur={onBlur}
          onHoverIn={() => !disabled && onHoverIn()}
          onHoverOut={onHoverOut}
          onPress={() => {
            if (!disabled && !selected) onSelect();
          }}
          style={({ pressed }) => ({
            minHeight: t.layout.controlMinHeight,
            paddingVertical: t.spacing.xs,
            gap: t.spacing.xs,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: t.radius.control,
            overflow: 'hidden',
            backgroundColor: disabled ? v5.colors.muted
              : pressed || active ? v5.colors.successSurface : v5.colors.surface,
          })}
        >
          <Animated.View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFill,
              {
                borderRadius: t.radius.control,
                backgroundColor: v5.colors.successSurface,
                opacity: hoverProgress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, disabled ? 0 : 0.92],
                }),
              },
            ]}
          />
          <View style={{ alignItems: 'center' }}>
            <Image
              source={selected ? item.selectedIcon : item.icon}
              accessible={false}
              style={{
                width: v5.icon.nav,
                height: v5.icon.nav,
                tintColor: ink,
              }}
            />
          </View>
          <Text
            style={{
              ...type.navigation,
              flexShrink: 1,
              textAlign: 'center',
              color: ink,
            }}
          >
            {item.label}
          </Text>
          <View
            style={{
              width: v5.icon.nav,
              height: v5.space.xs,
              borderRadius: v5.radius.full,
              backgroundColor: active
                ? planner ? v5.colors.accent : v5.colors.primary
                : 'transparent',
            }}
          />
        </Pressable>
      </Animated.View>
    </View>
  );
}

export function BottomNavigationView({
  activeRoute,
  onSelect,
  disabled = false,
}: {
  activeRoute: string;
  onSelect: (route: NavigationRoute) => void;
  disabled?: boolean;
}) {
  const largeText = Math.round(useWindowDimensions().fontScale * 100) >= 130;
  const maxWidth = Platform.OS === 'web' ? v5.layout.webMaxWidth : v5.layout.maxWidth;
  const [focus, setFocus] = useState('');
  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel="Điều hướng chính"
      style={{
        borderTopWidth: 1,
        borderColor: t.color.border.subtle,
        backgroundColor: t.color.surface.default,
        borderTopLeftRadius: t.radius.media,
        borderTopRightRadius: t.radius.media,
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          flexWrap: largeText ? 'wrap' : 'nowrap',
          paddingHorizontal: t.spacing.sm,
          paddingTop: v5.space.xs,
          paddingBottom: v5.space.xs,
          gap: t.spacing.xs,
          width: '100%',
          maxWidth,
          alignSelf: 'center',
        }}
      >
        {navigationItems.map((item) => (
          <NavigationTab
            key={item.route}
            item={item}
            selected={activeRoute === item.route}
            focused={focus === item.route}
            disabled={disabled}
            largeText={largeText}
            onSelect={() => onSelect(item.route)}
            onFocus={() => setFocus(item.route)}
            onBlur={() => setFocus('')}
          />
        ))}
      </View>
    </View>
  );
}
