import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { styles } from './style';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from '../../../components/header/Header';
import { faAngleLeft, faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import { colors } from '../../../constants/colors';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { transactionList } from '../../../constants/data';
import TransactionCard from '../../../components/card/TransactionCard';
import TransactionListHeader from '../../../components/card/TransactionListHeader';
import WithdrawCard from './WithdrawCard';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { routes } from '../../../navigation/navigation.constant';
import CustomInput from '../../../components/input/CustomInput';

const Withdrawal = () => {
  const { top } = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp<any>>();
  const [amount, setAmount] = useState('1,500,000.00');

  const handlePress = () => {
    navigation.navigate(routes.TRANSACTIONCONFIRMATION);
  };
  return (
    <View style={styles.container}>
      <View style={[styles.headerView, { paddingTop: top }]}>
        <Header
          icon={faAngleLeft}
          title="Withdraw/Send"
          iconBg={{ backgroundColor: colors.secondaryBlue }}
          textColor={colors.white}
          source={require('../../../../assets/image/nairaimg.png')}
          weight={800}
          onPress={() => navigation.navigate(routes.DELIVERIES)}
        />

        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Enter Amount</Text>
          <CustomInput
            amount={amount}
            onChangeText={e => {
              setAmount(e);
            }}
          />
        </View>

        <View style={styles.balanceWrapper}>
          <Text style={styles.balanceStyle}>
            <Text style={styles.balanceTitleStyle}>Available Balance </Text>
            ₦1,500,000.00
          </Text>
        </View>
      </View>

      <View style={styles.contentView}>
        <View style={styles.accountInformationWrapper}>
          <WithdrawCard
            title="Account Number"
            value="01234567890"
            dropdown={true}
          />

          <View>
            <WithdrawCard title="Bank" value="GT Bank" />
            <View style={styles.bankNameDetailWrapper}>
              <FontAwesomeIcon
                icon={faCheckCircle}
                size={12}
                color={colors.userGreen}
              />
              <Text style={styles.bankNameDetailText}>
                Sandra Adeola Bassey
              </Text>
            </View>
          </View>
          <TouchableOpacity style={styles.nextBtn} onPress={handlePress}>
            <Text style={styles.nextText}>Next</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.transactionWrapper}>
          <FlatList
            data={transactionList}
            ListHeaderComponent={() => <TransactionListHeader />}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => {
              return <TransactionCard item={item} index={index} />;
            }}
          />
        </View>
      </View>
    </View>
  );
};

export default Withdrawal;
