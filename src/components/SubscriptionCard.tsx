import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Colors } from './theme';
import { moderateScale, verticalScale } from 'react-native-size-matters';

export interface SubscriptionItem {
  id: string;
  name: string;
  amount: string;
  icon: any;
}

interface SubscriptionCardProps {
  item: SubscriptionItem;
}

const SubscriptionCard: React.FC<SubscriptionCardProps> = ({ item }) => {
  return (
    <View style={styles.cardContainer}>
      <View style={styles.cardLeft}>
        <Image source={item.icon} style={styles.icon} />
        <Text style={styles.name}>{item.name}</Text>
      </View>
      <Text style={styles.amount}>{item.amount}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: moderateScale(16),
    marginBottom: verticalScale(12),
    borderWidth: 1,
    borderRadius: moderateScale(10),
    borderColor: Colors.primary,
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(8),
    marginRight: moderateScale(12),
  },
  name: {
    color: Colors.white,
    fontSize: moderateScale(16),
    fontWeight: '500',
    flexShrink: 1,
  },
  amount: {
    color: Colors.white,
    fontSize: moderateScale(16),
    fontWeight: 'bold',
    marginLeft: moderateScale(8),
  },
});

export default SubscriptionCard;
