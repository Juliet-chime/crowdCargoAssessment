import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { packageTrackingListProps } from '../../constants/data';
import { cardStyles } from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import {
  faArrowRight,
  faCaretDown,
  faCircle,
} from '@fortawesome/free-solid-svg-icons';
import { faCalendarAlt } from '@fortawesome/free-regular-svg-icons';
import { colors } from '../../constants/colors';
import ProgressSteps from '../stepProgress/StepProgress';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { routes } from '../../navigation/navigation.constant';

const DeliveryTrackerCard = ({ item }: { item?: packageTrackingListProps }) => {
  const navigation = useNavigation<NavigationProp<any>>();
  const onPress = () => {
    navigation.navigate(routes.TRACKINGVIEW);
  };
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={cardStyles.deliveryContainerWrapper}>
        <View style={cardStyles.packageContentWrapper}>
          <View style={cardStyles.packageIdWrapper}>
            <Text style={cardStyles.packageIdText}>Package ID: {item?.id}</Text>
            <View style={cardStyles.packageDeliveryTextWrapper}>
              <Text style={cardStyles.packageIdDelivery}>Delivery</Text>
              <FontAwesomeIcon
                icon={faArrowRight}
                size={14}
                color={colors.challengeText}
              />
            </View>
          </View>
          <View style={cardStyles.packageDateWrapper}>
            <FontAwesomeIcon
              icon={faCalendarAlt}
              size={8}
              color={colors.white}
            />
            <Text style={cardStyles.packageDateTextStyle}> {item?.date}</Text>
          </View>
        </View>

        <View style={cardStyles.packageTrackingWrapper}>
          <View style={cardStyles.packageTrackingLocationWrapper}>
            <Text style={cardStyles.trackingTimeStyle}>
              {item?.trackingTime}
            </Text>
            <FontAwesomeIcon
              icon={faCircle}
              size={11}
              color={colors.tabFocusedGreen}
            />
            <Text style={cardStyles.trackingLocationText}>
              {item?.trackingLocation}
            </Text>
          </View>
          <View style={cardStyles.trackingDivider} />
          <View style={cardStyles.packageTrackingLocationWrapper}>
            <Text style={cardStyles.trackingTimeStyle}>
              {item?.destinationTime}
            </Text>
            <FontAwesomeIcon
              icon={faCaretDown}
              size={15}
              color={colors.primaryBlue}
            />
            <Text style={cardStyles.trackingLocationText}>
              {item?.destinationLocation}
            </Text>
          </View>
        </View>

        <View>
          <ProgressSteps />
        </View>

        <View style={cardStyles.cargoDeliveryPriceWrapper}>
          <Text style={cardStyles.cargoText}>
            Origin :{' '}
            <Text style={cardStyles.cargoNameText}>CrowdCargo Delivery</Text>
          </Text>
          <Text style={cardStyles.priceText}>{item?.price}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default DeliveryTrackerCard;
