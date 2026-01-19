import { View } from 'react-native';
import React from 'react';
import { cardStyles } from './style';

const Circle = ({ left }: { left?: any }) => {
  return <View style={[cardStyles.circleWrapper, { left }]} />;
};

export default Circle;
