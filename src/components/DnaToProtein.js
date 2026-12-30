import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme';
import { cleanDna, templateStrand, toMrna, translate } from '../genetics';

export default function DnaToProtein({ spec }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const [text, setText] = useState(spec.examples[0].dna);
  const dna = cleanDna(text);
  const { start, codons, stopped } = translate(dna);
  const ignored = text.replace(/\s/g, '').length - dna.length;

  const label = { color: colors.sub, fontSize: 12 * fs, fontWeight: '700', marginTop: 12, marginBottom: 3 };
  const seq = { color: colors.text, fontSize: 15 * fs, lineHeight: 23 * fs, fontFamily: 'monospace' };

  return (
    <View style={{ backgroundColor: colors.card, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: colors.border }}>
      <Text style={{ color: colors.text, fontSize: 14 * fs, marginBottom: 6 }}>Type a DNA coding strand (A, T, G, C), 5′ to 3′:</Text>
      <TextInput value={text} onChangeText={setText} multiline autoCapitalize="characters" autoCorrect={false} maxLength={300}
        placeholder="ATG..." placeholderTextColor={colors.sub}
        style={{ color: colors.text, borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 10, fontSize: 15 * fs }} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 }}>
        {spec.examples.map((e) => (
          <TouchableOpacity key={e.label} onPress={() => setText(e.dna)}
            style={{ paddingVertical: 7, paddingHorizontal: 12, borderRadius: 16, marginRight: 8, marginBottom: 6, backgroundColor: colors.accent }}>
            <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 13 * fs }}>{e.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {ignored > 0 && <Text style={{ color: '#EF4444', fontSize: 13 * fs }}>{ignored} character(s) that are not A, T, G or C were ignored.</Text>}

      {dna.length > 0 && (
        <>
          <Text style={label}>TEMPLATE STRAND (3′ to 5′)</Text>
          <Text style={seq}>{templateStrand(dna)}</Text>
          <Text style={label}>mRNA (5′ to 3′)</Text>
          <Text style={seq}>{toMrna(dna)}</Text>
          <Text style={label}>PROTEIN</Text>
          {start < 0 ? (
            <Text style={{ color: colors.text, fontSize: 14 * fs }}>No start codon (AUG) found, so no protein is made.</Text>
          ) : (
            <>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                {codons.map((c, i) => (
                  <View key={i} style={{ alignItems: 'center', padding: 6, margin: 3, borderRadius: 8, backgroundColor: colors.accent }}>
                    <Text style={{ color: colors.sub, fontSize: 11 * fs, fontFamily: 'monospace' }}>{c.codon}</Text>
                    <Text style={{ color: colors.text, fontWeight: '700', fontSize: 13 * fs }}>{c.aa}</Text>
                  </View>
                ))}
              </View>
              <Text style={{ color: colors.sub, fontSize: 13 * fs, marginTop: 6 }}>
                Reading starts at base {start + 1}. {stopped ? 'It ends at a stop codon.' : 'No stop codon was reached.'}
              </Text>
            </>
          )}
        </>
      )}
    </View>
  );
}
