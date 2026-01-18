import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import Svg, { Circle, Path, G } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedG = Animated.createAnimatedComponent(G);

const { width, height } = Dimensions.get('window');

interface GrowthAnimationProps {
  onComplete?: () => void;
}

export const GrowthAnimation: React.FC<GrowthAnimationProps> = ({ onComplete }) => {
  // Animation values
  const circleScale = useRef(new Animated.Value(0)).current;
  const stemHeight = useRef(new Animated.Value(0)).current;
  const leftLeafRotate = useRef(new Animated.Value(0)).current;
  const rightLeafRotate = useRef(new Animated.Value(0)).current;
  const leafScale = useRef(new Animated.Value(0)).current;
  const fadeOut = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Sequence of animations
    Animated.sequence([
      // 1. Circle grows (800ms)
      Animated.spring(circleScale, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      // 2. Stem grows upward (600ms)
      Animated.timing(stemHeight, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      // 3. Leaves unfurl simultaneously (500ms)
      Animated.parallel([
        Animated.spring(leafScale, {
          toValue: 1,
          tension: 100,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.spring(leftLeafRotate, {
          toValue: 1,
          tension: 100,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.spring(rightLeafRotate, {
          toValue: 1,
          tension: 100,
          friction: 8,
          useNativeDriver: true,
        }),
      ]),
      // 4. Hold for a moment (500ms)
      Animated.delay(500),
      // 5. Fade out (400ms)
      Animated.timing(fadeOut, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onComplete?.();
    });
  }, []);

  const leftLeafRotation = leftLeafRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '-25deg'],
  });

  const rightLeafRotation = rightLeafRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '25deg'],
  });

  const stemTranslateY = stemHeight.interpolate({
    inputRange: [0, 1],
    outputRange: [40, 0],
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.content, { opacity: fadeOut }]}>
        <Svg width={300} height={300} viewBox="0 0 300 300">
          {/* Background Circle */}
          <AnimatedCircle
            cx="150"
            cy="150"
            r="120"
            fill="#3D5A50"
            transform={`scale(${circleScale})`}
            origin="150, 150"
          />

          {/* Plant Group */}
          <AnimatedG opacity={stemHeight}>
            {/* Ground/Soil line */}
            <Path
              d="M 60 190 L 240 190"
              stroke="#F5F4EF"
              strokeWidth="8"
              strokeLinecap="round"
            />

            {/* Stem */}
            <AnimatedPath
              d="M 150 190 Q 150 150 150 120"
              stroke="#F5F4EF"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              transform={[{ translateY: stemTranslateY }]}
            />

            {/* Left Leaf */}
            <AnimatedG
              origin="150, 130"
              transform={[
                { translateY: stemTranslateY },
                { rotate: leftLeafRotation },
                { scale: leafScale },
              ]}
            >
              <Path
                d="M 150 130 Q 120 120 110 115 Q 115 125 125 130 Q 135 135 150 135 Z"
                fill="#F5F4EF"
                stroke="#3D5A50"
                strokeWidth="1.5"
              />
              {/* Leaf vein detail */}
              <Path
                d="M 150 132 Q 135 130 125 127"
                stroke="#3D5A50"
                strokeWidth="1"
                fill="none"
              />
            </AnimatedG>

            {/* Right Leaf */}
            <AnimatedG
              origin="150, 130"
              transform={[
                { translateY: stemTranslateY },
                { rotate: rightLeafRotation },
                { scale: leafScale },
              ]}
            >
              <Path
                d="M 150 130 Q 180 120 190 115 Q 185 125 175 130 Q 165 135 150 135 Z"
                fill="#F5F4EF"
                stroke="#3D5A50"
                strokeWidth="1.5"
              />
              {/* Leaf vein detail */}
              <Path
                d="M 150 132 Q 165 130 175 127"
                stroke="#3D5A50"
                strokeWidth="1"
                fill="none"
              />
            </AnimatedG>
          </AnimatedG>
        </Svg>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F4EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
