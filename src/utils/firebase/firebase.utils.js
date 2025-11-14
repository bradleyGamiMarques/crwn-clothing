import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyBQsjQ6X_YTa47A3YIEFkgkypIbPr1pm9I',
  authDomain: 'crwn-clothing-db-ac034.firebaseapp.com',
  projectId: 'crwn-clothing-db-ac034',
  storageBucket: 'crwn-clothing-db-ac034.firebasestorage.app',
  messagingSenderId: '301303881698',
  appId: '1:301303881698:web:5ad4b840dc791c7c65e3bb',
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
const provider = new GoogleAuthProvider();
provider.setCustomParameters({
  prompt: 'select_account',
});

export const auth = getAuth();
export const signInWithGooglePopup = () => signInWithPopup(auth, provider);

export const db = getFirestore();

export const createUserDocumentFromAuth = async (userAuth) => {
  const userDocRef = doc(db, 'users', userAuth.uid);
  const userSnapshot = async getDoc(userDocRef);
};
