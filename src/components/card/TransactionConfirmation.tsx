import { View, Text } from 'react-native';
import React from 'react';
import { transactionCardStyle } from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import { colors } from '../../constants/colors';

const TransactionConfirmation = ({
  title,
  value,
  icon,
}: {
  title?: string;
  value?: string;
  icon?: boolean;
}) => {
  return (
    <View style={transactionCardStyle.trxConfirmationCard}>
      <Text style={transactionCardStyle.titleStyle}>{title}</Text>
      <View style={transactionCardStyle.textIconWrapper}>
        <Text style={transactionCardStyle.valueStyle}>{value}</Text>
        {icon ? (
          <FontAwesomeIcon icon={faCheckCircle} color={colors.userGreen} />
        ) : null}
      </View>
    </View>
  );
};

export default TransactionConfirmation;
