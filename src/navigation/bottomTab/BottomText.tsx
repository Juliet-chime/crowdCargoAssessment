import { View, Text } from 'react-native';
import React from 'react';
import { style } from './style';

interface BottomTextProps {
  focused?: boolean;
  label?: string;
}
const BottomText = ({ focused, label }: BottomTextProps) => {
  return (
    <Text
      style={[
        style.bottomTextStyle,
        focused ? style.bottomTextFocusedStyle : {},
      ]}
    >
      {label}
    </Text>
  );
};

export default BottomText;
