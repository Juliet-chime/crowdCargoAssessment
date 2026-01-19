import { View, Text, Image, Pressable } from 'react-native';
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { HeaderProps } from '../type';
import { headerStyles } from './style';
import { colors } from '../../constants/colors';

const Header = ({
  title,
  icon,
  iconBg,
  iconColor = colors.white,
  textColor,
  source,
  weight = 600,
  onPress,
}: HeaderProps) => {
  return (
    <View style={headerStyles.headerContainer}>
      <View style={headerStyles.headerWrapper}>
        {icon && (
          <Pressable
            onPress={onPress}
            style={[headerStyles.iconWrapper, iconBg]}
          >
            <FontAwesomeIcon icon={icon} color={iconColor} size={18} />
          </Pressable>
        )}
        <Text
          style={[
            headerStyles.textStyle,
            { color: textColor || colors.brandBlack, fontWeight: weight },
          ]}
        >
          {title}
        </Text>
      </View>
      {source ? (
        <View style={headerStyles.imageWrapper}>
          <Image source={source} />
        </View>
      ) : null}
    </View>
  );
};

export default Header;
