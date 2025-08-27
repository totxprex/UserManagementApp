import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import UserListScreen from '../screens/UserListScreen';
import UserDetailScreen from '../screens/UserDetailScreen';
import { User } from '../types';

// src/navigation/AppNavigator.tsx
export type MainStackParamList = {
  UserList: undefined;
  UserDetail: { user: User }; // ← pass the whole user
};

const AuthStack = createNativeStackNavigator();
const MainStack = createNativeStackNavigator<MainStackParamList>();

interface AppNavigatorProps {
  isLoggedIn: boolean;
}

const AppNavigator: React.FC<AppNavigatorProps> = ({ isLoggedIn }) => {
  return isLoggedIn ? (
    <MainStack.Navigator>
      <MainStack.Screen
        name="UserList"
        component={UserListScreen}
        options={{ title: 'Users' }}
      />
      <MainStack.Screen
        name="UserDetail"
        component={UserDetailScreen}
        options={{ title: 'User Details' }}
      />
    </MainStack.Navigator>
  ) : (
    <AuthStack.Navigator>
      <AuthStack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
    </AuthStack.Navigator>
  );
};

export default AppNavigator;
