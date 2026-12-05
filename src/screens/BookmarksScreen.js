import React from 'react';
import { FlatList, Text } from 'react-native';
import { findTopic } from '../data/subjects';
import TopicRow from '../components/TopicRow';
import { useBookmarks } from '../storage';
import { useTheme } from '../theme';

export default function BookmarksScreen({ navigation }) {
  const { colors } = useTheme();
  const { ids } = useBookmarks();
  const topics = ids.map(findTopic).filter(Boolean);
  return (
    <FlatList
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: 16 }}
      data={topics}
      keyExtractor={(t) => t.id}
      ListEmptyComponent={<Text style={{ color: colors.sub }}>No bookmarks yet. Tap ☆ on any topic.</Text>}
      renderItem={({ item }) => (
        <TopicRow topic={item} onPress={() => navigation.navigate('Topic', { topicId: item.id })} />
      )}
    />
  );
}