import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Colors } from './theme';
import { moderateScale } from 'react-native-size-matters';

interface SubscriptionTabProps {
  activeTab: 'subscription' | 'bills';
  onTabChange: (tab: 'subscription' | 'bills') => void;
}

const SubscriptionTab: React.FC<SubscriptionTabProps> = ({
  activeTab,
  onTabChange,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.tabButton,
          activeTab === 'subscription' ? styles.activeTab : styles.inactiveTab,
        ]}
        onPress={() => onTabChange('subscription')}
      >
        <Text
          style={[
            styles.tabText,
            activeTab === 'subscription'
              ? styles.activeText
              : styles.inactiveText,
          ]}
        >
          Your subscription
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.tabButton,
          activeTab === 'bills' ? styles.activeTab : styles.inactiveTab,
        ]}
        onPress={() => onTabChange('bills')}
      >
        <Text
          style={[
            styles.tabText,
            activeTab === 'bills' ? styles.activeText : styles.inactiveText,
          ]}
        >
          Upcoming bills
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default SubscriptionTab;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0b0a0f',
    paddingHorizontal: moderateScale(10),
    alignItems: 'center',
    flexDirection: 'row',
    paddingVertical: moderateScale(10),
    width: '100%',
    borderRadius: moderateScale(20),
    justifyContent: 'space-between',
  },
  tabButton: {
    padding: moderateScale(10),
    alignItems: 'center',
    width: '47%',
    borderRadius: moderateScale(12),
  },
  activeTab: {
    backgroundColor: Colors.tabs,
  },
  inactiveTab: {
    backgroundColor: 'transparent',
  },
  tabText: {
    fontWeight: '500',
  },
  activeText: {
    color: Colors.white,
  },
  inactiveText: {
    color: Colors.RaisinBlack,
  },
});
