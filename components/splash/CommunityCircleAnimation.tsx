import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import Svg, { Circle, Path, G } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedG = Animated.createAnimatedComponent(G);

const { width, height } = Dimensions.get('window');

interface CommunityCirleAnimationProps {
  onComplete?: () => void;
}

export const CommunityCirleAnimation: React.FC<CommunityCirleAnimationProps> = ({
  onComplete
}) => {
  // Animation values
  const circleScale = useRef(new Animated.Value(0)).current;
  const centerPlantScale = useRef(new Animated.Value(0)).current;
  const plant1Scale = useRef(new Animated.Value(0)).current;
  const plant2Scale = useRef(new Animated.Value(0)).current;
  const plant3Scale = useRef(new Animated.Value(0)).current;
  const plant4Scale = useRef(new Animated.Value(0)).current;
  const plant5Scale = useRef(new Animated.Value(0)).current;
  const plant6Scale = useRef(new Animated.Value(0)).current;
  const connectingCircleScale = useRef(new Animated.Value(0)).current;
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
      // 2. Center plant appears (400ms)
      Animated.spring(centerPlantScale, {
        toValue: 1,
        tension: 100,
        friction: 8,
        useNativeDriver: true,
      }),
      // 3. Surrounding plants appear in sequence (staggered)
      Animated.stagger(80, [
        Animated.spring(plant1Scale, {
          toValue: 1,
          tension: 120,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.spring(plant2Scale, {
          toValue: 1,
          tension: 120,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.spring(plant3Scale, {
          toValue: 1,
          tension: 120,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.spring(plant4Scale, {
          toValue: 1,
          tension: 120,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.spring(plant5Scale, {
          toValue: 1,
          tension: 120,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.spring(plant6Scale, {
          toValue: 1,
          tension: 120,
          friction: 8,
          useNativeDriver: true,
        }),
      ]),
      // 4. Connecting circle appears (400ms)
      Animated.spring(connectingCircleScale, {
        toValue: 1,
        tension: 80,
        friction: 10,
        useNativeDriver: true,
      }),
      // 5. Hold for a moment (500ms)
      Animated.delay(500),
      // 6. Fade out (400ms)
      Animated.timing(fadeOut, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onComplete?.();
    });
  }, []);

  // Small plant component positioned at different angles
  const SmallPlant = ({
    x,
    y,
    scale
  }: {
    x: number;
    y: number;
    scale: Animated.Value
  }) => (
    <AnimatedG transform={[{ scale }]} origin={`${x}, ${y}`}>
      {/* Stem */}
      <Path
        d={`M ${x} ${y + 5} L ${x} ${y - 10}`}
        stroke="#F5F4EF"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Left leaf */}
      <Path
        d={`M ${x} ${y - 5} Q ${x - 8} ${y - 8} ${x - 10} ${y - 10} Q ${x - 8} ${y - 4} ${x} ${y - 2} Z`}
        fill="#F5F4EF"
      />
      {/* Right leaf */}
      <Path
        d={`M ${x} ${y - 5} Q ${x + 8} ${y - 8} ${x + 10} ${y - 10} Q ${x + 8} ${y - 4} ${x} ${y - 2} Z`}
        fill="#F5F4EF"
      />
    </AnimatedG>
  );

  // Center plant (larger)
  const CenterPlant = () => (
    <AnimatedG transform={[{ scale: centerPlantScale }]} origin="150, 150">
      {/* Ground line */}
      <Path
        d="M 135 155 L 165 155"
        stroke="#F5F4EF"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Stem */}
      <Path
        d="M 150 155 L 150 130"
        stroke="#F5F4EF"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Left leaf */}
      <Path
        d="M 150 140 Q 135 135 128 132 Q 132 138 138 142 Q 144 145 150 145 Z"
        fill="#F5F4EF"
        stroke="#3D5A50"
        strokeWidth="1"
      />
      {/* Right leaf */}
      <Path
        d="M 150 140 Q 165 135 172 132 Q 168 138 162 142 Q 156 145 150 145 Z"
        fill="#F5F4EF"
        stroke="#3D5A50"
        strokeWidth="1"
      />
    </AnimatedG>
  );

  // Calculate positions for plants around a circle
  const radius = 55;
  const centerX = 150;
  const centerY = 150;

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

          {/* Connecting circle (subtle) */}
          <AnimatedCircle
            cx="150"
            cy="150"
            r="60"
            fill="none"
            stroke="#E6C68B"
            strokeWidth="1.5"
            strokeDasharray="4,4"
            transform={`scale(${connectingCircleScale})`}
            origin="150, 150"
            opacity="0.6"
          />

          {/* Center plant */}
          <CenterPlant />

          {/* Surrounding plants in a circle */}
          <SmallPlant
            x={centerX + radius * Math.cos(0)}
            y={centerY + radius * Math.sin(0)}
            scale={plant1Scale}
          />
          <SmallPlant
            x={centerX + radius * Math.cos(Math.PI / 3)}
            y={centerY + radius * Math.sin(Math.PI / 3)}
            scale={plant2Scale}
          />
          <SmallPlant
            x={centerX + radius * Math.cos(2 * Math.PI / 3)}
            y={centerY + radius * Math.sin(2 * Math.PI / 3)}
            scale={plant3Scale}
          />
          <SmallPlant
            x={centerX + radius * Math.cos(Math.PI)}
            y={centerY + radius * Math.sin(Math.PI)}
            scale={plant4Scale}
          />
          <SmallPlant
            x={centerX + radius * Math.cos(4 * Math.PI / 3)}
            y={centerY + radius * Math.sin(4 * Math.PI / 3)}
            scale={plant5Scale}
          />
          <SmallPlant
            x={centerX + radius * Math.cos(5 * Math.PI / 3)}
            y={centerY + radius * Math.sin(5 * Math.PI / 3)}
            scale={plant6Scale}
          />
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
