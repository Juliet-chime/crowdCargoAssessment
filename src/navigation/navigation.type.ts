import { NavigatorScreenParams } from '@react-navigation/native';
import { routes } from './navigation.constant';

export type AuthStackParams = {
  [routes.SIGNUP]: undefined;
  [routes.LOGIN]: undefined;
};

export type MainStackParams = {
  [routes.DELIVERIES]: NavigatorScreenParams<TabNavigationParams>;
  [routes.WITHDRAWAL]: undefined;
};

export type TabNavigationParams = {
  [routes.DELIVERIES]: undefined;
  [routes.HOURS]: undefined;
  [routes.CANCEL]: undefined;
};
