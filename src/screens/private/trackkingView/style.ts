import { StyleSheet } from 'react-native';
import { colors } from '../../../constants/colors';

export const trackingViewStyle = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentWrapper: {
    flex: 1,
  },
  contentTrackerWrapper: {
    height: 250,
    paddingVertical: 20,
    paddingHorizontal: 30,
  },
  addressWrapper: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 4,
    backgroundColor: colors.white,
  },
  addressContentWrapper: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 4,
    backgroundColor: colors.lighterBlue,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  addressText: {
    color: colors.solidBlack,
    fontWeight: 500,
    fontSize: 12,
    fontFamily: 'Athletics',
  },
  contentOverViewWrapper: {
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    backgroundColor: colors.white,
    flex: 1,
    paddingVertical: 20,
    paddingHorizontal: 30,
  },
  lineIndicatorWrapper: {
    alignItems: 'center',
  },
  lineIndicator: {
    width: 72,
    height: 5,
    borderRadius: 20,
    backgroundColor: colors.indicatorAsh,
  },
  runningIndicatorSection: {
    marginTop: 40,
  },
  viewingRequestWrapper: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    flexDirection: 'row',
    paddingBottom: 20,
    gap: 10,
  },
  circleWrapper: {
    flexDirection: 'row',
    position: 'relative',
  },
  viewingText: {
    color: colors.solidBlack,
    fontWeight: 400,
    fontSize: 12,
    fontFamily: 'Athletics',
    fontStyle: 'italic',
  },
  runningContentWrapper: {
    borderRadius: 10,
    backgroundColor: colors.lighterBlue,
    padding: 20,
  },
  emptyBlock: {
    borderRadius: 10,
    backgroundColor: colors.emptycardBg,
    height: 102,
  },
  runningTextWrapper: {
    alignItems: 'center',
    gap: 5,
    marginTop: 20,
  },
  title: {
    color: colors.solidBlack,
    fontWeight: 700,
    fontSize: 16,
    fontFamily: 'Athletics',
  },
  waitingText: {
    color: colors.solidLightBlack,
    fontWeight: 400,
    fontSize: 12,
    fontStyle: 'italic',
    fontFamily: 'Athletics',
  },
  pickUpContainer: {
    marginTop: 20,
    gap: 20,
  },
  pickupText: {
    color: colors.solidLightBlack,
    fontWeight: 400,
    fontSize: 12,
    fontFamily: 'Athletics',
  },
  pickUpWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locationWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  iconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: colors.lighterBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationText: {
    color: colors.solidBlack,
    fontWeight: 500,
    fontSize: 15,
    fontFamily: 'Athletics',
  },
  amountWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 7,
    backgroundColor: colors.textareaBg,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  currencyWrapper: {
    width: 16,
    height: 16,
    backgroundColor: colors.white,
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  currencyText: {
    color: colors.solidLightBlack,
    fontSize: 14,
    fontWeight: 700,
  },
  amountText: {
    color: colors.solidBlack,
    fontWeight: 700,
    fontSize: 20,
    fontFamily: 'Athletics',
  },
  btnWrapper: {
    marginTop: 40,
  },
});
