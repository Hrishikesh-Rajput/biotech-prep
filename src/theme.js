import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme, Platform } from 'react-native';
import { loadJSON, saveJSON } from './storage';

// Research-console look: deep ink background, cyan signal colour, thin borders and a monospace font for labels.
export const MONO = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace' });
const light = { bg: '#EEF3F8', card: '#FFFFFF', text: '#0A1A2B', sub: '#556A82', primary: '#0E7490', onPrimary: '#FFFFFF', border: '#CBD8E5', accent: '#E0F2F7', glow: '#0891B2', mono: MONO };
const dark = { bg: '#060B14', card: '#0C1523', text: '#E4F0FF', sub: '#7C90AB', primary: '#22D3EE', onPrimary: '#021419', border: '#1B2B42', accent: '#0A2633', glow: '#22D3EE', mono: MONO };

const Ctx = createContext();

export function ThemeProvider({ children }) {
  const system = useColorScheme();
  const [settings, setSettings] = useState({ mode: 'dark', fontScale: 1 });
  useEffect(() => { loadJSON('settings', { mode: 'dark', fontScale: 1 }).then(setSettings); }, []);
  const update = (patch) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    saveJSON('settings', next);
  };
  const isDark = settings.mode === 'system' ? system === 'dark' : settings.mode === 'dark';
  return <Ctx.Provider value={{ colors: isDark ? dark : light, isDark, settings, update }}>{children}</Ctx.Provider>;
}
export const useTheme = () => useContext(Ctx);