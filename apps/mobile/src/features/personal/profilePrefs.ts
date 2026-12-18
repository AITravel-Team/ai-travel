import AsyncStorage from '@react-native-async-storage/async-storage';

export interface LocalProfilePrefs {
  displayName: string;
  tagline: string;
  avatarUri: string | null;
}

const KEY_PREFIX = 'ai_travel_profile_v1:';

export async function loadProfilePrefs(accountKey: string): Promise<LocalProfilePrefs> {
  try {
    const raw = await AsyncStorage.getItem(`${KEY_PREFIX}${accountKey}`);
    if (!raw) return { displayName: '', tagline: '', avatarUri: null };
    const parsed = JSON.parse(raw) as Partial<LocalProfilePrefs>;
    return {
      displayName: typeof parsed.displayName === 'string' ? parsed.displayName : '',
      tagline: typeof parsed.tagline === 'string' ? parsed.tagline : '',
      avatarUri: typeof parsed.avatarUri === 'string' && parsed.avatarUri.trim() ? parsed.avatarUri : null,
    };
  } catch {
    return { displayName: '', tagline: '', avatarUri: null };
  }
}

export async function saveProfilePrefs(
  accountKey: string,
  prefs: LocalProfilePrefs,
): Promise<void> {
  await AsyncStorage.setItem(`${KEY_PREFIX}${accountKey}`, JSON.stringify(prefs));
}
