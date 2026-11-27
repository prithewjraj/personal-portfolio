import {
  signInAnonymously,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

import { auth } from "./config";

const googleProvider = new GoogleAuthProvider();

// Visitor authentication
export const signInVisitor = async () => {
  try {
    // Reuse an existing anonymous visitor session.
    if (auth.currentUser?.isAnonymous) {
      return auth.currentUser;
    }

    // Switch from Google admin session to visitor session if necessary.
    if (auth.currentUser) {
      await signOut(auth);
    }

    const result = await signInAnonymously(auth);
    return result.user;
  } catch (error) {
    console.error("Visitor authentication failed:", error);
    throw error;
  }
};

// Admin authentication
export const signInAdmin = async () => {
  try {
    // Switch from anonymous visitor session to Google authentication.
    if (auth.currentUser?.isAnonymous) {
      await signOut(auth);
    }

    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error("Admin authentication failed:", error);
    throw error;
  }
};

// Admin logout
export const signOutUser = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Logout failed:", error);
    throw error;
  }
};

// Monitor authentication state
export const listenToAuthChanges = (callback) => {
  return onAuthStateChanged(auth, callback);
};