import { View, Text, TextInput } from 'react-native';
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { transactionCardStyle } from './style';
import { colors } from '../../constants/colors';

const TransactionListHeader = () => {
  return (
    <View style={transactionCardStyle.transactionListWrapper}>
      <Text style={transactionCardStyle.headerTextStyle}>
        Recent Transactions
      </Text>
      <View style={transactionCardStyle.inputWrapper}>
        <FontAwesomeIcon
          icon={faSearch}
          size={14}
          color={colors.solidLightBlack}
        />
        <TextInput style={transactionCardStyle.inputStyle} />
      </View>
    </View>
  );
};

export default TransactionListHeader;
