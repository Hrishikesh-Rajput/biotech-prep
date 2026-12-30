import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider, useTheme } from './src/theme';
import { GlossaryProvider } from './src/components/GlossaryText';
import HomeScreen from './src/screens/HomeScreen';
import SubjectScreen from './src/screens/SubjectScreen';
import TopicScreen from './src/screens/TopicScreen';
import SearchScreen from './src/screens/SearchScreen';
import BookmarksScreen from './src/screens/BookmarksScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import GlossaryScreen from './src/screens/GlossaryScreen';

const Stack = createNativeStackNavigator();

function Root() {
  const { colors, isDark } = useTheme();
  const base = isDark ? DarkTheme : DefaultTheme;
  const navTheme = {
    ...base,
    colors: { ...base.colors, background: colors.bg, card: colors.card, text: colors.text, primary: colors.primary, border: colors.border },
  };
  return (
    <NavigationContainer theme={navTheme}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={({ navigation }) => ({
            title: 'Biotech Notes',
            headerRight: () => (
              <View style={{ flexDirection: 'row', gap: 14 }}>
                <TouchableOpacity onPress={() => navigation.navigate('Search')}><Text style={{ fontSize: 20 }}>🔍</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Glossary')}><Text style={{ fontSize: 20 }}>📖</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Bookmarks')}><Text style={{ fontSize: 20 }}>🔖</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Settings')}><Text style={{ fontSize: 20 }}>⚙️</Text></TouchableOpacity>
              </View>
            ),
          })}
        />
        <Stack.Screen name="Subject" component={SubjectScreen} options={({ route }) => ({ title: route.params.title })} />
        <Stack.Screen name="Topic" component={TopicScreen} />
        <Stack.Screen name="Search" component={SearchScreen} />
        <Stack.Screen name="Glossary" component={GlossaryScreen} options={{ title: 'Glossary' }} />
        <Stack.Screen name="Bookmarks" component={BookmarksScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <GlossaryProvider>
          <Root />
        </GlossaryProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}