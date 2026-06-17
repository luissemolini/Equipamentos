import React from 'react';
import { TouchableOpacity } from 'react-native';
import { NavigationContainer, StackActions } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import LoginScreen from './src/login';
import ListScreen from './src/lista';
import CadastroScreen from './src/cadastro';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName: any;

          if (route.name === 'Equipamentos') {
            iconName = 'list';
          } else if (route.name === 'Cadastrar') {
            iconName = 'add-circle';
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen
        name="Equipamentos"
        component={ListScreen}
        options={({ navigation }) => ({
          title: 'Equipamentos da Escola',
          headerRight: () => (
            <TouchableOpacity
              onPress={() =>
                navigation.dispatch(
                  StackActions.replace('Login')
                )
              }
              style={{ marginRight: 15 }}
            >
              <Ionicons
                name="log-out-outline"
                size={24}
                color="#F44336"
              />
            </TouchableOpacity>
          ),
        })}
      />

      <Tab.Screen
        name="Cadastrar"
        component={ListScreen}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            e.preventDefault();
            navigation.navigate('Cadastro');
          },
        })}
        options={{
          title: 'Cadastro de  Equipamento',
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Home"
          component={HomeTabs}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Cadastro"
          component={CadastroScreen}
          options={{
            presentation: 'modal',
            headerTitle: 'Novo Equipamento',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}