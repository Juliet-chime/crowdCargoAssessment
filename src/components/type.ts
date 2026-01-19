import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { ImageSourcePropType, TextProps, ViewStyle } from 'react-native';

export type fontweight =
  | 'normal'
  | 'bold'
  | '100'
  | '200'
  | '300'
  | '400'
  | '500'
  | '600'
  | '700'
  | '800'
  | '900'
  | 100
  | 200
  | 300
  | 400
  | 500
  | 600
  | 700
  | 800
  | 900
  | 'ultralight'
  | 'thin'
  | 'light'
  | 'medium';

export interface HeaderProps {
  icon?: IconDefinition;
  title?: string;
  iconBg?: ViewStyle;
  iconColor?: string;
  textColor?: string;
  source?: ImageSourcePropType;
  weight?: fontweight;
  onPress?: () => void;
}
