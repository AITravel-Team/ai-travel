import { Image, Pressable, Text, View } from 'react-native';
import { router, usePathname } from 'expo-router';
import { useState } from 'react';
import { usePrototype } from '../../prototype/PrototypeProvider';
import { theme as t } from '../../theme';

const items = [
  { label: 'Trang chủ', route: '/' as const, icon: require('../../assets/figma/home.png') },
  { label: 'Khám phá', route: '/explore' as const, icon: require('../../assets/figma/explore.png') },
  { label: 'AI Planner', route: '/trip-input' as const, icon: require('../../assets/figma/planner.png') },
  { label: 'Chuyến đi', route: '/saved-trips' as const, icon: require('../../assets/figma/trips.png') },
  { label: 'Cá nhân', route: '/personal' as const, icon: require('../../assets/figma/personal.png') },
];
export function BottomNavigation() {
  const path = usePathname();
  const p = usePrototype();
  const [focus, setFocus] = useState('');
  const active = path === '/timeline' ? (p.openedFromStorage ? '/saved-trips' : '/trip-input')
    : path === '/destination' ? '/explore'
      : ['/help', '/privacy', '/credits'].includes(path) ? '/personal' : path;
  if (p.draftActive || p.saving || (path === '/trip-input' && p.attempt) || (path === '/saved-trips' && p.readStatus === 'loading')) return null;
  return <View accessibilityRole="tablist" accessibilityLabel="Điều hướng chính" style={{ borderTopWidth: 1, borderColor: t.color.border.subtle, backgroundColor: t.color.surface.canvas }}>
    <View style={{ flexDirection: 'row', gap: t.spacing.sm, padding: t.spacing.sm, maxWidth: 600, width: '100%', alignSelf: 'center' }}>
      {items.map(item => <Pressable key={item.route} accessibilityRole="tab" accessibilityLabel={item.label} accessibilityState={{ selected: active === item.route }} aria-selected={active === item.route}
        onFocus={() => setFocus(item.route)} onBlur={() => setFocus('')}
        onPress={() => { if (active !== item.route) router.replace(item.route); }}
        style={({ pressed }) => ({ flex: 1, minWidth: t.layout.controlMinTarget, minHeight: 60, paddingVertical: t.spacing.xs, alignItems: 'center', justifyContent: 'center', gap: t.spacing.xs, borderRadius: t.radius.control, backgroundColor: active === item.route || pressed ? t.color.action.selectedSurface : t.color.surface.canvas, borderWidth: focus === item.route ? 2 : 0, borderColor: t.color.border.focus })}>
        <Image source={item.icon} accessible={false} style={{ width: 24, height: 24 }} />
        <Text style={{ ...t.typography.caption, color: active === item.route ? t.color.action.primary : t.color.text.secondary, textAlign: 'center' }}>{item.label}</Text>
        <View style={{ width: 16, height: 2, backgroundColor: t.color.action.primary, opacity: active === item.route ? 1 : 0 }} />
      </Pressable>)}
    </View>
  </View>;
}
