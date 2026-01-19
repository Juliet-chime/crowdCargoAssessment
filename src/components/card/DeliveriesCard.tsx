import { View, Text, Image, Pressable } from 'react-native';
import React from 'react';
import { cardStyles } from './style';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { routes } from '../../navigation/navigation.constant';

const DeliveriesCard = () => {
  const navigate = useNavigation<NavigationProp<any>>();
  return (
    <Pressable
      onPress={() => {
        navigate.navigate(routes.WITHDRAWAL);
      }}
    >
      <View style={cardStyles.cardWrapper}>
        <View style={cardStyles.bonusWrapper}>
          <View style={cardStyles.bonusTextWrapper}>
            <Text style={cardStyles.bonusText}>Bonus Challenge</Text>
            <Text style={cardStyles.completedText}>
              Complete 15 Deliveries by 11:59PM
            </Text>
          </View>
          <View style={cardStyles.rewardWWrapper}>
            <Text style={cardStyles.rewardtext}>Reward N3,500</Text>
          </View>
        </View>

        <View style={cardStyles.cargoDisplayWrapper}>
          <View style={cardStyles.timeLeftContainer}>
            <View style={cardStyles.timeLeftWrapper}>
              <Text style={cardStyles.timeLeftStyle}>00: 50 : 24 Left</Text>
            </View>
            <Text style={cardStyles.progressText}>
              Progress: <Text style={cardStyles.progressValueText}>0/15</Text>
            </Text>
          </View>
          <View style={cardStyles.imageWrapper}>
            <Image
              source={require('../../../assets/image/bicycle.png')}
              resizeMode="contain"
              width={124}
              height={95}
            />
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export default DeliveriesCard;
