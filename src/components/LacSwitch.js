import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme';

// Choose the sugars present and see what the lac operon does.
export default function LacSwitch() {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const [lactose, setLactose] = useState(false);
  const [glucose, setGlucose] = useState(true);
  const level = !lactose ? 'OFF (only a trace)' : glucose ? 'LOW' : 'HIGH';

  const toggle = (name, on, set) => (
    <TouchableOpacity onPress={() => set(!on)} accessibilityRole="switch" accessibilityState={{ checked: on }}
      style={{ flex: 1, margin: 4, padding: 12, borderRadius: 10, borderWidth: 2, alignItems: 'center',
        borderColor: on ? colors.primary : colors.border, backgroundColor: on ? colors.accent : 'transparent' }}>
      <Text style={{ color: colors.text, fontWeight: '700', fontSize: 14 * fs }}>{name}: {on ? 'present' : 'absent'}</Text>
    </TouchableOpacity>
  );
  const rows = [
    ['Repressor', lactose ? 'Allolactose binds it, so it leaves the operator.' : 'Sits on the operator and hinders transcription.'],
    ['cAMP and CAP', glucose ? 'cAMP is low, so CAP does not help.' : 'cAMP is high; cAMP-CAP helps RNA polymerase bind.'],
    ['lacZ, lacY, lacA', level],
  ];

  return (
    <View style={{ backgroundColor: colors.card, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: colors.border }}>
      <View style={{ flexDirection: 'row' }}>
        {toggle('Lactose', lactose, setLactose)}
        {toggle('Glucose', glucose, setGlucose)}
      </View>
      {rows.map(([name, text]) => (
        <View key={name} style={{ marginTop: 10 }}>
          <Text style={{ color: colors.sub, fontSize: 12 * fs, fontWeight: '700' }}>{name}</Text>
          <Text style={{ color: colors.text, fontSize: 14.5 * fs, lineHeight: 21 * fs }}>{text}</Text>
        </View>
      ))}
    </View>
  );
}
