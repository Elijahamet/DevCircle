# DevCircle 🇬🇭

> **Connect. Learn. Share. Grow.**  
> The premier mobile community platform for Ghanaian software developers, programmers, designers, tech students, and technology enthusiasts across Accra, Kumasi, and beyond.

---

## 🌟 Overview

**DevCircle** is a modern, high-performance mobile application engineered to empower Ghana's thriving software ecosystem. Developers can showcase open-source projects, share technical knowledge, ask architecture questions, network with peers, join tech hubs, and access local developer opportunities.

The frontend is built with a mobile-first, dark developer aesthetic reminiscent of high-end engineering tools (Linear, Discord, Raycast), powered by reactive local persistence and physics-based micro-interactions.

---

## 🎨 Brand Identity & Design System

| Element | Color | Hex | Description |
|---|---|---|---|
| **Deep Navy** | Background | `#07111F` | Main dark background |
| **Electric Green** | Primary Accent | `#19E68C` | Primary buttons, active tabs, highlights |
| **Slate** | Card Surface | `#182536` | Card backgrounds, dialogs, inputs |
| **White** | Text Primary | `#F8FAFC` | Primary headings and text |
| **Muted Grey** | Text Secondary | `#94A3B8` | Subtitles and meta tags |
| **Border Slate** | Outline | `#263548` | Dividers, card strokes, borders |

* **Dynamic Theming:** Seamless reactive support for both **Dark Mode** and **Light Mode** across all screens, cards, modals, and headers.

---

## 🚀 Key Features

### 1. 📱 Onboarding & Introduction
- Interactive 3-slide introduction introducing Ghanaian developer networking, project showcases, and career growth.
- One-tap **Skip**, **Next**, and **Get Started** navigation.
- Accessible directly on initial load and following user logout.

### 2. ⚡ Home Feed & Category Filters
- Horizontally scrollable topic pills: *For You*, *Following*, *Ghana Tech 🇬🇭*, *Web Dev*, *Mobile Dev*, *AI & ML*, *Career*.
- High-performance feed rendering with `@shopify/flash-list`.
- Featured Community Banner highlighting flagship events (e.g., Accra DevFest 2026).

### 3. 📝 Rich Post Creation & Media
- Create 5 post formats: **Discussions**, **Questions**, **Code Snippets**, **Project Showcases**, and **Resources**.
- **Code Editor Snippets:** Multi-language syntax formatting for TypeScript, JavaScript, Python, Go, and Java.
- **Photo Attachments:** High-resolution project image attachments with curated Ghanaian tech presets.
- **Video Demo Walkthroughs:** Video demo attachments with duration tags, custom URLs, and presets (e.g., Paystack MoMo webhooks, Trotro GPS trackers).
- **Direct Community Publishing:** Select an active developer group to publish directly into its feed.

### 4. 👥 Developer Communities & Groups
- Comprehensive group directory (`/communities`) with category filtering (Frontend & Mobile, Fintech, AI & Data Science, DevOps, Campus).
- **1-Tap Join / Leave** toggle with local persistence.
- Dedicated group hubs (`/community/[id]`) featuring community banner, creator details, discussion feed, and a floating **+ Post in Group** button.
- Built-in **Create Community Modal** with category selection, topic tags, and brand preset banners.

### 5. 💬 Post Details & Author Controls
- Deep post view with full content, code highlighting, and interactive media player.
- **Author Deletion:** Post authors can delete their posts directly from the card dropdown menu or header with confirmation.
- Interactive comments and nested replies.

### 6. 👤 Developer Profile & Connections
- Comprehensive developer profiles (`/profile` & `/profile/[username]`).
- Profile tabs: **Posts**, **Projects**, and **About**.
- Interactive **Followers** and **Following** modals with search and 1-tap follow toggling.
- 2-Column media grid featuring both picture posts and video demo posts with badge indicators.

### 7. 💥 Massive Animations & Micro-Interactions
- **Reaction Shockwaves (`ReactionBurst.tsx`):** Radial shockwaves and 6 orbiting particle sparks when tapping Like or Bookmark.
- **Celebration Confetti Modal (`CelebrationModal.tsx`):** 16 rotating multicolor confetti particles and spring-bouncing checkmark on post publishing and community creation.
- **Tactile Spring Buttons (`Button.tsx`):** Press-down scale (`0.95`) and bouncy spring release (`1.0`) across all buttons.
- **Radar Tech Logo (`DevCircleLogo.tsx`):** Pulsing electromagnetic radar wave and 360° spring wobble on tap.
- **Pulsing FAB:** Central Create (`+`) tab button in the bottom navigation with a breathing glowing aura.

---

## 🛠️ Technology Stack

- **Framework:** [Expo](https://expo.dev) SDK 58
- **Runtime:** React Native 0.88 & React 19
- **Navigation:** [Expo Router](https://docs.expo.dev/router/introduction/) (File-based navigation)
- **Language:** TypeScript 6.0
- **Lists:** [@shopify/flash-list](https://shopify.github.io/flash-list/)
- **Images:** [expo-image](https://docs.expo.dev/versions/latest/sdk/image/)
- **Persistence:** [@react-native-async-storage/async-storage](https://github.com/react-native-async-storage/async-storage)
- **Icons:** [@expo/vector-icons](https://icons.expo.fyi/) (Ionicons)
- **Linting & Types:** ESLint (`eslint-config-expo`) & TypeScript compiler (`tsc`)

---

## 💻 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or bun

### Installation

```bash
# Clone repository
git clone https://github.com/Elijahamet/DevCircle.git
cd DevCircle

# Install dependencies
npm install
```

### Running the App

```bash
# Start Metro bundler (Web & Mobile)
npx expo start --web

# Start for Web directly
npm run web

# Start on Android emulator / device
npm run android

# Start on iOS simulator
npm run ios
```

Open [http://localhost:8081](http://localhost:8081) in your browser, or scan the terminal QR code in **Expo Go** on iOS or Android.

---

## 🧪 Verification & Quality Assurance

```bash
# Run TypeScript typecheck
npx tsc --noEmit

# Run ESLint
npx expo lint
```

Both pass with **0 errors and 0 warnings**.

---

## 📄 License

DevCircle is open-source under the MIT License.
