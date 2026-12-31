import React from 'react';
import { View, TouchableOpacity } from 'react-native';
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
import Icon from './src/components/Icon';
import ProfileScreen from './src/screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const HOME_ICONS = [['search', 'Search'], ['book', 'Glossary'], ['bookmark', 'Bookmarks'], ['user', 'Profile']];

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
      <Stack.Navigator screenOptions={{
        headerStyle: { backgroundColor: colors.bg },
        headerShadowVisible: false,
        headerTintColor: colors.text,
        headerTitleStyle: { fontFamily: colors.mono, fontWeight: '700', fontSize: 15, color: colors.text },
      }}>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={({ navigation }) => ({
            title: 'BIOTECH//NOTES',
            headerRight: () => (
              <View style={{ flexDirection: 'row', gap: 18 }}>
                {HOME_ICONS.map(([icon, screen]) => (
                  <TouchableOpacity key={screen} onPress={() => navigation.navigate(screen)} hitSlop={8} accessibilityLabel={screen}>
                    <Icon name={icon} size={23} color={colors.text} />
                  </TouchableOpacity>
                ))}
              </View>
            ),
          })}
        />
        <Stack.Screen name="Subject" component={SubjectScreen} options={({ route }) => ({ title: route.params.title })} />
        <Stack.Screen name="Topic" component={TopicScreen} />
        <Stack.Screen name="Search" component={SearchScreen} />
        <Stack.Screen name="Glossary" component={GlossaryScreen} options={{ title: 'Glossary' }} />
        <Stack.Screen name="Bookmarks" component={BookmarksScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'My progress' }} />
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