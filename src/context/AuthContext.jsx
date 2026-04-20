import React, { useState, useEffect } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged, 
  signInWithPopup,
  sendPasswordResetEmail,
  updateProfile
} from 'firebase/auth';
import { auth, googleProvider } from '../services/firebase';
import { AuthContext } from './AuthContextData';

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(!auth);

  function signup(email, password, name) {
    if (!auth) throw new Error('Firebase not configured');
    return createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Automatically update the profile with the name
        return updateProfile(userCredential.user, {
          displayName: name
        }).then(() => userCredential);
      });
  }

  function login(email, password) {
    if (!auth) throw new Error('Firebase not configured');
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    if (!auth) throw new Error('Firebase not configured');
    return signOut(auth);
  }

  function resetPassword(email) {
    if (!auth) throw new Error('Firebase not configured');
    return sendPasswordResetEmail(auth, email);
  }

  function googleSignIn() {
    if (!auth || !googleProvider) throw new Error('Firebase not configured');
    return signInWithPopup(auth, googleProvider);
  }

  useEffect(() => {
    if (!auth) {
      console.log('Auth: Firebase not configured');
      return;
    }
    console.log('Auth: Setting up auth listener');
    const unsubscribe = onAuthStateChanged(auth, user => {
      console.log('Auth: onAuthStateChanged', { user: !!user });
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    login,
    signup,
    logout,
    resetPassword,
    googleSignIn
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
