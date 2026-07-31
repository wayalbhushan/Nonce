import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Animated } from 'react-native';

interface CountdownBarProps {
  remainingSeconds: number;
}

export const CountdownBar: React.FC<CountdownBarProps> = ({ remainingSeconds }) => {
  const animatedWidth = useRef(new Animated.Value((remainingSeconds / 30) * 100)).current;

  useEffect(() => {
    const targetPercentage = (remainingSeconds / 30) * 100;
    Animated.timing(animatedWidth, {
      toValue: targetPercentage,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [remainingSeconds, animatedWidth]);

  const isDanger = remainingSeconds <= 5;
  const fillColor = isDanger ? '#FF3B30' : '#007AFF';

  const widthInterpolation = animatedWidth.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.track}>
      <Animated.View
        style={[
          styles.fill,
          {
            width: widthInterpolation,
            backgroundColor: fillColor,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  track: {
    height: 4,
    width: '100%',
    backgroundColor: '#E5E5EA',
    borderRadius: 2,
    overflow: 'hidden',
    marginTop: 16,
  },
  fill: {
    height: '100%',
    borderRadius: 2,
  },
});
