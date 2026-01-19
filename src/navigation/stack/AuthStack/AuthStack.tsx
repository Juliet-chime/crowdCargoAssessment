import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStackParams } from '../../navigation.type';
import Signup from '../../../screens/auth/signup/Signup';
import Login from '../../../screens/auth/login/Login';
import { routes } from '../../navigation.constant';

const Stack = createNativeStackNavigator<AuthStackParams>();
const AuthStack = () => {
  return (
    <Stack.Navigator
      initialRouteName={routes.LOGIN}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name={routes.SIGNUP} component={Signup} />
      <Stack.Screen name={routes.LOGIN} component={Login} />
    </Stack.Navigator>
  );
};

export default AuthStack;
