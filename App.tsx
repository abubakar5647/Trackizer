import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import HomeScreen from './src/screens/HomeScreen/HomeScreen';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { Colors } from './src/components/theme';

const Tab = createBottomTabNavigator();

function PlaceholderScreen({ name }: { name: string }) {
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderText}>{name} Screen</Text>
    </View>
  );
}

function CustomTabBar({ state, descriptors, navigation }: any) {
  return (
    <View style={styles.customTabBar}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      <View style={styles.tabContainer}>
        {state.routes.map((route: any, index: number) => {
          const isFocused = state.index === index;
          const isMiddleTab = index === 2;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          // Tab images - you can replace these with your actual image sources
          const getTabImage = () => {
            switch (route.name) {
              case 'Home':
                return require('./src/assests/Images/home.png');
              case 'Budget':
                return require('./src/assests/Images/dots.png');
              case 'Add':
                return require('./src/assests/Images/plus.png');
              case 'Cards':
                return require('./src/assests/Images/calendar.png');
              case 'Profile':
                return require('./src/assests/Images/profile.png');
              default:
                return null;
            }
          };

          return (
            <TouchableOpacity
              key={index}
              onPress={onPress}
              style={[styles.tabItem, isMiddleTab && styles.middleTabItem]}
            >
              {isMiddleTab ? (
                <View style={styles.middleTabBackground}>
                  <Image
                    source={getTabImage()}
                    style={styles.middleTabImage}
                    resizeMode="contain"
                  />
                </View>
              ) : (
                <Image
                  source={getTabImage()}
                  style={[styles.tabImage, { opacity: isFocused ? 1 : 0.6 }]}
                  resizeMode="contain"
                />
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        tabBar={props => <CustomTabBar {...props} />}
        screenOptions={{
          headerShown: false,
        }}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen
          name="Budget"
          component={() => <PlaceholderScreen name="Budget" />}
        />
        <Tab.Screen
          name="Add"
          component={() => <PlaceholderScreen name="Add" />}
        />
        <Tab.Screen
          name="Cards"
          component={() => <PlaceholderScreen name="Cards" />}
        />
        <Tab.Screen
          name="Profile"
          component={() => <PlaceholderScreen name="Profile" />}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  customTabBar: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#3A3A4A',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    height: verticalScale(40),
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  middleTabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    bottom: moderateScale(15),
  },
  middleTabBackground: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FF6B47',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FF6B47',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 1.5,
    shadowRadius: 4,
    elevation: 4,
    borderWidth: 5,
    borderColor: Colors.primary,
  },
  tabImage: {
    width: 24,
    height: 24,
    tintColor: Colors.white,
  },
  middleTabImage: {
    width: 24,
    height: 24,
    tintColor: Colors.white,
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1E1E2D',
  },
  placeholderText: {
    color: Colors.white,
    fontSize: 18,
  },
});
