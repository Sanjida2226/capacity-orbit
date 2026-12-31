# Capacity Orbit

Connecting Resources. Creating Opportunities.
Give what you have. Get what you need.

Domain C — SDG 17, target 17.16 only.
Team: Demo Leader, Demo Member 1, Demo Member 2.

Zero-money three-way resource swap circle for SME (main user), University and NGO partners. Youth browse internship/training opportunities free.

Resources: Internship Slot, Seminar Hall, Staff Training, Audience Reach, Mentor.
Demo cities: Dhaka, Chattogram, Sylhet. All organisations are fictional, simulated demo data labelled.

## Live
https://capacity-orbit.web.app

## Run
Open index.html, or deploy with Firebase Hosting:
firebase deploy
Public folder contains index.html.

## Backend
Firebase Auth (Email/Password + Google), Firestore, Hosting.
Collections: users, organisations, posts, requests, notifications, admins.
Firestore rules in firestore.rules.txt.
Matching runs in frontend JavaScript reading Firestore. No Cloud Functions, Storage, or separate API.

## Demo login
demo@capacityorbit.example / demo1234

## Match score
Category 40, Location 20, Date 15, Verification 15, Reliability 10. Circle score = minimum of three match scores. Design weights, not a trained model.

## Limitations
Simulated demo organisations/data. Delivery, trust rating and impact analytics are demo/limited. Admin verification needs admins/{uid} document created by project owner.

## AI disclosure
Generative AI tools were used for design, code assistance and documentation drafting. Team reviewed and selected final content. Simulated data is labelled in the app and docs.


## Project structure

- `index.html` - home page
- `login.html`, `partners.html`, `have-need.html`, `circle-finder.html`, `docs.html` - page files (each opens its section)
- `css/style.css` - site styles
- `js/app.js` - app logic
- `js/firebase.js` - Firebase browser setup
- `firestore.rules` - Firestore security rules


Admin login for judges: admin@capacityorbit.example / admin1234 (Demo Admin; recognised by an admins/{uid} document in Firestore).
