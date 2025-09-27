
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
// Fix: Added onDisconnect to imports to resolve usage in GameRoom.tsx.
import { getDatabase, ref, set, get, update, onValue, off, serverTimestamp, onDisconnect } from 'firebase/database';
import { User } from 'firebase/auth';
import type { PlayerData } from '../types';

const firebaseConfig = {
  apiKey: "AIzaSyDip7RkFJTuCt-uDBgkZta5mxcTB69TccI",
  authDomain: "shkleetha.firebaseapp.com",
  databaseURL: "https://shkleetha-default-rtdb.firebaseio.com",
  projectId: "shkleetha",
  storageBucket: "shkleetha.firebasestorage.app",
  messagingSenderId: "850319050458",
  appId: "1:850319050458:web:c7db8067b9afbd830147e3",
  measurementId: "G-6D7V2DL3FR"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);
const provider = new GoogleAuthProvider();

export const signInWithGoogle = async (): Promise<User> => {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    // Check if user exists in the database
    const userRef = ref(db, `users/${user.uid}`);
    const snapshot = await get(userRef);
    if (!snapshot.exists()) {
        // Create new user data
        const newUser: PlayerData = {
            uid: user.uid,
            name: user.displayName || 'لاعب جديد',
            avatar: '😎',
            coins: 100,
            ownedAvatars: ['😎'],
            ownedSounds: [],
            ownedPowerUps: {
                doubleCoins: 0,
                aiAssist: 0,
                addVote: 0
            }
        };
        await set(userRef, newUser);
    }
    return user;
};

export const logOut = () => {
    return signOut(auth);
};

export const onAuthChange = (callback: (user: User | null) => void) => {
    return onAuthStateChanged(auth, callback);
};


// Fix: Added onDisconnect to exports to resolve usage in GameRoom.tsx.
export { auth, db, ref, set, get, update, onValue, off, serverTimestamp, onDisconnect };