# Rooted - Splash Screen Animations

Three beautiful, faith-centered splash screen animations for the Rooted Christian community app.

## Overview

This project contains three different splash screen animations, each representing a key aspect of the Rooted app's mission:

1. **Growth Animation** - Spiritual growth and development
2. **Rooting Animation** - Being grounded in faith
3. **Community Circle Animation** - Growing together in community

## Animations

### 1. Growth Animation
**Concept:** Plant grows upward with leaves unfurling

**Symbolism:** Represents spiritual growth and development in faith

**Animation Sequence:**
- Background circle appears with spring effect
- Stem grows upward from the ground
- Leaves unfurl simultaneously on both sides
- Brief hold, then fade out

**Duration:** ~3 seconds

**File:** `components/splash/GrowthAnimation.tsx`

---

### 2. Rooting Animation
**Concept:** Roots extend downward first, then plant appears above

**Symbolism:** Represents being grounded in faith before growing - "Stay grounded in faith"

**Animation Sequence:**
- Background circle appears with spring effect
- Roots grow downward into the soil (three roots branching out)
- Plant appears and grows above ground with leaves
- Brief hold, then fade out

**Duration:** ~3.5 seconds

**File:** `components/splash/RootingAnimation.tsx`

---

### 3. Community Circle Animation
**Concept:** Multiple seedlings appear in a circle pattern

**Symbolism:** Represents community connection and growing together - "Grow together in community"

**Animation Sequence:**
- Background circle appears with spring effect
- Center plant appears
- Six surrounding plants appear in staggered sequence around a circle
- Connecting circle line appears to show unity
- Brief hold, then fade out

**Duration:** ~3.5 seconds

**File:** `components/splash/CommunityCircleAnimation.tsx`

---

## Design Details

### Color Palette
Following the Rooted brand guidelines:

- **Deep Sage:** `#3D5A50` - Primary color for circle background
- **Golden Wheat:** `#E6C68B` - Accent color for connecting elements
- **Soft Linen:** `#F5F4EF` - Background and plant illustration color
- **Charcoal Black:** `#1E1E1E` - For dark mode (if implemented)

### Animation Principles
- **Spring-based physics** for natural, organic movement
- **Smooth transitions** with proper easing
- **Peaceful timing** - not rushed, allowing for reflection
- **Fade out** at the end for seamless transition to app

---

## Running the Demo

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (optional, but recommended)

### Installation

```bash
npm install
```

### Running on Different Platforms

#### Web (Browser)
```bash
npm run web
```

#### iOS Simulator (macOS only)
```bash
npm run ios
```

#### Android Emulator
```bash
npm run android
```

#### Physical Device (Expo Go)
```bash
npx expo start
```
Then scan the QR code with:
- **iOS**: Camera app
- **Android**: Expo Go app

---

## Integration Guide

To integrate any of these animations into your Rooted app:

### Step 1: Copy the Animation Component

Copy the desired animation file from `components/splash/` to your project:
- `GrowthAnimation.tsx`
- `RootingAnimation.tsx`
- `CommunityCircleAnimation.tsx`

### Step 2: Install Dependencies

```bash
npm install react-native-svg
```

### Step 3: Use in Your App

```tsx
import React, { useState } from 'react';
import { GrowthAnimation } from './components/splash/GrowthAnimation';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return (
      <GrowthAnimation
        onComplete={() => setShowSplash(false)}
      />
    );
  }

  return (
    // Your main app content
    <YourMainApp />
  );
}
```

### Step 4: Configure Splash Screen (Optional)

For a seamless experience, configure Expo's splash screen in `app.json`:

```json
{
  "expo": {
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#F5F4EF"
    }
  }
}
```

---

## Customization

### Timing
Adjust animation timing by modifying the `duration` values in each component:

```typescript
Animated.timing(value, {
  toValue: 1,
  duration: 600, // Change this value (in milliseconds)
  useNativeDriver: true,
})
```

### Colors
Change colors by modifying the `fill` and `stroke` attributes in the SVG paths:

```tsx
<Circle
  fill="#3D5A50"  // Change background color
  stroke="#F5F4EF" // Change stroke color
/>
```

### Size
Adjust the SVG `viewBox` and component dimensions:

```tsx
<Svg width={300} height={300} viewBox="0 0 300 300">
```

---

## Technical Details

### Technologies Used
- **React Native** - Cross-platform mobile framework
- **Expo** - Development and build platform
- **TypeScript** - Type-safe JavaScript
- **react-native-svg** - SVG rendering for React Native
- **React Native Animated API** - Native animations

### Performance
- All animations use `useNativeDriver: true` for optimal performance
- Animations run at 60fps on modern devices
- SVG rendering is hardware-accelerated
- Minimal bundle size impact

---

## File Structure

```
rootedanimations/
├── components/
│   └── splash/
│       ├── GrowthAnimation.tsx
│       ├── RootingAnimation.tsx
│       └── CommunityCircleAnimation.tsx
├── App.tsx (Demo)
├── package.json
└── README.md
```

---

## Recommendations

### Which Animation to Use?

**Growth Animation** - Best for:
- Simple, clean aesthetic
- Quick load times (shortest duration)
- Emphasis on spiritual growth theme

**Rooting Animation** - Best for:
- Emphasizing the "Rooted" brand name
- "Grounded in faith" messaging
- More narrative, sequential storytelling

**Community Circle Animation** - Best for:
- Highlighting community features
- Most visually interesting
- Celebrating group connection

### Our Recommendation
We recommend the **Rooting Animation** as it best captures the essence of the "Rooted" brand - being grounded in faith before growing. It tells a clear story and aligns perfectly with the app's mission statement: "Stay grounded in faith. Grow together in community."

---

## Testing

Test each animation on:
- [ ] iOS physical device
- [ ] Android physical device
- [ ] iOS simulator
- [ ] Android emulator
- [ ] Web browser (for preview)

Verify:
- [ ] Smooth animation at 60fps
- [ ] Proper timing and sequencing
- [ ] Clean fade out
- [ ] `onComplete` callback fires correctly

---

## Support

For questions or issues:
1. Check the PRD: See the main Rooted PRD for design guidelines
2. Review this README for integration steps
3. Test the demo app to see animations in action

---

## License

This project is private and proprietary.

---

## Acknowledgments

Built with love for Christian communities everywhere. May these animations set the tone for meaningful spiritual connection and growth.

> *"For where two or three gather in my name, there am I with them."*
> — Matthew 18:20

---

**Version:** 1.0.0
**Last Updated:** January 2026
**Created for:** Rooted Christian Community App
