import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

export const styles = StyleSheet.create({
  inputContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 50,
    width: '100%',
    backgroundColor: colors.inputBg,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  textInput: {
    flex: 1,
    textAlign: 'center',
  },
  nairaSign: {
    fontSize: 18,
    color: colors.secondaryBlue,
    fontWeight: 900,
  },
  label: {
    fontSize: 10,
    color: colors.solidLightBlack,
    fontWeight: 400,
  },
  checkBoxContainer: {
    width: 20,
    height: 20,
    borderWidth: 0.6,
    borderColor: colors.solidBlack,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },
  checkBoxInner: {
    width: 12,
    height: 12,
    backgroundColor: colors.secondaryBlue,
  },
});
