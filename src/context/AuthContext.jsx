import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config'; // Import auth and db from config

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLibrarian, setIsLibrarian] = useState(false);
  const [loading, setLoading] = useState(true);

  // 1. Google Sign-In Function
  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Google Sign-In Error:", error);
    }
  };

  // 2. Sign-Out Function
  const logout = () => {
    return signOut(auth);
  };

  // 3. Effect to check authentication state and librarian status
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setIsLibrarian(false); // Reset status

      if (currentUser) {
        // Check if the user's UID exists in the 'librarians' collection
        const librarianRef = doc(db, "librarians", currentUser.uid);
        const docSnap = await getDoc(librarianRef);

        if (docSnap.exists()) {
          // User is a verified librarian!
          setIsLibrarian(true);
        }
      }

      setLoading(false);
    });

    // Clean up subscription
    return () => unsubscribe();
  }, []);

  const value = {
    user,
    isLibrarian,
    loading,
    signInWithGoogle,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};