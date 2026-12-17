export const Colors = {
  // Cosmic dark purple hero & header palette
  cosmicDeep: '#160B35',
  cosmicMid: '#29145E',
  cosmicBright: '#431F96',
  navbarBg: '#190C3D',
  cosmicGradient: ['#160B35', '#28135C', '#3F1D8C'] as const,

  // Gold / Amber accents
  gold: '#FACC15',
  goldText: '#F5C542',
  goldDarkText: '#1A0E3D',
  goldBadgeBg: 'rgba(250, 204, 21, 0.14)',
  goldBadgeBorder: 'rgba(245, 197, 66, 0.38)',

  // Primary purple actions
  primary: '#6D28D9',
  primaryPressed: '#5B21B6',
  primaryLight: '#7C3AED',

  // Light surfaces
  background: '#F5F3FA',
  card: '#FFFFFF',
  cardBorder: '#E8E3F3',
  inputBorder: '#E2DCEB',
  inputBg: '#FFFFFF',

  // Lavender accents & pills
  monogramBg: '#EAE4F9',
  monogramText: '#6D28D9',
  pillBg: '#EFEBF9',
  pillText: '#4F446E',
  mentoringBg: '#EFEAF9',
  mentoringBorder: '#DDD3F5',

  // Hero avatar gradient
  avatarGradient: ['#DDD2FF', '#A78BFA', '#6D28D9'] as const,
  avatarBorder: 'rgba(255, 255, 255, 0.35)',
  avatarDarkText: '#261057',

  // Typography
  textPrimary: '#181130',
  textSecondary: '#5D5473',
  textMuted: '#7E7594',
  textPlaceholder: '#948BA8',
  textOnDark: '#FFFFFF',
  textOnDarkMuted: '#D6CEEB',

  // HOD & status colors
  warningBg: '#FEF9C3',
  warningBorder: '#FDE68A',
  warningText: '#854D0E',
  dangerBorder: '#FCA5A5',
  dangerText: '#DC2626',
  dangerBg: '#FEF2F2',
  successBg: '#ECFDF5',
  successText: '#047857',

  // Tab bar
  tabBarBg: '#FFFFFF',
  tabBarBorder: '#EAE6F3',
  tabInactive: '#5D5473',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 999,
} as const;

export const CardShadow = {
  shadowColor: '#2B1563',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.06,
  shadowRadius: 12,
  elevation: 3,
} as const;
