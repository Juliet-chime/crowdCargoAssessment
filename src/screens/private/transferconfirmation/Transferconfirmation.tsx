import { View, Text, Pressable, Image, TextInput } from 'react-native';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faXmarkCircle } from '@fortawesome/free-regular-svg-icons';
import { useNavigation } from '@react-navigation/native';
import CustomInput from '../../../components/input/CustomInput';
import { colors } from '../../../constants/colors';
import TransactionConfirmation from '../../../components/card/TransactionConfirmation';
import { faExclamationCircle } from '@fortawesome/free-solid-svg-icons';
import CustomCheckbox from '../../../components/input/CustomCheckbox';
import PressableBtn from '../../../components/button/PressableBtn';

const Transferconfirmation = () => {
  const { top } = useSafeAreaInsets();
  const navigation = useNavigation();
  const handleGoBack = () => {
    navigation.goBack();
  };
  return (
    <View style={styles.container}>
      <View style={[styles.contentWrapper, { marginTop: top + 70 }]}>
        <View style={styles.iconContainer}>
          <Pressable style={styles.iconWrapper} onPress={handleGoBack}>
            <FontAwesomeIcon icon={faXmarkCircle} size={20} />
          </Pressable>
        </View>
        <View style={styles.imageContainer}>
          <Image
            resizeMode="contain"
            source={require('../../../../assets/image/plane.png')}
            width={90}
            height={90}
          />
          <Text style={styles.title}>Transfer Confirmation</Text>
          <CustomInput
            amount={'NGN 60,560.00'}
            currencySign=""
            inputTextColor={colors.secondaryBlue}
            inputTextSize={24}
            inputTextWeight={800}
            label="Amount:"
          />
        </View>
        <View style={styles.accountSummaryOverview}>
          <TransactionConfirmation title="Transfer to" value="0123456789" />
          <TransactionConfirmation title="Bank" value="Guaranty Trust Bank" />
          <TransactionConfirmation
            title="Account Name"
            value="Bakare Sofia Adeola"
            icon={true}
          />
          <TransactionConfirmation title="Bank Charge" value="NGN 50" />
        </View>
        <View>
          <TextInput
            style={styles.textArea}
            placeholder="Description"
            multiline
            numberOfLines={5}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.checkwrapper}>
          <CustomCheckbox />
          <Text style={styles.checkBoxLabel}>Save as Beneficiary</Text>
        </View>

        <View style={styles.checkoutWrapper}>
          <View style={styles.notificationWrapper}>
            <FontAwesomeIcon icon={faExclamationCircle} />
            <Text style={styles.notificationText}>
              Please double check and confirm the recipient details before
              authorization
            </Text>
          </View>
          <PressableBtn btnText="Continue" />
        </View>
      </View>
    </View>
  );
};

export default Transferconfirmation;
