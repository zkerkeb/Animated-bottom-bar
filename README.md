# Animated Bottom Bar 🚀

A beautiful, smooth animated bottom navigation bar for React Native applications with auto-hide functionality and floating action button.

## ✨ Features

- **Auto-hide Navigation**: Bottom bar automatically hides when scrolling down and reappears when scrolling up
- **Smooth Animations**: Buttery smooth animations powered by React Native Reanimated
- **Floating Action Button**: Gmail-style FAB that transforms between expanded and compact states
- **Theme Support**: Automatically adapts to light and dark themes
- **TypeScript Support**: Fully typed for better development experience
- **Cross-platform**: Works seamlessly on iOS, Android, and Web

## 📱 Demo

The bottom bar intelligently responds to scroll direction:
- **Scroll Down**: Navigation bar slides down and FAB becomes compact
- **Scroll Up**: Navigation bar slides up and FAB expands with text

## 🛠️ Tech Stack

- **React Native** - Mobile framework
- **Expo** - Development platform
- **React Native Reanimated** - High-performance animations
- **TypeScript** - Type safety
- **React Navigation** - Navigation library

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/animated-bottom-bar.git
   cd animated-bottom-bar
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npx expo start
   ```

4. Run on your preferred platform:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Press `w` for web browser
   - Scan QR code with Expo Go app on your device

## 📁 Project Structure

```
animated-bottom-bar/
├── components/
│   ├── animated-bottom-bar.tsx    # Main bottom bar component
│   ├── floating-action-button.tsx # FAB component
│   ├── demo-list.tsx             # Demo list component
│   └── ...
├── hooks/
│   └── use-scroll-direction.ts   # Scroll direction detection hook
├── app/
│   └── (tabs)/
│       ├── _layout.tsx           # Tab layout configuration
│       └── index.tsx             # Main demo screen
└── ...
```

## 🎨 Components

### AnimatedBottomBar

The main navigation component that responds to scroll direction:

```tsx
<AnimatedBottomBar
  scrollDirection={scrollDirection}
  backgroundColor={Colors[colorScheme ?? 'light'].background}
>
  {/* Your navigation buttons */}
</AnimatedBottomBar>
```

### FloatingActionButton

Gmail-style floating action button with expand/collapse animations:

```tsx
<FloatingActionButton
  scrollDirection={scrollDirection}
  onPress={handleAddTask}
/>
```

### useScrollDirection Hook

Custom hook for detecting scroll direction:

```tsx
const { scrollDirection, handleScroll } = useScrollDirection();
```

## 🎯 Key Features Implementation

### Scroll Detection
- Intelligent scroll direction detection with configurable threshold
- Prevents excessive state changes during minor scroll movements
- Smooth state transitions for better UX

### Smooth Animations
- **withTiming**: For precise, controlled animations
- **Interpolation**: For smooth value transitions
- **Safe Area**: Automatic handling of device safe areas

### Performance Optimizations
- **Reanimated Worklets**: Animations run on the UI thread
- **Efficient Re-renders**: Optimized component updates
- **Memory Management**: Proper cleanup of animation values

## 🔧 Customization

### Animation Timing
Customize animation durations in the components:

```tsx
// Bottom bar animation
translateY.value = withTiming(0, { duration: 400 });

// FAB animation
isExpanded.value = withTiming(1, { duration: 400 });
```

### Scroll Threshold
Adjust scroll sensitivity:

```tsx
const scrollThreshold = useRef(10); // Pixels
```

### Styling
Modify colors, sizes, and shadows in the StyleSheet objects.

## 📱 Platform Support

- ✅ iOS
- ✅ Android
- ✅ Web
- ✅ Expo Go
- ✅ Development Builds

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Expo](https://expo.dev)
- Animations powered by [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- Inspired by modern mobile design patterns

---

**Made with ❤️ and React Native**
