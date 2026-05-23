import AsyncStorage from "@react-native-async-storage/async-storage";
import { PickedPhoto } from "./photoHelpers";

const ORIGINAL_PHOTOS_KEY = "daily_recap_original_photos";
const SHARED_PHOTOS_KEY = "daily_recap_shared_photos";
const THEME_KEY = "daily_recap_theme";

export type ThemeMode = "night" | "serene";

export async function saveOriginalPhotos(photos: PickedPhoto[]) {
  await AsyncStorage.setItem(ORIGINAL_PHOTOS_KEY, JSON.stringify(photos));
}

export async function loadOriginalPhotos(): Promise<PickedPhoto[]> {
  const stored = await AsyncStorage.getItem(ORIGINAL_PHOTOS_KEY);
  return stored ? JSON.parse(stored) : [];
}

export async function saveSharedPhotos(photos: PickedPhoto[]) {
  await AsyncStorage.setItem(SHARED_PHOTOS_KEY, JSON.stringify(photos));
}

export async function loadSharedPhotos(): Promise<PickedPhoto[]> {
  const stored = await AsyncStorage.getItem(SHARED_PHOTOS_KEY);
  return stored ? JSON.parse(stored) : [];
}

export async function saveTheme(theme: ThemeMode) {
  await AsyncStorage.setItem(THEME_KEY, theme);
}

export async function loadTheme(): Promise<ThemeMode | null> {
  const stored = await AsyncStorage.getItem(THEME_KEY);
  return stored === "night" || stored === "serene" ? stored : null;
}
