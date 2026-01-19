import { Text, Pressable } from 'react-native';
import React from 'react';
import { styles } from './style';
import { colors } from '../../constants/colors';

const PressableBtn = ({
  bg = colors.secondaryBlue,
  color = colors.white,
  btnText,
  onPress,
}: {
  bg?: string;
  color?: string;
  btnText?: string;
  onPress?: () => void;
}) => {
  return (
    <Pressable
      style={[styles.btnWrapper, { backgroundColor: bg }]}
      onPress={onPress}
    >
      <Text style={[styles.btnText, { color }]}>{btnText}</Text>
    </Pressable>
  );
};

export default PressableBtn;
