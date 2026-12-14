// ====== FIREBASE SETUP (needed for real email accounts + cloud feedback) ======
// 1. console.firebase.google.com -> Add project -> Add Web app -> copy the config here
// 2. Authentication -> Sign-in method -> enable "Email/Password"
// 3. Authentication -> Settings -> Authorized domains -> add your website domain
// 4. (Optional) Firestore Database -> create, for storing feedback
// Until you fill this, the site runs in DEMO mode (accounts stored in the browser only).
window.SKR_FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  appId: "YOUR_APP_ID"
};
