import { View, FlatList } from 'react-native';
import React from 'react';
import { packageTrackingList } from '../../constants/data';
import DeliveryTrackerCard from '../../components/card/DeliveryTrackerCard';

const TabinationContent = () => {
  return (
    <View>
      <FlatList
        data={packageTrackingList}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          return <DeliveryTrackerCard item={item} />;
        }}
      />
    </View>
  );
};

export default TabinationContent;
