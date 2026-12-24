// Google sign-in and progress sync. Needs window.kanaProgress (practice.js) and mergeProgress (merge.js).
const SDK = 'https://www.gstatic.com/firebasejs/12.7.0';
const UPLOAD_DELAY_MS = 3000;

// The web config is public by design; access is limited by the Firestore security rules.
const firebaseConfig = {
  apiKey: 'AIzaSyA6Ga8-VpCVeJWryzeG7IkkMBv5dYnHTmE',
  authDomain: 'kana-study-80848.firebaseapp.com',
  projectId: 'kana-study-80848',
  storageBucket: 'kana-study-80848.firebasestorage.app',
  messagingSenderId: '355950959902',
  appId: '1:355950959902:web:7c8e5613994b9c00d67d0f',
};

const button = document.getElementById('signIn');
const status = document.getElementById('syncStatus');

async function start() {
  const [{ initializeApp }, auth, store] = await Promise.all(
    ['firebase-app.js', 'firebase-auth.js', 'firebase-firestore.js'].map(file => import(`${SDK}/${file}`)));
  const app = initializeApp(firebaseConfig);
  const session = auth.getAuth(app);
  const db = store.getFirestore(app);
  let timer = null;

  const report = (message, error) => {
    status.textContent = error ? `${message} (${error.code || error.message})` : message;
    if (error) console.error(message, error);
  };

  async function sync() {
    clearTimeout(timer);
    const user = session.currentUser;
    if (!user) return;
    const ref = store.doc(db, 'users', user.uid);
    try {
      const merged = await store.runTransaction(db, async transaction => {
        const snapshot = await transaction.get(ref);
        const remote = snapshot.exists() ? JSON.parse(snapshot.data().progress) : null;
        const result = mergeProgress(window.kanaProgress.get(), remote);
        transaction.set(ref, { progress: JSON.stringify(result), updated: Date.now() });
        return result;
      });
      // Merge again: you may have answered more while this was running.
      window.kanaProgress.set(mergeProgress(window.kanaProgress.get(), merged));
      report(`Synced as ${user.email}`);
    } catch (error) {
      report('Could not sync; progress is still saved in this browser', error);
    }
  }

  auth.onAuthStateChanged(session, user => {
    button.textContent = user ? 'Sign out' : 'Sign in with Google';
    if (user) sync();
    else report('Sign in to keep progress across devices.');
  });

  button.addEventListener('click', async () => {
    try {
      if (session.currentUser) await auth.signOut(session);
      else await auth.signInWithPopup(session, new auth.GoogleAuthProvider());
    } catch (error) {
      report('Sign-in did not work', error);
    }
  });

  document.addEventListener('progress-saved', () => {
    clearTimeout(timer);
    timer = setTimeout(sync, UPLOAD_DELAY_MS);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') sync();
  });

  document.getElementById('account').hidden = false;
}

start().catch(error => {
  console.error('Sign-in could not load', error);
  document.getElementById('account').hidden = false;
  button.hidden = true;
  status.textContent = 'Sign-in could not load; progress is saved in this browser.';
});
