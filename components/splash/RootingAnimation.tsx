import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import Svg, { Circle, Path, G } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedG = Animated.createAnimatedComponent(G);

const { width, height } = Dimensions.get('window');

interface RootingAnimationProps {
  onComplete?: () => void;
}

export const RootingAnimation: React.FC<RootingAnimationProps> = ({ onComplete }) => {
  // Animation values
  const circleScale = useRef(new Animated.Value(0)).current;
  const rootsProgress = useRef(new Animated.Value(0)).current;
  const plantOpacity = useRef(new Animated.Value(0)).current;
  const plantScale = useRef(new Animated.Value(0.5)).current;
  const fadeOut = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Sequence of animations
    Animated.sequence([
      // 1. Circle grows (700ms)
      Animated.spring(circleScale, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      // 2. Roots grow downward (800ms)
      Animated.timing(rootsProgress, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      // 3. Plant appears and grows (600ms)
      Animated.parallel([
        Animated.timing(plantOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.spring(plantScale, {
          toValue: 1,
          tension: 80,
          friction: 8,
          useNativeDriver: true,
        }),
      ]),
      // 4. Hold for a moment (600ms)
      Animated.delay(600),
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

  // Interpolate root growth
  const leftRootTranslate = rootsProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 35],
  });

  const rightRootTranslate = rootsProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 35],
  });

  const centerRootTranslate = rootsProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 40],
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

          {/* Ground/Soil line */}
          <AnimatedG opacity={rootsProgress}>
            <Path
              d="M 60 150 L 240 150"
              stroke="#F5F4EF"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </AnimatedG>

          {/* Roots growing downward */}
          <AnimatedG opacity={rootsProgress}>
            {/* Left root */}
            <AnimatedPath
              d="M 135 150 Q 125 165 120 180 Q 115 195 110 205"
              stroke="#F5F4EF"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
              transform={[{ translateY: leftRootTranslate }]}
            />

            {/* Center root */}
            <AnimatedPath
              d="M 150 150 L 150 210"
              stroke="#F5F4EF"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              transform={[{ translateY: centerRootTranslate }]}
            />

            {/* Right root */}
            <AnimatedPath
              d="M 165 150 Q 175 165 180 180 Q 185 195 190 205"
              stroke="#F5F4EF"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
              transform={[{ translateY: rightRootTranslate }]}
            />
          </AnimatedG>

          {/* Plant appearing above ground */}
          <AnimatedG
            opacity={plantOpacity}
            transform={[{ scale: plantScale }]}
            origin="150, 120"
          >
            {/* Stem */}
            <Path
              d="M 150 150 L 150 100"
              stroke="#F5F4EF"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />

            {/* Left Leaf */}
            <G transform="rotate(-25 150 110)">
              <Path
                d="M 150 110 Q 120 105 110 100 Q 115 110 125 115 Q 135 120 150 120 Z"
                fill="#F5F4EF"
                stroke="#3D5A50"
                strokeWidth="1.5"
              />
              <Path
                d="M 150 115 Q 135 112 125 108"
                stroke="#3D5A50"
                strokeWidth="1"
                fill="none"
              />
            </G>

            {/* Right Leaf */}
            <G transform="rotate(25 150 110)">
              <Path
                d="M 150 110 Q 180 105 190 100 Q 185 110 175 115 Q 165 120 150 120 Z"
                fill="#F5F4EF"
                stroke="#3D5A50"
                strokeWidth="1.5"
              />
              <Path
                d="M 150 115 Q 165 112 175 108"
                stroke="#3D5A50"
                strokeWidth="1"
                fill="none"
              />
            </G>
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
