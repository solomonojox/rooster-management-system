🏥 Rooster Manager

A modern healthcare roster management mobile app built with Expo + React Native.

Rooster Manager allows healthcare teams to manage shifts, create teams/groups, upload avatars, and visualize schedules in a clean, production-ready interface.

✨ Features

📅 Timeline-based shift visualization

➕ Create & manage shifts

👥 Create teams & groups

🖼 Avatar upload with image picker

🌐 API integration using Axios

🗂 Global state management with Zustand

🎨 Modern UI with NativeWind + Lucide Icons

📱 Runs on iOS, Android, and Web via Expo Router

🛠 Tech Stack
Core

Expo SDK 54

React Native 0.81

React 19

TypeScript

Navigation

Expo Router

React Navigation (Native Stack + Bottom Tabs)

UI & Styling

NativeWind (Tailwind for React Native)

TailwindCSS

Lucide React Native (icons)

Expo Blur, Haptics, Image

React Native Safe Area Context

React Native Gesture Handler

React Native Reanimated

React Native Screens

State Management

Zustand

Networking

Axios

Date & Time

date-fns

@react-native-community/datetimepicker

Storage & Security

Async Storage

Expo Secure Store

Media Handling

Expo Image Picker

UX Utilities

React Native Toast Message

use-debounce

Web Support

React Native Web

Dev Tooling

ESLint (Expo config)

TypeScript

📦 Installation
npm install
# or
yarn

🚀 Running the App
npm start
# Run on specific platforms
npm run android
npm run ios
npm run web

⚙️ API Configuration

The app reads the API URL from Expo config:

import Constants from 'expo-constants'

export const ApiUrl = Constants.expoConfig?.extra?.apiBaseUrl

Configure API Base URL

In app.json:

{
  "expo": {
    "extra": {
      "apiBaseUrl": "http://192.168.1.5:5000"
    }
  }
}

use https://fasma-superadmin.onrender.com as base url

📁 Project Structure
├── app/ (Expo Router screens) ├── Constants/ ├── hooks/ ├── src/ └──features/ │ └── publications/ │ └── roster/ │ ├── components/ │ ├── store/ │ ├── hooks/ │ └── services/ └──services/ ├── shared/ │ ├── theme/ │ └── utils/ └── services/ ├── store/ ├── types/ ├── utils/

🔥 Common Issues

❌ Network Error: Using localhost on a physical device. Use http://YOUR_LOCAL_IP:5000

❌ Android HTTP Blocked: Add in app.json:

{
  "expo": {
    "android": {
      "usesCleartextTraffic": true
    }
  }
}


❌ API URL Undefined: Ensure expo.extra.apiBaseUrl exists and restart Expo with -c (do not rely on hot reload)

👨‍💻 Project Summary

Rooster Manager is built with modern Expo architecture, scalable state management via Zustand, and follows best practices for clean, maintainable, and production-ready React Native applications.