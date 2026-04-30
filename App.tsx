

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AnimeCategory from './screens/AnimeCategory';
import AnimeDetailPage from './screens/AnimeDetailPage';
import AnimeGenres from './screens/AnimeGenres';
import EpisodePage from './screens/Episode';
import Homepage from './screens/Homepage';
import SearchResult from './screens/SearchResult';
import Navbar from './src/components/Navbar';

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }: any) {
  return (
    //  <SafeAreaView style={{ flex: 1 }}>
    // <View style={{ flex: 1, backgroundColor: '#000' }}>
    //   <Navbar />
    //   <Homepage />
    // </View>
    // </SafeAreaView>
   
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <Navbar />
      <Homepage />
    </View>
  
  );
}

function DetailsScreen({ navigation }: any) {
  return (
     
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <Navbar />
      <AnimeDetailPage />
    </View>
   
  );
}

function EpisodeScreen() {
  return (
     
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <Navbar />
      <Text>Episode Screen</Text>
      <EpisodePage />
    </View>
    
  );
}

function AnimeGenresScreen() {
  return (
    
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <Navbar />
      <AnimeGenres />
    </View>
  
  );
}

function AnimeCategoryScreen() {
  return (
    
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <Navbar />
      <AnimeCategory />
    </View>
    
  );
}

function SearchResultScreen() {
  return (
     
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <Navbar />
      <SearchResult />
    </View>
  
  );
}

export default function App() {
  return (
      <SafeAreaProvider>
    
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="category" component={AnimeCategoryScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Genres" component={AnimeGenresScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Episode" component={EpisodeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Details" component={DetailsScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Search" component={SearchResultScreen} options={{ headerShown: false }} />

      </Stack.Navigator>
    </NavigationContainer>

    </SafeAreaProvider>
  );
}