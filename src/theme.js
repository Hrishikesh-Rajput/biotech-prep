import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { loadJSON, saveJSON } from './storage';

const light = { bg: '#F6F8FA', card: '#FFFFFF', text: '#14202B', sub: '#5B6B7A', primary: '#0E9F6E', onPrimary: '#FFFFFF', border: '#E1E7EC', accent: '#E8F7F0' };
const dark = { bg: '#0F1720', card: '#18222D', text: '#E8EEF3', sub: '#9AA9B8', primary: '#34D399', onPrimary: '#06281C', border: '#25323F', accent: '#12332A' };

const Ctx = createContext();

export function ThemeProvider({ children }) {
  const system = useColorScheme();
  const [settings, setSettings] = useState({ mode: 'system', fontScale: 1 });
  useEffect(() => { loadJSON('settings', { mode: 'system', fontScale: 1 }).then(setSettings); }, []);
  const update = (patch) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    saveJSON('settings', next);
  };
  const isDark = settings.mode === 'system' ? system === 'dark' : settings.mode === 'dark';
  return <Ctx.Provider value={{ colors: isDark ? dark : light, isDark, settings, update }}>{children}</Ctx.Provider>;
}
export const useTheme = () => useContext(Ctx);