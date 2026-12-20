/* Accounts and the weekly leaderboard use Firebase (free Spark plan).
   Without a config, Tanky works as before and only saves on this device.
   Setup steps: see "Accounts and leaderboard setup" in README.md.
   The object at the bottom is the firebaseConfig from the Firebase console. Its format:

   window.TANKY_FIREBASE = {
     apiKey: "AIza...",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project",
     storageBucket: "your-project.firebasestorage.app",
     messagingSenderId: "1234567890",
     appId: "1:1234567890:web:abc123"
   };

   These values are not secret: they only say which Firebase project to talk to.
   The rules in firestore.rules decide what anyone can read or write. */
window.TANKY_FIREBASE = {
  apiKey: "AIzaSyDzP4sNGWXLHNze1XELd3VKr8uRsfWTUpg",
  authDomain: "tanky-6d3f3.firebaseapp.com",
  projectId: "tanky-6d3f3",
  storageBucket: "tanky-6d3f3.firebasestorage.app",
  messagingSenderId: "1006772921262",
  appId: "1:1006772921262:web:d84c27929a50d604301e3f"
};
