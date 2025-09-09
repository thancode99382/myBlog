"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { User, onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/firebase/config";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  logout: async () => {},
});

export const useAuth = () => {

  return useContext(AuthContext);

};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("AuthProvider - Setting up auth listener");
    
    // Check initial auth state immediately
    const currentUser = auth.currentUser;
    console.log("AuthProvider - Initial auth.currentUser:", currentUser);
    
    if (currentUser) {
      console.log("AuthProvider - Setting initial user:", currentUser.email);
      setUser(currentUser);
      setLoading(false);
      return;
    }

    // Set up auth state listener
    console.log("AuthProvider - Setting up onAuthStateChanged listener");
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log("AuthProvider - onAuthStateChanged fired with user:", user?.email || "null");
      setUser(user);
      setLoading(false);
    });

    // Fallback timeout in case the listener doesn't fire
    const timeoutId = setTimeout(() => {
      console.log("AuthProvider - Timeout reached, forcing loading to false");
      setLoading(false);
    }, 2000);

    return () => {
      console.log("AuthProvider - Cleaning up listener");
      clearTimeout(timeoutId);
      unsubscribe();
    };
  }, []);

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const value = {
    user,
    loading,
    logout,
  };

  console.log("AuthProvider - Rendering with state:", { user: user?.email || null, loading });

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
