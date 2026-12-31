# Capacity Orbit Frontend Ready

Beautiful clean HD frontend for https://capacity-orbit.web.app

## Run in VS Code
1. Open this folder in VS Code.
2. Right click `index.html` > Open with Live Server. Or double click index.html.

## Connect backend
Open `js/firebase-frontend.js` and paste the real `firebaseConfig` from Firebase Console > Project settings > Your apps.
Backend collections: `users`, `organisations`, `posts`, `requests`, `notifications`.
Auth: Firebase Auth email/password + Google (enable in Firebase Console).

## Deploy to Firebase Hosting
```
npm install -g firebase-tools
firebase login
firebase deploy --only hosting
```
This updates capacity-orbit.web.app. Do not change Firestore rules from frontend code.

## Files
- index.html - all pages (Home, Partners, Have/Need, Circle Finder, Docs, Login, Dashboard)
- css/style.css - main design
- css/clean.css - clean HD polish, easy to edit
- js/main.js - demo matching / circle logic
- js/firebase-frontend.js - backend connection
- assets/images/ - logo and photos

Team: Rohit (Leader), Khairun, Sanjida. SEU CS Spark 2026, Domain C, SDG 17.
