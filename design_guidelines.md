# PGL PriceBook Design Guidelines

## Architecture Decisions

### Authentication
No authentication required. This is a utility app with local-first data storage. However, include a **Settings screen** with:
- App preferences (PDF export options, default view)
- About section with app version and PGL branding
- Help/FAQ section

### Navigation Structure
**Tab Bar Navigation** (3 tabs):
1. **Retail** (default landing tab) - Retail price list
2. **Wholesale** - Wholesale price list  
3. **Settings** - App preferences and information

Bottom tab bar should remain visible across all primary screens for instant switching between price lists.

### Information Architecture
```
Root (Tab Navigator)
├── Retail Tab
│   ├── Retail Price List Screen (default)
│   └── Product Detail Modal
├── Wholesale Tab
│   ├── Wholesale Price List Screen
│   └── Product Detail Modal
└── Settings Tab
    └── Settings Screen
```

## Screen Specifications

### 1. Splash Screen
- **Purpose**: Brand introduction during app load
- **Layout**: 
  - Centered PGL logo (red version on white background)
  - Company name "PGL PriceBook" below logo in red
  - No header or footer
- **Duration**: 2-3 seconds or until data loads

### 2. Retail Price List Screen
- **Purpose**: Display all products with retail pricing
- **Header**: 
  - Title: "Retail Prices"
  - Transparent background
  - Right button: Share icon (for PDF export)
  - Search bar integrated below title (persistent)
- **Layout**:
  - Root view: Scrollable FlatList
  - Safe area insets: top = headerHeight + searchBarHeight + Spacing.xl, bottom = tabBarHeight + Spacing.xl
- **Components**:
  - Sticky search bar with real-time filtering
  - Product cards displaying: Product name, retail price
  - Empty state when search returns no results
- **Interaction**: Tap product card to view details in modal

### 3. Wholesale Price List Screen
- **Purpose**: Display all products with wholesale pricing
- **Header**: 
  - Title: "Wholesale Prices"
  - Transparent background
  - Right button: Share icon (for PDF export)
  - Search bar integrated below title (persistent)
- **Layout**: Identical structure to Retail screen
- **Safe area insets**: Same as Retail screen
- **Visual distinction**: Subtle badge or label indicating "Wholesale" pricing

### 4. Product Detail Modal
- **Purpose**: Show comprehensive product information
- **Navigation**: Native modal presentation
- **Header**: 
  - Default navigation with close button (left)
  - Product name as title
- **Layout**:
  - Non-scrollable container (fixed content)
  - Product name (large)
  - Retail price
  - Wholesale price  
  - Product description/specifications (if available)
  - Bottom safe area inset: insets.bottom + Spacing.xl
- **Dismiss**: Swipe down or tap close button

### 5. Settings Screen
- **Purpose**: App configuration and information
- **Header**: 
  - Title: "Settings"
  - Transparent background
- **Layout**:
  - Root view: Scrollable form
  - Safe area insets: top = headerHeight + Spacing.xl, bottom = tabBarHeight + Spacing.xl
- **Components**:
  - Section: PDF Export Options (default filename format)
  - Section: About (app version, PGL contact info)
  - Section: Help (FAQ link placeholder)

## Design System

### Color Palette
**Primary Colors** (Red & White theme):
- Primary Red: `#DC143C` (Crimson red for PGL brand)
- Primary White: `#FFFFFF`
- Background: `#FFFFFF`
- Card Background: `#FFFFFF`

**Supporting Colors**:
- Text Primary: `#1A1A1A` (near black for readability)
- Text Secondary: `#666666` (medium gray)
- Border/Divider: `#E5E5E5` (light gray)
- Search Bar Background: `#F5F5F5` (off-white)
- Accent Red (active states): `#FF1744` (brighter red)

**Semantic Colors**:
- Success: `#4CAF50` (for confirmations)
- Error: `#F44336` (for alerts)

### Typography
**Font Family**: System default (SF Pro for iOS, Roboto for Android)

**Type Scale**:
- Heading Large: 28pt, Bold (screen titles)
- Heading Medium: 22pt, Semibold (section headers)
- Body Large: 17pt, Regular (product names)
- Body Regular: 15pt, Regular (descriptions)
- Price Large: 24pt, Bold (featured prices)
- Price Regular: 19pt, Semibold (standard price display)
- Caption: 13pt, Regular (metadata, labels)

### Visual Design

**Tab Bar**:
- Background: `#FFFFFF` with subtle top border (`#E5E5E5`)
- Active tab: Primary Red icon and label
- Inactive tab: Text Secondary gray
- Height: Standard system tab bar height

**Product Cards**:
- Background: `#FFFFFF`
- Border: 1px solid `#E5E5E5`
- Border radius: 12px
- Padding: 16px
- Spacing between cards: 12px
- Press state: Scale to 0.98, background to `#F9F9F9`
- NO drop shadow (keep clean and flat)

**Search Bar**:
- Background: `#F5F5F5`
- Border radius: 10px
- Height: 40px
- Icon: Feather "search" in Text Secondary
- Placeholder text: Text Secondary
- Clear button: Always visible when text present

**Price Display**:
- Retail price: Primary Red color, Price Large/Regular
- Wholesale price: Text Primary color, Price Regular
- Currency symbol: Same size and weight as price

**Buttons**:
- Primary action (PDF export): Solid Primary Red background, white text, 12px border radius
- Press state: Background to Accent Red
- Icon-only buttons (share, close): Feather icons in Primary Red, no background
- Press state for icons: Opacity to 0.6

**Empty States**:
- Centered illustration or icon (Feather "package" in Text Secondary)
- Message: Body Regular in Text Secondary
- "No products found" for search results

**Badges**:
- "Wholesale" indicator: Small pill with Primary Red background, white text, 6px border radius

**System Icons**: Use Feather icons from @expo/vector-icons
- Tab icons: "shopping-bag" (Retail), "briefcase" (Wholesale), "settings" (Settings)
- Search: "search"
- Share/Export: "share-2"
- Close: "x"

### Critical Assets
1. **PGL Logo**: Square logo asset for splash screen (PNG, 512x512px minimum, transparent background optional)
2. **Tab Bar Icons**: Use Feather system icons (no custom assets needed)

### Accessibility
- Minimum touch target: 44x44pt
- Color contrast ratio: 4.5:1 for text, 3:1 for UI components
- Search bar and price text must be easily readable
- VoiceOver labels for all interactive elements
- Dynamic type support for all text elements