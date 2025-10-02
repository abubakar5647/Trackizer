import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { Colors } from './theme';

const SubCard = () => {
  return (
    <View style={styles.statsContainer}>
      <View style={styles.statCard}>
        <View style={[styles.statLine, { backgroundColor: '#FF6B35' }]} />
        <Text style={styles.statLabel}>Active subs</Text>
        <Text style={styles.statValue}>12</Text>
      </View>
      <View style={styles.statCard}>
        <View style={[styles.statLine, { backgroundColor: '#9C27B0' }]} />
        <Text style={styles.statLabel}>Highest subs</Text>
        <Text style={styles.statValue}>$19.99</Text>
      </View>
      <View style={styles.statCard}>
        <View style={[styles.statLine, { backgroundColor: '#00BCD4' }]} />
        <Text style={styles.statLabel}>Lowest subs</Text>
        <Text style={styles.statValue}>$5.99</Text>
      </View>
    </View>
  );
};

export default SubCard;

const styles = StyleSheet.create({
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: moderateScale(20),
    bottom: '30%',
  },
  statCard: {
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
    height: verticalScale(55),
    borderWidth: 1,
    borderRadius: moderateScale(10),
    borderColor: Colors.background,
    backgroundColor: Colors.background,
  },
  statLine: {
    width: moderateScale(40),
    height: verticalScale(0.8),
    borderRadius: 2,
    marginBottom: 8,
  },
  statLabel: {
    color: '#FFFFFF',
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 4,
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
