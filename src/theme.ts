import { useColorScheme } from 'react-native';

const LightTheme = {
  mode: 'light' as const,
  colors: {
    primary: '#1976D2',
    background: '#FFFFFF',
    card: '#F2F2F2',
    text: '#212121',
    textSecondary: '#757575',
    border: '#E0E0E0',
    placeholder: '#E0E0E0'
  },
  spacing: { xs: 4, s: 8, m: 16, l: 24 },
  fontSizes: { title: 24, subtitle: 18, body: 14 }
};

const DarkTheme = {
  mode: 'dark' as const,
  colors: {
    primary: '#90CAF9',
    background: '#121212',
    card: '#1E1E1E',
    text: '#FFFFFF',
    textSecondary: '#B0B0B0',
    border: '#333333',
    placeholder: '#444444'
  },
  spacing: { xs: 4, s: 8, m: 16, l: 24 },
  fontSizes: { title: 24, subtitle: 18, body: 14 }
};

export const useTheme = () => {
  const colorScheme = useColorScheme();
  return colorScheme === 'dark' ? DarkTheme : LightTheme;
};
