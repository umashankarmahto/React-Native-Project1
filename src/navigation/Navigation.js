import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import Emergency from '../screens/Emergency';
import Project from '../screens/Project';

const Stack = createNativeStackNavigator();

const Navigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
       initialRouteName="Home"
       screenOptions={{
        headerShown: false
      }}>
      <Stack.Screen
       name="Home"
       component={HomeScreen} 
       />

     <Stack.Screen
       name="profile"
       component={ProfileScreen} 
       />

      <Stack.Screen
       name="emergency"
       component={Emergency} 
       /> 
       <Stack.Screen
       name="project"
       component={Project} 
       /> 
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;