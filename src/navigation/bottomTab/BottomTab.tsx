import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { TabNavigationParams } from '../navigation.type';
import Deliveries from '../../screens/private/Deliveries/Deliveries';
import { routes } from '../navigation.constant';
import { styles } from '../style';
import Cancel from '../../screens/private/Cancel/Cancel';
import Hours from '../../screens/private/Hours/Hours';
import BottomText from './BottomText';

const Tab = createBottomTabNavigator<TabNavigationParams>();
const BottomTab = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: [styles.tabStyle],
        tabBarIcon: () => null,
      }}
    >
      <Tab.Screen
        name={routes.DELIVERIESTAB}
        component={Deliveries}
        options={{
          tabBarLabel: ({ focused }) => {
            return <BottomText label="DELIVERIES" focused={focused} />;
          },
        }}
      />

      <Tab.Screen
        name={routes.CANCEL}
        component={Cancel}
        options={{
          tabBarLabel: ({ focused }) => {
            return <BottomText label="HOURS" focused={focused} />;
          },
        }}
      />
      <Tab.Screen
        name={routes.HOURS}
        component={Hours}
        options={{
          tabBarLabel: ({ focused }) => {
            return <BottomText label="CANCELS" focused={focused} />;
          },
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTab;
