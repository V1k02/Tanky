/* Accounts and the weekly leaderboard use Firebase (free Spark plan).
   Until this is filled in, Tanky works as before and only saves on this device.
   Setup steps: see "Accounts and leaderboard setup" in README.md.
   Replace null below with the firebaseConfig object from the Firebase console, for example:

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
window.TANKY_FIREBASE = null;
