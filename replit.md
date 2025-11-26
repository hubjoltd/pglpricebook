# PGL PriceBook

## Overview

PGL PriceBook is a React Native mobile application built with Expo that serves as a local-first price catalog for retail and wholesale products. The app allows users to browse product listings, search and filter by categories, export price lists as PDFs, and sync prices from a remote source. It's designed as a utility application with no authentication requirements, emphasizing offline-first functionality with local data storage.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React Native with Expo SDK 54
- Uses Expo's new architecture with React Compiler enabled for improved performance
- Cross-platform targeting: iOS, Android, and Web

**Navigation Structure**: 
- Root stack navigator containing tab navigator and modals
- Bottom tab bar with 3 tabs: Retail, Wholesale, and Settings
- Modal presentation for product detail screens
- Uses `@react-navigation/native-stack` for iOS-native transitions and `@react-navigation/bottom-tabs` for tab navigation

**State Management**:
- Local component state with React hooks (useState, useEffect)
- No global state management library - data is fetched from AsyncStorage on each screen mount
- Navigation listeners trigger data reloads when screens come into focus

**UI/UX Approach**:
- Custom theming system with light/dark mode support (currently light-only implementation)
- Reusable themed components (ThemedText, ThemedView) that consume theme context
- Elevation-based background colors for visual hierarchy (4 levels: root, default, secondary, tertiary)
- Custom screen wrapper components that handle safe areas and keyboard awareness
- Animated interactions using `react-native-reanimated` for smooth pressable feedback
- Platform-specific handling for keyboard behavior (web vs native)

**Component Architecture**:
- Composition-based design with reusable UI primitives
- Screen components handle business logic and data fetching
- Presentation components are stateless and theme-aware
- Custom hooks for common patterns (useTheme, useScreenInsets, useColorScheme)

### Data Storage

**Local Storage**: AsyncStorage (`@react-native-async-storage/async-storage`)
- Primary data store for products array
- Favorites list stored separately
- Last sync timestamp tracking
- No server-side database - purely client-side storage

**Data Model**:
- Products have dual pricing (retail and wholesale)
- Optional fields: description, category, imageUrl
- Seeded with default product fixtures on first launch

**Storage Keys**:
- `@pgl_products` - Main product catalog
- `@pgl_favorites` - User-favorited product IDs

### Key Features & Implementation

**Search & Filtering**:
- Real-time text search across product names
- Category-based filtering with chip UI
- Combination filtering (search + category)
- Derived categories from product data

**PDF Export**:
- Uses `expo-print` to generate HTML-based PDFs
- Custom branded template with PGL styling
- Separate retail and wholesale price list generation
- Sharing via `expo-sharing` for native share sheet

**Price Synchronization**:
- Mock API implementation with fixture-based updates
- Cyclic pattern of updates for demonstration purposes
- Tracks last sync timestamp
- Applies partial updates to existing product data
- Manual sync trigger from Settings screen

**Favorites System**:
- Toggle favorite status on product detail screen
- Persisted to AsyncStorage
- Heart icon UI with filled/unfilled states

**Responsive Image Handling**:
- Uses `expo-image` for optimized image loading
- Remote image URLs from Unsplash CDN
- Fallback handling for missing images

### Build & Development Setup

**Module Resolution**:
- Babel module resolver with `@/` alias pointing to project root
- Simplifies imports across the codebase

**Code Quality**:
- ESLint with Expo configuration
- Prettier integration for formatting
- React 19 with new architecture features

**Deployment**:
- Custom build script for Replit deployment (`scripts/build.js`)
- Generates static landing page with QR code for mobile access
- Environment-based URL configuration for Replit domains

### Platform-Specific Considerations

**iOS**:
- Bundle identifier: com.pgl.pricebook
- Native blur effects for headers
- Full-screen gesture support

**Android**:
- Edge-to-edge display enabled
- Predictive back gesture disabled
- Adaptive icon with branded assets

**Web**:
- Single-page output
- Keyboard-aware scroll view fallback (native KeyboardAwareScrollView not compatible)
- Static color scheme on initial render for hydration

## External Dependencies

**Navigation**:
- `@react-navigation/native` - Core navigation library
- `@react-navigation/native-stack` - Native stack navigator
- `@react-navigation/bottom-tabs` - Tab bar navigation
- `react-native-screens` - Native screen components
- `react-native-safe-area-context` - Safe area handling

**UI & Interactions**:
- `@expo/vector-icons` - Icon library (Feather icons)
- `react-native-gesture-handler` - Touch gesture system
- `react-native-reanimated` - Declarative animations
- `react-native-keyboard-controller` - Advanced keyboard handling
- `expo-blur` - Native blur effects
- `expo-haptics` - Haptic feedback

**Media & Sharing**:
- `expo-image` - Optimized image component
- `expo-print` - PDF generation
- `expo-sharing` - Native share functionality

**Storage**:
- `@react-native-async-storage/async-storage` - Persistent key-value storage

**Expo Modules**:
- `expo-splash-screen` - Custom splash screen
- `expo-status-bar` - Status bar configuration
- `expo-constants` - App constants and metadata
- `expo-font` - Custom font loading
- `expo-linking` - Deep linking support
- `expo-web-browser` - In-app browser

**Image CDN**:
- Unsplash (images.unsplash.com) - Product placeholder images