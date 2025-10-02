import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  GestureResponderEvent,
} from 'react-native';
import { Colors } from './theme';
import { moderateScale } from 'react-native-size-matters';

interface SimpleButtonProps {
  title: string;
  onPress: (event: GestureResponderEvent) => void;
  backgroundColor?: string;
  width?: number | string;
  height?: number;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const SimpleButton: React.FC<SimpleButtonProps> = ({
  title,
  onPress,
  backgroundColor,
  width = '100%',
  height = 50,
  style,
  textStyle,
}) => {
  const buttonStyle: ViewStyle = {
    backgroundColor,
    width,
    height,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  };

  return (
    <TouchableOpacity
      style={[styles.button, buttonStyle, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.text, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    marginVertical: 8,
  },
  text: {
    color: Colors.white,
    fontSize: moderateScale(14),
    fontWeight: '500',
  },
});

export default SimpleButton;
