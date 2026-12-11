import { useState } from 'react';
import { Image, Pressable, Text, View, useWindowDimensions } from 'react-native';
import { semanticTheme as t } from '../../theme';
import { useComponentTypography } from './ComponentTypography';
import { FocusRing } from './FocusRing';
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
export function BottomNavigationView({
  activeRoute,
  onSelect,
  disabled = false,
}: {
  activeRoute: string;
  onSelect: (route: NavigationRoute) => void;
  disabled?: boolean;
}) {
  const type = useComponentTypography();
  const largeText = Math.round(useWindowDimensions().fontScale * 100) >= 130;
  const [focus, setFocus] = useState('');
  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel="Điều hướng chính"
      style={{
        borderTopWidth: 1,
        borderColor: t.color.border.subtle,
        backgroundColor: t.color.surface.canvas,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          flexWrap: largeText ? 'wrap' : 'nowrap',
          paddingHorizontal: t.spacing.sm,
          paddingTop: t.spacing.md,
          paddingBottom: t.spacing.lg,
          gap: t.spacing.xs,
          width: '100%',
          maxWidth: 600,
          alignSelf: 'center',
        }}
      >
        {navigationItems.map((item) => {
          const selected = activeRoute === item.route;
          return (
            <View key={item.route} style={{ flex: 1, minWidth: t.layout.controlMinHeight, ...(largeText ? {flexBasis:'30%'} : {}) }}>
              <FocusRing visible={focus === item.route && !disabled} />
              <Pressable
                accessibilityRole="tab"
                accessibilityLabel={item.label}
                accessibilityState={{ selected, disabled }}
                aria-selected={selected}
                disabled={disabled}
                onFocus={() => setFocus(item.route)}
                onBlur={() => setFocus('')}
                onPress={() => {
                  if (!disabled && !selected) onSelect(item.route);
                }}
                style={({ pressed }) => ({
                  minHeight: t.layout.controlMinHeight,
                  paddingVertical: t.spacing.xs,
                  gap: t.spacing.xs,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: t.radius.control,
                  backgroundColor: pressed ? t.color.surface.selected : t.color.surface.canvas,
                })}
              >
                <View
                  style={{
                    paddingHorizontal: t.spacing.sm,
                    paddingVertical: t.spacing.xs,
                    borderRadius: t.radius.control - t.spacing.xs,
                    backgroundColor: disabled
                      ? t.color.surface.disabled
                      : selected
                        ? t.color.action.primary
                        : t.color.surface.default,
                  }}
                >
                  <Image
                    source={selected ? item.selectedIcon : item.icon}
                    accessible={false}
                    style={{
                      width: 24,
                      height: 24,
                      tintColor: disabled ? t.color.text.disabled : undefined,
                    }}
                  />
                </View>
                <Text
                  style={{
                    ...type.navigation,
                    flexShrink: 1,
                    textAlign: 'center',
                    color: disabled
                      ? t.color.text.disabled
                      : selected
                        ? t.color.action.primary
                        : t.color.text.secondary,
                  }}
                >
                  {item.label}
                </Text>
              </Pressable>
            </View>
          );
        })}
      </View>
    </View>
  );
}
