# Todo App with Biometric Authentication 🔐

A secure and elegant **Todo application** built with **React Native** and **Expo** that features **biometric authentication** for enhanced privacy and security.

---

## APP UI 📷

<img width="770" height="826" alt="image" src="https://github.com/user-attachments/assets/17a5f443-7872-4db0-9254-6264cd8b90e6" />

---

## Features ✨

- 🔐 **Biometric Authentication**: Secure your todos with fingerprint or face recognition  
- 📱 **Cross-Platform**: Works on iOS and Android devices  
- 🎨 **Sleek UI**: Modern and intuitive user interface  
- 🔍 **Search Functionality**: Quickly find your todos  
- 💾 **Local Storage**: Data persists using AsyncStorage  
- ✨ **Smooth Animations**: Enjoy fluid transitions and interactions  
- 📋 **Basic CRUD Operations**: Create, read, update, and delete todos  

---

## Prerequisites 📦

Before running this application, ensure you have:

- **Node.js** (version 14 or higher)  
- **Expo CLI** installed globally:  

  ```
  npm install -g expo-cli
  ```
- iOS Simulator (for iOS development) or Android Studio (for Android development)
- For biometric authentication: A device with fingerprint scanner or facial recognition capabilities

---

## Installation 🚀

1. Clone or download the project files
2. Navigate to the project directory
3. Install dependencies:

```
npm install
```
4. Start the development server:

```
expo start
```
5. Run on your preferred platform:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Or scan the QR code with Expo Go app on your physical device

---

## Usage ✅

1. Upon launching the app, you'll be greeted with an authentication screen
2. Use your device's biometric authentication (fingerprint or face recognition) to unlock the app
3. If biometrics aren't available, use the fallback passcode option
4. Once authenticated, you can:
   - View your todo list
   - Add new todos using the input at the bottom
   - Mark todos as complete using the checkboxes
   - Delete todos using the trash icon
   - Search through your todos using the search bar

---

## Project Structure 📂

```
src/
  components/     # Reusable components
  screens/        # App screens
  utils/          # Utility functions
  assets/         # Images, fonts, etc.
App.js            # Main application component
```

---

## Dependencies 🛠️

### This project uses the following major dependencies:
   - React Native
   - Expo
   - Expo Local Authentication (for biometric auth)
   - React Navigation
   - Async Storage (for data persistence)
   - Expo Vector Icons
   - Expo Checkbox

--- 

## Contributing 🤝

Contributions are welcome! Please feel free to submit a Pull Request.
