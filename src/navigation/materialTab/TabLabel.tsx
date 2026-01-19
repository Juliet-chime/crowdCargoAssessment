import { View, Text } from 'react-native';
import React from 'react';
import { styles } from '../style';

const TabLabel = ({
  title,
  value,
  focused,
}: {
  title?: string;
  value?: string;
  focused?: boolean;
}) => {
  return (
    <View style={styles.tabLabelWrapper}>
      <Text style={[styles.tabTitle, focused ? styles.tabTitleFocused : {}]}>
        {title}
      </Text>
      {value ? (
        <View
          style={[
            styles.valueWrapper,
            focused ? styles.valueWrapperActive : {},
          ]}
        >
          <Text
            style={[styles.valueText, focused ? styles.valueTextActive : {}]}
          >
            {' '}
            {value}
          </Text>
        </View>
      ) : null}
    </View>
  );
};

export default TabLabel;
