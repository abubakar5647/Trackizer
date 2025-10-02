import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { Colors } from './theme';
import { Images } from '../assests';

interface CircularProgressProps {
  progress: number;
}

export default function CircularProgress({ progress }: CircularProgressProps) {
  const radius = moderateScale(100);
  const strokeWidth = moderateScale(10);

  const progressAngle = (progress / 100) * 360;
  const grayStartAngle = progressAngle;
  const grayEndAngle = moderateScale(290);

  const polarToCartesian = (
    centerX: number,
    centerY: number,
    radius: number,
    angleInDegrees: number,
  ) => {
    const angleInRadians = ((angleInDegrees - 145) * Math.PI) / 200.0;
    return {
      x: centerX + radius * Math.cos(angleInRadians),
      y: centerY + radius * Math.sin(angleInRadians),
    };
  };

  const describeArc = (
    x: number,
    y: number,
    radius: number,
    startAngle: number,
    endAngle: number,
  ) => {
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
    return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
  };

  const renderDashedArc = (size: number, color = Colors.button) => {
    const r = (size - 2) / 2;
    const cx = size / 2;
    const cy = size / 2;

    const toRad = (deg: number) => (Math.PI / 180) * deg;
    const polar = (angleDeg: number) => {
      const a = toRad(angleDeg);
      return {
        x: cx + r * Math.cos(a),
        y: cy + r * Math.sin(a),
      };
    };

    const startAngle = 140;
    const sweepAngle = 265;
    const start = polar(startAngle);
    const end = polar(startAngle + sweepAngle);
    const largeArcFlag = sweepAngle > 180 ? 1 : 0;
    const sweepFlag = 1;

    const d = `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} ${sweepFlag} ${end.x} ${end.y}`;

    return (
      <Svg width={size} height={size} style={{ position: 'absolute' }}>
        <Path
          d={d}
          stroke={color}
          strokeWidth={2}
          fill="none"
          strokeDasharray="3 7"
          strokeLinecap="round"
        />
      </Svg>
    );
  };

  return (
    <View style={{ bottom: '15%' }}>
      <Svg width="300" height="300" style={styles.svg}>
        <Defs>
          <LinearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#ff7c4f" />
            <Stop offset="0%" stopColor="#ff8357" />
            <Stop offset="100%" stopColor="#ff805c" />
          </LinearGradient>
        </Defs>

        <Path
          d={describeArc(150, 150, radius, 0, 290)}
          stroke="url(#gradient)"
          strokeWidth={strokeWidth + 20}
          strokeOpacity={0.07}
          fill="transparent"
          strokeLinecap="round"
        />

        <Path
          d={describeArc(150, 150, radius, 0, progressAngle)}
          stroke="url(#gradient)"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeLinecap="round"
        />

        <Path
          d={describeArc(150, 150, radius, grayStartAngle, grayEndAngle)}
          stroke="#3A3D4A"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeLinecap="round"
        />
      </Svg>

      <View style={styles.centerContent}>
        {renderDashedArc(moderateScale(240), Colors.button)}

        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
          {renderDashedArc(moderateScale(165), Colors.button)}

          <View style={{ position: 'absolute', alignItems: 'center' }}>
            <View style={styles.brandContainer}>
              <View>
                <Image source={Images.Ranbow} style={styles.trakerLogo} />
                <View style={styles.logo} />
              </View>
              <Text style={styles.brandText}>TRACKIZER</Text>
            </View>
            <Text style={styles.amount}>$1,235</Text>
            <Text style={styles.description}>This month bills</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  svg: {
    transform: [{ rotate: '-90deg' }],
  },
  centerContent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: moderateScale(25),
    alignSelf: 'center',
  },
  trakerLogo: {
    width: moderateScale(22),
    height: verticalScale(22),
  },
  logo: {
    width: moderateScale(17),
    height: verticalScale(8),
    backgroundColor: '#8B5CF6',
    marginRight: 10,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    bottom: moderateScale(4),
    left: 2,
  },
  brandText: {
    fontSize: moderateScale(14),
    fontWeight: '500',
    letterSpacing: 1,
    color: Colors.white,
  },
  amount: {
    fontSize: moderateScale(50),
    fontWeight: 'bold',
    color: Colors.white,
    bottom: moderateScale(15),
  },
  description: {
    fontSize: 16,
    color: Colors.RaisinBlack,
    fontWeight: '500',
    textAlign: 'center',
    bottom: 10,
  },
});
