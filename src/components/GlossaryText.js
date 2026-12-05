import React, { createContext, useContext, useMemo, useState } from 'react';
import { Text, Modal, Pressable, View } from 'react-native';
import { useTheme } from '../theme';
import { splitText } from '../data/glossary';

const Ctx = createContext({ open: () => {} });
export const useGlossary = () => useContext(Ctx);

export function GlossaryProvider({ children }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const [entry, setEntry] = useState(null);
  const close = () => setEntry(null);

  return (
    <Ctx.Provider value={{ open: setEntry }}>
      {children}
      <Modal transparent animationType="fade" visible={!!entry} onRequestClose={close}>
        <Pressable onPress={close} style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 24 }}>
          <Pressable style={{ backgroundColor: colors.card, borderRadius: 16, padding: 18, borderWidth: 1, borderColor: colors.border }}>
            <Text style={{ color: colors.sub, fontSize: 12 * fs, fontWeight: '700' }}>GLOSSARY</Text>
            <Text style={{ color: colors.text, fontSize: 20 * fs, fontWeight: '800', marginTop: 2 }}>{entry?.term}</Text>
            <Text style={{ color: colors.text, fontSize: 15.5 * fs, lineHeight: 23 * fs, marginTop: 8 }}>{entry?.def}</Text>
            <Pressable onPress={close} style={{ alignSelf: 'flex-end', marginTop: 14, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, backgroundColor: colors.accent }}>
              <Text style={{ color: colors.primary, fontWeight: '700' }}>Close</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </Ctx.Provider>
  );
}

export function GlossaryText({ text, style }) {
  const { colors } = useTheme();
  const { open } = useGlossary();
  const parts = useMemo(() => splitText(text), [text]);
  return (
    <Text style={style}>
      {parts.map((p, i) =>
        p.entry ? (
          <Text key={i} onPress={() => open(p.entry)}
            style={{ color: colors.primary, fontWeight: '600', textDecorationLine: 'underline' }}>
            {p.text}
          </Text>
        ) : (
          p.text
        )
      )}
    </Text>
  );
}