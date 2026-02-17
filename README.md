🏥 Rooster Manager

A modern healthcare roster management mobile application built with Expo + React Native.

The app allows healthcare teams to manage shifts, create teams/groups, upload avatars, and visualize schedules in a clean, production-ready interface.

✨ Features

📅 Timeline-based shift visualization

➕ Create & manage shifts

👥 Create teams & groups

🖼 Avatar upload with image picker

🌐 API integration (Axios)

🗂 Global state management with Zustand

🎨 Modern UI (NativeWind + Lucide Icons)

📱 iOS, Android, and Web support via Expo Router

🛠 Tech Stack
📱 Core

Expo SDK 54

React Native 0.81

React 19

TypeScript

🧭 Navigation

Expo Router

React Navigation (Native Stack + Bottom Tabs)

🎨 UI & Styling

NativeWind (Tailwind for React Native)

TailwindCSS

Lucide React Native (icons)

Expo Blur

Expo Haptics

Expo Image

React Native Safe Area Context

React Native Gesture Handler

React Native Reanimated

React Native Screens

📦 State Management

Zustand

🌐 Networking

Axios

📆 Date & Time

date-fns

@react-native-community/datetimepicker

🗄 Storage & Security

Async Storage

Expo Secure Store

🖼 Media Handling

Expo Image Picker

🔔 UX Utilities

React Native Toast Message

use-debounce

🌍 Web Support

React Native Web

🧰 Dev Tooling

ESLint (Expo config)

TypeScript

📦 Installation
npm install


or

yarn

🚀 Running the App

Start Expo:

npm start


Run on specific platforms:

npm run android
npm run ios
npm run web

⚙️ API Configuration

The app reads the API URL from Expo config:

import Constants from 'expo-constants'

export const ApiUrl = Constants.expoConfig?.extra?.apiBaseUrl

🔧 Configure API Base URL

Open:

app.json


Add:

{
  "expo": {
    "extra": {
      "apiBaseUrl": "http://192.168.1.5:5000"
    }
  }
}


⚠️ Important:

Do NOT use localhost when testing on a physical device

Use your computer’s local IP instead

After editing:

npx expo start -c

🖼 Avatar Upload (Multipart)

Image uploads use:

Expo Image Picker

FormData

Axios multipart request

Correct file format:

formData.append('file', {
  uri: asset.uri,
  name: asset.fileName || `avatar-${Date.now()}.jpg`,
  type: asset.mimeType || 'image/jpeg',
} as any)


⚠️ Never manually set Content-Type: multipart/form-data.
Axios handles it automatically.

🧠 State Management (Zustand)

Example store structure:

import { create } from 'zustand'

export const useRosterStore = create((set) => ({
  shifts: [],
  setShifts: (data) => set({ shifts: data }),
}))

📁 Suggested Project Structure
src/
 ├── app/ (Expo Router screens)
 ├── Constants/
 ├── hooks/
 ├── src/
     └──features/
 │   └── publications/
 │   └── roster/
 │       ├── components/
 │       ├── store/
 │       ├── hooks/
 │       └── services/
     └──services/
 ├── shared/
 │   ├── theme/
 │   └── utils/
 └── services/
 ├── store/
 ├── types/
 ├── utils/

🔥 Common Issues
❌ Network Error
Cause:

Using localhost on a physical device.

Fix:

Replace with:

http://YOUR_LOCAL_IP:5000

❌ Android HTTP Blocked

Add to app.json:

{
  "expo": {
    "android": {
      "usesCleartextTraffic": true
    }
  }
}


Restart Expo.

❌ API URL Undefined

Make sure:

expo.extra.apiBaseUrl exists

You restarted Expo with -c

You are not relying on hot reload


👨‍💻 Project Name

Rooster Manager

Built with modern Expo architecture and scalable state management.