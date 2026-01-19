import { View, Text } from 'react-native';
import React from 'react';
import Stackscreens from './stack/Stackscreens/Stackscreens';
import AuthStack from './stack/AuthStack/AuthStack';

const RootNavigation = () => {
  return <>{true ? <Stackscreens /> : <AuthStack />}</>;
};

export default RootNavigation;
