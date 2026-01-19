import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { styles } from './style';
import { colors } from '../../constants/colors';
import { fontweight } from '../type';

const CustomInput = ({
  amount,
  onChangeText,
  currencySign = '₦',
  inputTextColor = colors.white,
  inputTextWeight = 900,
  inputTextSize = 40,
  label,
}: {
  amount?: string;
  onChangeText?: (e: string) => void;
  currencySign?: string;
  inputTextColor?: string;
  inputTextWeight?: fontweight;
  inputTextSize?: number;
  label?: string;
}) => {
  return (
    <View style={styles.inputContainer}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={styles.inputWrapper}>
        {currencySign ? (
          <Text style={styles.nairaSign}>{currencySign}</Text>
        ) : null}
        <TextInput
          style={[
            styles.textInput,
            {
              color: inputTextColor,
              fontSize: inputTextSize,
              fontWeight: inputTextWeight,
            },
          ]}
          value={amount}
          onChangeText={onChangeText}
        />
      </View>
    </View>
  );
};

export default CustomInput;
