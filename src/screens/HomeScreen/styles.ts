import { moderateScale, verticalScale } from 'react-native-size-matters';
import { Colors } from '../../components/theme';

const { StyleSheet } = require('react-native');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  trackerContainer: {
    backgroundColor: Colors.primary,
    alignItems: 'center',
    height: '52%',
    borderBottomRightRadius: moderateScale(30),
    borderBottomLeftRadius: moderateScale(30),
  },
  contentContainer: {
    flex: 1,
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(20),
    marginBottom: verticalScale(60),
  },
  listContainer: {
    flex: 1,
    marginTop: verticalScale(10),
  },
  listContent: {
    paddingBottom: verticalScale(20),
  },
  button: {
    bottom: '40%',
    borderRadius: moderateScale(100),
    height: verticalScale(35),
    alignSelf: 'center',
  },
  settings: {
    width: moderateScale(50),
    height: verticalScale(50),
  },
  settingsContainer: {
    alignSelf: 'flex-end',
    marginRight: moderateScale(20),
    marginTop: moderateScale(10),
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: Colors.RaisinBlack,
    fontSize: moderateScale(18),
  },
});
