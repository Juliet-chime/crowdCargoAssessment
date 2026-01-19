import { StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

export const styles = StyleSheet.create({
  tabStyle: {
    backgroundColor: colors.primaryBlue,
    paddingVertical: 10,
  },
  tabLabelWrapper: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
  },
  tabTitle: {
    fontWeight: 500,
    fontSize: 12,
    fontFamily: 'Chillax',
    color: colors.challengeText,
  },
  tabTitleFocused: {
    color: colors.primaryBlue,
  },
  valueWrapper: {
    width: 12,
    height: 12,
    borderRadius: 100,
    color: colors.white,
    backgroundColor: colors.challengeText,
    alignItems: 'center',
    justifyContent: 'center',
  },
  valueWrapperActive: {
    backgroundColor: colors.primaryBlue,
  },
  valueText: {
    fontWeight: 500,
    fontSize: 8,
    fontFamily: 'Poppins',
    color: 'white',
  },
  valueTextActive: {
    color: colors.white,
  },
});
