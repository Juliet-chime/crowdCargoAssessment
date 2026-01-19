import { StyleSheet } from 'react-native';
import { colors } from '../../../constants/colors';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  contentWrapper: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 20,
  },
  iconContainer: {
    alignItems: 'flex-end',
  },
  iconWrapper: {
    width: 38,
    height: 38,
    borderRadius: '100%',
    backgroundColor: colors.closeiconBg,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  title: {
    fontFamily: 'Athletics',
    fontWeight: 700,
    fontSize: 20,
    marginBottom: 10,
  },
  accountSummaryOverview: {
    gap: 8,
    marginTop: 15,
  },
  textArea: {
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    minHeight: 92,
    backgroundColor: colors.textareaBg,
    marginTop: 15,
  },

  checkoutWrapper: {
    gap: 15,
    marginTop: 10,
  },
  notificationWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderRadius: 20,
    backgroundColor: colors.textareaBg,
  },
  notificationText: {
    fontFamily: 'Athletics',
    fontWeight: 700,
    fontSize: 8,
    color: colors.solidLightBlack,
  },
  checkwrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 20,
    marginBottom: 10,
  },
  checkBoxLabel: {
    color: colors.solidBlack,
    fontWeight: 400,
    fontSize: 12,
  },
});
