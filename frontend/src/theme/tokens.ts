import { Platform } from 'react-native';

export const Colors = {
  bg: '#FBF9F5',
  bgWarm: '#FAF7F1',
  surface: '#FFFFFF',
  surfaceSand: '#F3EEE6',
  surfaceMuted: '#EFEAE1',
  surfacePill: '#F5F2EB',
  obsidian: '#0F0F0F',
  obsidianSoft: '#1B1B1B',
  textPrimary: '#171513',
  textSecondary: '#5F594F',
  textMuted: '#8B8376',
  gold: '#9B7F4E',
  goldBright: '#B89A67',
  goldSoft: '#EFE7D8',
  border: '#EAE4DA',
  borderStrong: '#D7CFC2',
  blushBtn: '#FADCD9',
  sandBtn: '#EAE0D0',
  danger: '#9E2A2B',
  dangerBg: '#FCE8E8',
  success: '#1D6B42',
  successBg: '#E6F4EC',
  white: '#FFFFFF',
  black: '#000000',
};

export const Fonts = {
  serif: Platform.select({
    android: 'PlayfairDisplay',
    ios: 'PlayfairDisplay',
    default: 'serif',
  }),
  serifItalic: Platform.select({
    android: 'PlayfairDisplay-Italic',
    ios: 'PlayfairDisplay-Italic',
    default: 'serif',
  }),
  sans: Platform.select({
    android: 'PlusJakartaSans',
    ios: 'PlusJakartaSans',
    default: 'sans-serif',
  }),
};

export const Shadows = {
  card: {
    shadowColor: '#2C2418',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  floating: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const Radii = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  pill: 999,
};
