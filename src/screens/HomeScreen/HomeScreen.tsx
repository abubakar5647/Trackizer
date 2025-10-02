import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import CircularProgress from '../../components/CircularProgress';
import Button from '../../components/Button';
import { Colors } from '../../components/theme';
import SubCard from '../../components/SubCard';
import { Images } from '../../assests';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import SubscriptionTab from '../../components/SubscriptionTab';
import { subscriptionsData } from '../../components/dummyData';
import SubscriptionCard, {
  SubscriptionItem,
} from '../../components/SubscriptionCard';
import { styles } from './styles';

const HomeScreen = () => {
  const [activeTab, setActiveTab] = useState<'subscription' | 'bills'>(
    'subscription',
  );
  const handleTabChange = (tab: 'subscription' | 'bills') => {
    setActiveTab(tab);
  };

  const subscriptionItems = subscriptionsData[0].data;

  const renderSubscriptionItem = ({ item }: { item: SubscriptionItem }) => (
    <SubscriptionCard item={item} />
  );

  return (
    <View style={styles.container}>
      <View style={styles.trackerContainer}>
        <TouchableOpacity style={styles.settingsContainer}>
          <Image
            source={Images.Settings}
            style={styles.settings}
            tintColor="#777684"
          />
        </TouchableOpacity>

        <CircularProgress progress={72} />

        <Button
          title="See Your budget"
          onPress={() => console.log('Clicked')}
          backgroundColor={Colors.button}
          width={'35%'}
          style={styles.button}
        />
        <SubCard />
      </View>

      <View style={styles.contentContainer}>
        <SubscriptionTab activeTab={activeTab} onTabChange={handleTabChange} />

        {activeTab === 'subscription' ? (
          <FlatList
            data={subscriptionItems}
            renderItem={renderSubscriptionItem}
            keyExtractor={item => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            style={styles.listContainer}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No data found</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default HomeScreen;
