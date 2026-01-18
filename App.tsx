import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';
import { GrowthAnimation } from './components/splash/GrowthAnimation';
import { RootingAnimation } from './components/splash/RootingAnimation';
import { CommunityCirleAnimation } from './components/splash/CommunityCircleAnimation';

type AnimationType = 'menu' | 'growth' | 'rooting' | 'community';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AnimationType>('menu');

  const handleAnimationComplete = () => {
    // When animation completes, return to menu
    setCurrentScreen('menu');
  };

  if (currentScreen === 'growth') {
    return <GrowthAnimation onComplete={handleAnimationComplete} />;
  }

  if (currentScreen === 'rooting') {
    return <RootingAnimation onComplete={handleAnimationComplete} />;
  }

  if (currentScreen === 'community') {
    return <CommunityCirleAnimation onComplete={handleAnimationComplete} />;
  }

  // Menu screen
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.title}>Rooted</Text>
        <Text style={styles.subtitle}>Splash Screen Animations</Text>
        <Text style={styles.description}>
          Three different animations for the Rooted Christian community app
        </Text>
      </View>

      <View style={styles.menu}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => setCurrentScreen('growth')}
        >
          <Text style={styles.buttonNumber}>1</Text>
          <View style={styles.buttonTextContainer}>
            <Text style={styles.buttonTitle}>Growth Animation</Text>
            <Text style={styles.buttonDescription}>
              Plant grows upward with leaves unfurling, representing spiritual growth
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setCurrentScreen('rooting')}
        >
          <Text style={styles.buttonNumber}>2</Text>
          <View style={styles.buttonTextContainer}>
            <Text style={styles.buttonTitle}>Rooting Animation</Text>
            <Text style={styles.buttonDescription}>
              Roots extend downward first, then plant appears — staying grounded in faith
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setCurrentScreen('community')}
        >
          <Text style={styles.buttonNumber}>3</Text>
          <View style={styles.buttonTextContainer}>
            <Text style={styles.buttonTitle}>Community Circle</Text>
            <Text style={styles.buttonDescription}>
              Multiple seedlings appear in a circle, representing community connection
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          "Stay grounded in faith. Grow together in community."
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F4EF',
  },
  header: {
    alignItems: 'center',
    paddingTop: 40,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#3D5A50',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#3D5A50',
    opacity: 0.8,
    marginBottom: 16,
  },
  description: {
    fontSize: 14,
    color: '#3D5A50',
    opacity: 0.7,
    textAlign: 'center',
    lineHeight: 20,
  },
  menu: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
    gap: 16,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 2,
    borderColor: '#3D5A50',
  },
  buttonNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#E6C68B',
    marginRight: 16,
    width: 40,
  },
  buttonTextContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  buttonTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#3D5A50',
    marginBottom: 6,
  },
  buttonDescription: {
    fontSize: 14,
    color: '#3D5A50',
    opacity: 0.7,
    lineHeight: 20,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#3D5A50',
    fontStyle: 'italic',
    opacity: 0.7,
    textAlign: 'center',
  },
});
