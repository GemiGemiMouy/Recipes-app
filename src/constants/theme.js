export const COLORS = {
  primary: '#FF4B2B', // Vibrant Red-Orange
  primaryGradient: ['#FF416C', '#FF4B2B'],
  secondary: '#2D3436',
  background: '#0F0F0F', // Deep Dark
  card: 'rgba(255, 255, 255, 0.08)', // Glass effect
  text: '#FFFFFF',
  textSecondary: '#AAAAAA',
  border: 'rgba(255, 255, 255, 0.1)',
  success: '#00b894',
  error: '#ff7675',
  white: '#FFFFFF',
  black: '#000000',
};

// Switching to System font for "Modern Clean" look, or we can load Outfit.
// For now, let's use System bold for maximum cleanness on iOS/Android.
export const FONTS = {
  regular: 'System',
  bold: 'System',
  title: 'System',
};

export const SPACING = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
  xxl: 48,
};

export const SHADOWS = {
  small: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 2,
  },
  medium: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 10,
  },
};
