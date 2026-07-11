import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db, googleProvider } from "../firebase/config";

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const syncUserState = async (firebaseUser) => {
    if (!firebaseUser) {
      setUser(null);
      setAdmin(false);
      setLoading(false);
      return;
    }

    const userDocRef = doc(db, "users", firebaseUser.uid);
    const userDoc = await getDoc(userDocRef);
    const data = userDoc.exists() ? userDoc.data() : {};

    setUser({
      uid: firebaseUser.uid,
      email: firebaseUser.email,
      displayName: firebaseUser.displayName || data.displayName || firebaseUser.email?.split("@")[0],
      ...data,
    });
    setAdmin(Boolean(data.admin));
    setLoading(false);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      void syncUserState(firebaseUser);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const signup = async (name, email, password) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const trimmedName = name.trim();

    if (trimmedName) {
      await updateProfile(result.user, { displayName: trimmedName });
    }

    await setDoc(
      doc(db, "users", result.user.uid),
      {
        displayName: trimmedName || result.user.email?.split("@")[0] || "User",
        email,
        admin: false,
        createdAt: serverTimestamp(),
      },
      { merge: true }
    );

    return result;
  };

  const loginWithGoogle = async () => {
    const result = await signInWithPopup(auth, googleProvider);

    await setDoc(
      doc(db, "users", result.user.uid),
      {
        displayName: result.user.displayName || result.user.email?.split("@")[0] || "User",
        email: result.user.email,
        createdAt: serverTimestamp(),
      },
      { merge: true }
    );

    return result;
  };

  const logout = async () => {
    await signOut(auth);
  };

  const value = useMemo(
    () => ({ user, admin, loading, login, signup, loginWithGoogle, logout }),
    [user, admin, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }

  return context;
};
