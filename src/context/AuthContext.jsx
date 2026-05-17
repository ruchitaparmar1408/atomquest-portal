import { createContext, useEffect, useState } from 'react';
import { subscribeToAuth, getDocument, COLLECTIONS } from '../firebase';
import { ROLES } from '../utils';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToAuth(async (firebaseUser) => {
      setUser(firebaseUser);

      if (firebaseUser) {
        const profile = await getDocument(COLLECTIONS.USERS, firebaseUser.uid);
        setUserProfile(
          profile ?? {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            role: ROLES.EMPLOYEE,
            displayName: firebaseUser.email?.split('@')[0],
          }
        );
      } else {
        setUserProfile(null);
      }

      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    user,
    userProfile,
    loading,
    isAuthenticated: Boolean(user),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
