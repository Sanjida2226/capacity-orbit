/* Firebase setup for the browser: auth and Firestore. */
// Capacity Orbit frontend <-> Firebase backend
// Paste the same firebaseConfig used by capacity-orbit.web.app below.
// Collections already used by backend: users, organisations, posts, requests, notifications.
export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "capacity-orbit.firebaseapp.com",
  projectId: "capacity-orbit",
  storageBucket: "capacity-orbit.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};
const ready = !firebaseConfig.apiKey.includes("PASTE");
if (!ready) {
  console.info("Capacity Orbit: demo mode. Add firebaseConfig to connect live backend.");
} else {
  const [{initializeApp},{getAuth,onAuthStateChanged},{getFirestore,collection,getDocs,addDoc,serverTimestamp}] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js"),
    import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js")
  ]);
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);
  window.CapacityOrbitBackend = { app, auth, db, collection, getDocs, addDoc, serverTimestamp,
    collections: ["users","organisations","posts","requests","notifications"] };
  onAuthStateChanged(auth, user => {
    document.body.classList.toggle("is-logged-in", !!user);
    const btn = document.getElementById("authNavBtn");
    if (btn && user) btn.textContent = user.displayName || user.email || "Dashboard";
  });
}
