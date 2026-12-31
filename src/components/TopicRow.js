import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme';
import Icon from './Icon';
import { card } from './ui';

export default function TopicRow({ topic, onPress, subtitle, number, opened }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const exam = !!topic.exam;
  return (
    <TouchableOpacity onPress={onPress}
      style={[card(colors), { flexDirection: 'row', alignItems: 'center', marginBottom: 10 }, exam && { borderColor: colors.primary }]}>
      {number !== undefined && (
        <View style={{ width: 34, height: 34, borderRadius: 6, marginRight: 12, borderWidth: 1, borderColor: colors.primary, alignItems: 'center', justifyContent: 'center',
          backgroundColor: opened ? colors.primary : colors.accent }}>
          {opened
            ? <Icon name="check" size={18} color={colors.onPrimary} />
            : <Text allowFontScaling={false} style={{ color: colors.primary, fontWeight: '800', fontFamily: colors.mono, fontSize: 13 }}>{exam ? '✎' : String(number).padStart(2, '0')}</Text>}
        </View>
      )}
      <View style={{ flex: 1 }}>
        <Text style={{ color: colors.text, fontWeight: '700', fontSize: 16 * fs }}>{topic.title}</Text>
        <Text style={{ color: colors.sub, marginTop: 3, fontSize: 13 * fs, lineHeight: 18 * fs }}>{subtitle || topic.summary}</Text>
      </View>
    </TouchableOpacity>
  );
}
