import { View, Text, ImageBackground } from 'react-native';
import React from 'react';
import { trackingViewStyle } from './style';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faCircle, faLocationPin } from '@fortawesome/free-solid-svg-icons';
import { colors } from '../../../constants/colors';
import PressableBtn from '../../../components/button/PressableBtn';
import Circle from '../../../components/card/Circle';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { routes } from '../../../navigation/navigation.constant';

const TrackingView = () => {
  const { top } = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp<any>>();
  const oncancel = () => {
    navigation.navigate(routes.DELIVERIES);
  };
  return (
    <ImageBackground
      style={trackingViewStyle.container}
      source={require('../../../../assets/image/snazzyimage.png')}
    >
      <View style={[trackingViewStyle.contentWrapper, { marginTop: top }]}>
        <View style={trackingViewStyle.contentTrackerWrapper}>
          <View style={trackingViewStyle.addressWrapper}>
            <View style={trackingViewStyle.addressContentWrapper}>
              <FontAwesomeIcon
                icon={faCircle}
                size={9}
                color={colors.secondaryBlue}
              />
              <Text style={trackingViewStyle.addressText}>
                31, John Avenue, olabisi estate, Lekki, Lagos
              </Text>
            </View>
          </View>
        </View>
        <View style={trackingViewStyle.contentOverViewWrapper}>
          <View style={trackingViewStyle.lineIndicatorWrapper}>
            <View style={trackingViewStyle.lineIndicator} />
          </View>

          <View style={trackingViewStyle.runningIndicatorSection}>
            <View style={trackingViewStyle.viewingRequestWrapper}>
              <Text style={trackingViewStyle.viewingText}>
                3 runners viewing request...
              </Text>
              <View style={trackingViewStyle.circleWrapper}>
                <Circle />
                <Circle left={-10} />
                <Circle left={-20} />
              </View>
            </View>

            <View style={trackingViewStyle.runningContentWrapper}>
              <View style={trackingViewStyle.emptyBlock} />
              <View style={trackingViewStyle.runningTextWrapper}>
                <Text style={trackingViewStyle.title}>
                  Don't worry it will only take a minute
                </Text>
                <Text style={trackingViewStyle.waitingText}>
                  Please be patient...
                </Text>
              </View>
            </View>
          </View>

          <View style={trackingViewStyle.pickUpContainer}>
            <Text style={trackingViewStyle.pickupText}>Pick-up Address</Text>
            <View style={trackingViewStyle.pickUpWrapper}>
              <View style={trackingViewStyle.locationWrapper}>
                <View style={trackingViewStyle.iconWrapper}>
                  <FontAwesomeIcon
                    icon={faLocationPin}
                    size={16}
                    color={colors.secondaryBlue}
                  />
                </View>
                <Text style={trackingViewStyle.locationText}>KIngdom Hall</Text>
              </View>

              <View style={trackingViewStyle.amountWrapper}>
                <View style={trackingViewStyle.currencyWrapper}>
                  <Text style={trackingViewStyle.currencyText}>₦</Text>
                </View>
                <Text style={trackingViewStyle.amountText}>60,000</Text>
              </View>
            </View>
          </View>

          <View style={trackingViewStyle.btnWrapper}>
            <PressableBtn
              btnText="Cancel"
              bg={colors.lightPink}
              color={colors.primaryDarkBlue}
              onPress={oncancel}
            />
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};

export default TrackingView;
