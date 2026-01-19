import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import TabinationContent from './TabinationContent';
import { colors } from '../../constants/colors';
import TabLabel from './TabLabel';

const Tab = createMaterialTopTabNavigator();

export function MyTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Completed"
      screenOptions={{
        tabBarStyle: {
          backgroundColor: 'transparent',
          borderBottomWidth: 1,
          borderBottomColor: '#E5E5E5CC',
        },
        tabBarIndicatorStyle: { backgroundColor: colors.primaryBlue },
        sceneStyle: { backgroundColor: 'transparent', marginTop: 20 },
      }}
    >
      <Tab.Screen
        name="Active"
        component={TabinationContent}
        options={{
          tabBarLabel: ({ focused }) => {
            return <TabLabel title="Active" focused={focused} />;
          },
        }}
      />
      <Tab.Screen
        name="Completed"
        component={TabinationContent}
        options={{
          tabBarLabel: ({ focused }) => {
            return <TabLabel title="Completed" value="2" focused={focused} />;
          },
        }}
      />
    </Tab.Navigator>
  );
}
