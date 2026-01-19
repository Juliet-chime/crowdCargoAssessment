import { View, Text, Pressable } from 'react-native';
import React, { ReactNode, useState } from 'react';
import { styles } from './style';
import { transactionList, transactionListProps } from '../../../constants/data';

const WithdrawCard = ({
  title,
  value,
  dropdown,
  children,
}: {
  title?: string;
  value?: string;
  dropdown?: boolean;
  children?: ReactNode;
}) => {
  const [open, setOpen] = useState(false);
  const [selectedBank, setSelectedBank] = useState<transactionListProps>({});
  return (
    <View style={styles.withdrawCardWrapper}>
      <View style={styles.textWrapper}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.value}>{value}</Text>
        {children}
      </View>
      {dropdown ? (
        <View>
          <Pressable onPress={() => setOpen(prev => !prev)}>
            <Text style={styles.dropDownWrapper}>
              {selectedBank?.name ?? 'Select Beneficiary'}
            </Text>
          </Pressable>
        </View>
      ) : null}

      {dropdown && open ? (
        <View style={styles.dropdown}>
          {transactionList.slice(0, 2).map(bank => (
            <Pressable
              key={bank?.index}
              style={styles.option}
              onPress={() => {
                setSelectedBank(bank);
                setOpen(false);
              }}
            >
              <View style={styles.beneficiaryimgWrapper} />
              <View>
                <Text style={styles.bankNameStyle}>{bank.name}</Text>
                <Text style={styles.bankNumberStyle}>
                  {bank.accountNumber} - {bank.bankName}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );
};

export default WithdrawCard;
