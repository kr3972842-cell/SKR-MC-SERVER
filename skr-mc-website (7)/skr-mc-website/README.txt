SKR MC SERVER - Login / Signup / Google / Feedback add-on
=========================================================
FILES (copy into your website folder, keep the same structure):
  login.html  signup.html  feedback.html
  css/auth.css   js/auth.js   js/feedback.js   js/firebase-config.js
  assets/logo.svg (replace with your own cube logo file if you like)

ADD TO YOUR EXISTING index.html NAVBAR:
  <a class="btn btn-outline" data-auth="out" href="login.html">Login</a>
  <span data-auth="in" class="hidden">Hi, <b data-user-name></b></span>
  <a href="feedback.html">Feedback</a>
  <a href="#" data-auth="in" class="hidden" data-logout>Logout</a>
And before </body> in index.html:
  firebase scripts (copy the 4 <script> lines from login.html <head>) + <script src="js/auth.js"></script>
  (also add css/auth.css, or copy the .hidden{display:none!important} rule into your CSS)

MODES
  DEMO (default): works instantly, accounts saved in the browser only. Good for testing.
  LIVE: fill js/firebase-config.js (steps are written inside that file).
        This turns on REAL real email accounts, password-reset email, and cloud feedback.

FIREBASE FIRESTORE RULES for feedback (Firestore -> Rules):
  rules_version='2'; service cloud.firestore { match /databases/{d}/documents {
    match /feedback/{id} { allow read: if true; allow create: if request.resource.data.message.size() < 1001; } } }

NOTE: Google sign-in will not work when opening the file by double-click (file://).
      In VS Code use the "Live Server" extension (http://localhost) .

UPDATE: index.html is now included (full home page: hero, copy-IP button, live status, features, how to join, gallery, feedback link).
GALLERY: put your screenshots in assets/screenshots/ named 1.jpg, 2.jpg ... 19.jpg - they show up automatically.

PAGES: index, about, rules, gallery, login, signup (create account), feedback, account (profile, needs login).
All pages share the same navbar. Edit rules.html / about.html text to match your server.

GALLERY PHOTOS + VIDEOS:
  Photos: put in assets/screenshots/  (named 1.jpg, 2.jpg ... OR list your own names in js/gallery-data.js)
  Videos: put .mp4 in assets/videos/  (named 1.mp4, 2.mp4 ... OR list names in js/gallery-data.js)
  Tip: compress big screen recordings (use HandBrake) so the website loads fast.
