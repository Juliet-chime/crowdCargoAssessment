import { View, Text } from 'react-native';
import React from 'react';
import { transactionList, transactionListProps } from '../../constants/data';
import { transactionCardStyle } from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import { colors } from '../../constants/colors';

const TransactionCard = ({
  item,
  index,
}: {
  item: transactionListProps;
  index?: number;
}) => {
  const isDivisibleByTwo = (index ?? 0) % 2;
  return (
    <View
      style={[
        transactionCardStyle.transactionCardWrapper,
        transactionList.length !== (index ?? 0) + 1
          ? transactionCardStyle.transactionCardWrapperWithBorder
          : {},
      ]}
    >
      <View
        style={[
          transactionCardStyle.imgWrapper,
          !isDivisibleByTwo
            ? {
                backgroundColor: colors.lightGreen,
              }
            : { backgroundColor: colors.lightAsh },
        ]}
      >
        <FontAwesomeIcon
          icon={faUser}
          size={14}
          color={!isDivisibleByTwo ? colors.userGreen : colors.userAsh}
        />
      </View>
      <View style={transactionCardStyle.textWrapper}>
        <Text style={transactionCardStyle.nameStyle}>{item.name}</Text>
        <Text style={transactionCardStyle.accountNumberStyle}>
          {item.accountNumber} - {item.bankName}
        </Text>
      </View>
    </View>
  );
};

export default TransactionCard;
