import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme';

// Tap the introns to cut them out of the pre-mRNA.
export default function SpliceLab({ spec }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const [cut, setCut] = useState([]);
  const [message, setMessage] = useState('Tap every part that splicing removes.');
  const introns = spec.parts.filter((p) => p.intron).length;
  const finished = cut.length === introns;

  const tap = (p) => {
    if (!p.intron) { setMessage(`${p.name} is an exon. It stays in the mRNA.`); return; }
    setCut([...cut, p.name]);
    setMessage(`${p.name} removed. It starts with GU and ends with AG.`);
  };
  const reset = () => { setCut([]); setMessage('Tap every part that splicing removes.'); };
  const left = spec.parts.filter((p) => !cut.includes(p.name));

  return (
    <View style={{ backgroundColor: colors.card, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: colors.border }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' }}>
        {finished && <Text style={{ color: colors.sub, fontWeight: '700', margin: 3 }}>5′ cap —</Text>}
        {left.map((p) => (
          <TouchableOpacity key={p.name} disabled={finished} onPress={() => tap(p)}
            style={{ padding: 8, margin: 3, borderRadius: 8, borderWidth: 2, borderStyle: p.intron ? 'dashed' : 'solid',
              borderColor: p.intron ? colors.border : colors.primary }}>
            <Text style={{ color: colors.text, fontWeight: '700', fontSize: 13 * fs }}>{p.name}</Text>
            <Text style={{ color: colors.sub, fontSize: 12 * fs, fontFamily: 'monospace' }}>{p.seq}</Text>
          </TouchableOpacity>
        ))}
        {finished && <Text style={{ color: colors.sub, fontWeight: '700', margin: 3 }}>— AAAA…</Text>}
      </View>
      <Text style={{ color: colors.text, fontSize: 14 * fs, marginTop: 8 }}>
        {finished ? 'Mature mRNA: introns gone, exons joined, cap and poly-A tail in place.' : message}
      </Text>
      <TouchableOpacity onPress={reset} style={{ alignSelf: 'center', padding: 10, marginTop: 4 }}>
        <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 14 * fs }}>Start again</Text>
      </TouchableOpacity>
    </View>
  );
}
