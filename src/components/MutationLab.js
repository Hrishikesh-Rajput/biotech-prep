import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme';
import { translate } from '../genetics';

const NEXT = { A: 'T', T: 'G', G: 'C', C: 'A' };
const protein = (dna) => {
  const { codons } = translate(dna);
  return codons.map((c) => c.aa);
};

// Names the effect of the new sequence compared with the original one.
function effect(before, after) {
  if (after === before) return 'No change yet. Tap a base or pick an example.';
  const a = protein(before);
  const b = protein(after);
  if (after.length !== before.length) return 'Frameshift: a base was lost, so every codon after it is read differently.';
  if (!b.length) return 'The start codon is lost, so translation does not begin here.';
  if (a.join() === b.join()) return 'Silent: the codon changed but the protein is the same.';
  if (b.length < a.length) return 'Nonsense: a new stop codon cuts the protein short.';
  if (b.length > a.length) return 'Stop lost: the protein runs on past its normal end.';
  return 'Missense: one amino acid is replaced by another.';
}

export default function MutationLab({ spec }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const [dna, setDna] = useState(spec.dna);
  const change = (i) => setDna(dna.slice(0, i) + NEXT[dna[i]] + dna.slice(i + 1));

  const label = { color: colors.sub, fontSize: 12 * fs, fontWeight: '700', marginTop: 10, marginBottom: 3 };
  const chips = (list, other) => (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
      {list.map((aa, i) => (
        <View key={i} style={{ padding: 6, margin: 2, borderRadius: 8, borderWidth: 2,
          backgroundColor: colors.accent, borderColor: other && other[i] !== aa ? '#EF4444' : colors.accent }}>
          <Text style={{ color: colors.text, fontWeight: '700', fontSize: 13 * fs }}>{aa}</Text>
        </View>
      ))}
    </View>
  );

  return (
    <View style={{ backgroundColor: colors.card, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: colors.border }}>
      <Text style={{ color: colors.text, fontSize: 14 * fs }}>Tap any base to change it (A → T → G → C).</Text>
      <Text style={label}>CODING STRAND 5′ → 3′, grouped in codons</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {dna.match(/.{1,3}/g).map((codon, c) => (
          <View key={c} style={{ flexDirection: 'row', marginRight: 8, marginBottom: 6 }}>
            {[...codon].map((b, i) => (
              <TouchableOpacity key={i} onPress={() => change(c * 3 + i)} accessibilityLabel={`Base ${c * 3 + i + 1}: ${b}`}
                style={{ width: 24, height: 34, alignItems: 'center', justifyContent: 'center', borderWidth: 1,
                  borderColor: b !== spec.dna[c * 3 + i] ? '#EF4444' : colors.border }}>
                <Text allowFontScaling={false} style={{ color: colors.text, fontWeight: '700' }}>{b}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {spec.examples.map((e) => (
          <TouchableOpacity key={e.label} onPress={() => setDna(e.dna)}
            style={{ paddingVertical: 8, paddingHorizontal: 12, borderRadius: 16, marginRight: 8, marginBottom: 6, backgroundColor: colors.accent }}>
            <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 13 * fs }}>{e.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={label}>ORIGINAL PROTEIN</Text>
      {chips(protein(spec.dna))}
      <Text style={label}>YOUR PROTEIN</Text>
      {chips(protein(dna), protein(spec.dna))}
      <Text style={{ color: colors.text, fontWeight: '700', fontSize: 14 * fs, marginTop: 8 }}>{effect(spec.dna, dna)}</Text>
    </View>
  );
}
