import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

export const style = StyleSheet.create({
  bottomTextStyle: {
    color: colors.tabColor,
    fontWeight: 500,
    fontSize: 16,
    fontFamily: 'Poppins',
    paddingBottom:5
  },
  bottomTextFocusedStyle: {
    color: colors.white,
    borderBottomWidth: 3,
    borderBottomColor: colors.tabFocusedGreen,
  },
});
