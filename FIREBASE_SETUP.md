# Firebase Setup Instructions

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or select an existing project
3. Follow the setup wizard

## Step 2: Enable Firestore Database

1. In your Firebase project, go to **Firestore Database** in the left sidebar
2. Click **Create database**
3. Choose **Start in test mode** (for development)
4. Select a location for your database
5. Click **Enable**

## Step 3: Get Your Firebase Configuration

1. In Firebase Console, click the gear icon ⚙️ next to "Project Overview"
2. Select **Project settings**
3. Scroll down to **Your apps** section
4. Click the **Web** icon (`</>`) to add a web app
5. Register your app (give it a nickname)
6. Copy the `firebaseConfig` object

## Step 4: Update firebase-config.js

Open `firebase-config.js` and replace the placeholder values with your actual Firebase configuration:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",                    // Replace with your apiKey
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",  // Replace with your authDomain
    projectId: "YOUR_PROJECT_ID",              // Replace with your projectId
    storageBucket: "YOUR_PROJECT_ID.appspot.com",   // Replace with your storageBucket
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",  // Replace with your messagingSenderId
    appId: "YOUR_APP_ID"                       // Replace with your appId
};
```

## Step 5: Set Firestore Security Rules (Important!)

1. Go to **Firestore Database** > **Rules** tab
2. Update the rules to allow read/write (for testing):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /locations/{document=**} {
      allow read, write: if true;  // For testing only - update for production!
    }
  }
}
```

3. Click **Publish**

**⚠️ Note:** The above rule allows anyone to read/write. For production, implement proper authentication and security rules.

## Step 6: Test It!

1. Open `index.html` in your browser
2. Click "Get My Location"
3. Allow location access
4. Check the console - you should see "Location saved to Firebase!"
5. Go to Firebase Console > Firestore Database to see your saved locations

## Viewing Saved Locations

You can view all saved locations in:
- **Firebase Console** > **Firestore Database** > **locations** collection

Or use the console functions:
- `getAllLocations()` - Get all saved locations
- `getLatestLocation()` - Get the most recent location

## Troubleshooting

- **"Firebase is not defined"**: Make sure Firebase SDK scripts are loaded before your config file
- **Permission denied**: Check Firestore security rules
- **CORS errors**: Make sure you're using the correct Firebase project configuration
