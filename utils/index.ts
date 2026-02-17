export const colors = {
    // Primary Colors
    primary: '#4C6FFF',
    primaryLight: '#E8ECFF',
    primaryDark: '#3D5ACC',

    // Secondary Colors
    secondary: '#FF9500',
    secondaryLight: '#FFE8CC',

    // Neutral Colors
    black: '#000000',
    white: '#FFFFFF',
    gray900: '#1F2937',
    gray800: '#374151',
    gray700: '#4B5563',
    gray600: '#6B7280',
    gray500: '#9CA3AF',
    gray400: '#D1D5DB',
    gray300: '#E5E7EB',
    gray200: '#F3F4F6',
    gray100: '#F9FAFB',

    // Shift Colors
    shiftBlue: '#E8ECFF',
    shiftOrange: '#FFE8CC',
    shiftTimeBlue: '#4C6FFF',
    shiftTimeOrange: '#FF9500',

    // Background
    background: '#FFFFFF',
    backgroundSecondary: '#F9FAFB',

    // Border
    border: '#E5E7EB',
    borderLight: '#F3F4F6',

    // Text
    textPrimary: '#000000',
    textSecondary: '#6B7280',
    textTertiary: '#9CA3AF',
} as const;

export const typography = {
    // Font Families (iOS uses SF Pro, Android uses Roboto by default)
    fontFamily: {
        regular: 'System',
        medium: 'System',
        semibold: 'System',
        bold: 'System',
    },

    // Font Sizes
    fontSize: {
        xs: 11,
        sm: 13,
        base: 15,
        md: 16,
        lg: 17,
        xl: 20,
        '2xl': 24,
        '3xl': 28,
        '4xl': 32,
    },

    // Font Weights
    fontWeight: {
        regular: '400' as const,
        medium: '500' as const,
        semibold: '600' as const,
        bold: '700' as const,
    },

    // Line Heights
    lineHeight: {
        tight: 1.2,
        normal: 1.5,
        relaxed: 1.75,
    },
} as const;

export const spacing = {
    xs: 4,
    sm: 8,
    md: 12,
    base: 16,
    lg: 20,
    xl: 24,
    '2xl': 32,
    '3xl': 40,
    '4xl': 48,
    '5xl': 64,
} as const;

export const borderRadius = {
    none: 0,
    sm: 4,
    base: 8,
    md: 12,
    lg: 16,
    xl: 20,
    '2xl': 24,
    full: 9999,
} as const;

export const shadows = {
    none: {
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
    },
    sm: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    base: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    md: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 5,
    },
    lg: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
        elevation: 8,
    },
} as const;

export const theme = {
    colors,
    typography,
    spacing,
    borderRadius,
    shadows,
} as const;

export type Theme = typeof theme;