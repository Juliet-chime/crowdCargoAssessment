import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

export const cardStyles = StyleSheet.create({
  cardWrapper: {
    height: 167,
    borderRadius: 5,
    backgroundColor: colors.lightBlue,
    padding: 20,
  },
  bonusWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bonusTextWrapper: {
    gap: 5,
  },
  bonusText: {
    fontFamily: 'Poppins',
    fontWeight: 600,
    fontSize: 14,
    color: colors.primaryBlue,
  },
  completedText: {
    fontFamily: 'Poppins',
    fontWeight: 400,
    fontSize: 9,
    color: colors.challengeText,
  },
  rewardWWrapper: {
    width: 87,
    backgroundColor: '#100A2C1A',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 7,
    height: 20,
    paddingVertical: 4,
    borderRadius: 23,
  },
  rewardtext: {
    fontFamily: 'Poppins',
    fontWeight: 600,
    fontSize: 9,
    color: colors.primaryBlue,
  },

  cargoDisplayWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeLeftContainer: {
    gap: 10,
    alignSelf: 'flex-end',
  },
  imageWrapper: {
    alignSelf: 'flex-end',
  },
  timeLeftWrapper: {
    width: 105,
    height: 20,
    borderRadius: 50,
    backgroundColor: colors.primaryBlue,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeLeftStyle: {
    color: colors.white,
    fontFamily: 'Chillax',
    fontWeight: 500,
    fontSize: 8,
  },
  progressText: {
    color: colors.primaryBlue,
    fontFamily: 'Poppins',
    fontWeight: 500,
    fontSize: 8,
  },

  progressValueText: {
    color: '#100A2C80',
  },
  deliveryContainerWrapper: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#F2F3F5',
    backgroundColor: colors.white,
    marginBottom: 20,
    padding: 15,
    gap: 15,
  },
  packageContentWrapper: {
    paddingVertical: 9,
    paddingHorizontal: 18,
    backgroundColor: colors.lightBlue,
    borderRadius: 8,
    flexDirection: 'row',
    position: 'relative',
  },
  packageIdWrapper: {
    gap: 5,
  },
  packageIdText: {
    fontFamily: 'Chillax',
    fontWeight: 600,
    fontSize: 11,
    color: colors.primaryBlue,
  },
  packageDeliveryTextWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  packageIdDelivery: {
    fontFamily: 'Chillax',
    fontWeight: 500,
    fontSize: 10,
    color: colors.challengeText,
    display: 'flex',
    alignItems: 'center',
  },
  packageDateWrapper: {
    flexDirection: 'row',
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingVertical: 4,
    paddingHorizontal: 7,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    borderBottomLeftRadius: 6,
    backgroundColor: colors.primaryBlue,
    position: 'absolute',
    right: 0,
    top: 0,
  },
  packageDateTextStyle: {
    fontFamily: 'Poppins',
    fontWeight: 400,
    fontSize: 6,
    color: colors.white,
  },
  packageTrackingWrapper: {
    gap: 0,
  },
  packageTrackingLocationWrapper: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  trackingDivider: {
    width: 2,
    height: 50,
    backgroundColor: colors.primaryBlue,
    marginLeft: 40,
  },
  trackingTimeStyle: {
    fontFamily: 'Poppins',
    fontWeight: 400,
    fontSize: 12,
    color: colors.challengeText,
  },
  trackingLocationText: {
    fontFamily: 'Poppins',
    fontWeight: 400,
    fontSize: 12,
    color: colors.challengeText,
  },
  cargoDeliveryPriceWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cargoText: {
    fontFamily: 'Chillax',
    fontWeight: 500,
    fontSize: 12,
    color: colors.challengeText,
  },
  cargoNameText: {
    color: colors.primaryBlue,
  },
  priceText: {
    color: colors.primaryBlue,
    fontFamily: 'Chillax',
    fontWeight: 600,
    fontSize: 14,
  },
  circleWrapper: {
    width: 22,
    height: 22,
    borderRadius: '100%',
    backgroundColor: colors.emptycardBg,
    borderWidth: 1,
    borderColor: colors.white,
    position: 'relative',
  },
});

export const transactionCardStyle = StyleSheet.create({
  transactionCardWrapper: {
    flexDirection: 'row',
    paddingVertical: 15,
    gap: 15,
  },

  transactionCardWrapperWithBorder: {
    borderBottomWidth: 0.5,
    borderBottomColor: colors.transactionBorderAsh,
    gap: 15,
  },
  imgWrapper: {
    height: 32,
    width: 32,
    borderRadius: '100%',
    backgroundColor: 'red',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrapper: {
    gap: 3,
  },
  nameStyle: {
    fontSize: 16,
    fontWeight: 500,
    fontFamily: 'Athletics',
    color: colors.solidBlack,
  },
  accountNumberStyle: {
    fontSize: 12,
    fontWeight: 400,
    fontFamily: 'Athletics',
    color: colors.solidLightBlack,
  },
  //transactionlist
  transactionListWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: colors.transactionBorderAsh,
    paddingBottom: 10,
  },
  headerTextStyle: {
    fontSize: 12,
    fontWeight: 700,
    fontFamily: 'Athletics',
    color: colors.solidBlack,
    flex: 2,
  },
  inputWrapper: {
    backgroundColor: colors.inputWrapperAsh,
    alignItems: 'center',
    gap: 5,
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 10,
    flex: 1,
    borderRadius: 10,
  },
  inputStyle: {
    flex: 1,
    color: 'black',
  },

  // transaction confirmation card
  trxConfirmationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    borderRadius: 6,
    backgroundColor: colors.inputWrapperAsh,
  },
  titleStyle: {
    fontFamily: 'Athletics',
    fontWeight: 500,
    fontSize: 12,
    color: colors.solidAsh,
  },

  valueStyle: {
    fontFamily: 'Athletics',
    fontWeight: 700,
    fontSize: 16,
    color: colors.solidBlack,
  },
  textIconWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
