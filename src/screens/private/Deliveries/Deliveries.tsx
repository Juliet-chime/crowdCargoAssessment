import { View, Text } from 'react-native';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from './style';
import Header from '../../../components/header/Header';
import { faAngleLeft } from '@fortawesome/free-solid-svg-icons';
import { colors } from '../../../constants/colors';
import DeliveriesCard from '../../../components/card/DeliveriesCard';
import { MyTabs } from '../../../navigation/materialTab/DeliveriesTabination';

const Deliveries = () => {
  const { top } = useSafeAreaInsets();
  return (
    <View style={[styles.deliveriesWrapper, { paddingTop: top }]}>
      <View style={styles.deliveriesContainer}>
        <Header
          icon={faAngleLeft}
          title="My Deliveries"
          iconBg={{ backgroundColor: colors.primaryBlue }}
        />
        <View style={styles.deliveriesContentWrapper}>
          <DeliveriesCard />
          <View style={{ flex: 1 }}>
            <MyTabs />
          </View>
        </View>
      </View>
    </View>
  );
};

export default Deliveries;
