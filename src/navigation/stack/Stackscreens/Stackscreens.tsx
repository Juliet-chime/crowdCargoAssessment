import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MainStackParams } from '../../navigation.type';
import BottomTab from '../../bottomTab/BottomTab';
import { routes } from '../../navigation.constant';
import Withdrawal from '../../../screens/private/withdrawal/Withdrawal';
import Transferconfirmation from '../../../screens/private/transferconfirmation/Transferconfirmation';
import TrackingView from '../../../screens/private/trackkingView/TrackingView';

const Stack = createNativeStackNavigator<MainStackParams>();

const Stackscreens = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Group>
        <Stack.Screen name={routes.DELIVERIES} component={BottomTab} />
        <Stack.Screen name={routes.WITHDRAWAL} component={Withdrawal} />
        <Stack.Screen name={routes.TRACKINGVIEW} component={TrackingView} />

        <Stack.Screen
          name={routes.TRANSACTIONCONFIRMATION}
          component={Transferconfirmation}
          options={{
            presentation: 'transparentModal',
            animation: 'fade',
            headerShown: false,
          }}
        />
      </Stack.Group>
    </Stack.Navigator>
  );
};

export default Stackscreens;
