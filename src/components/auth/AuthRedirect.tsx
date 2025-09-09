"use client";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

interface AuthRedirectProps {
  children: React.ReactNode;
  redirectTo?: string;
}

export const AuthRedirect = ({ 
  children, 
  redirectTo = "/" 
}: AuthRedirectProps) => {
  
  
  const { user, loading } = useAuth();
  const router = useRouter();

  // Debug logging to understand what's happening
  useEffect(() => {
    console.log("AuthRedirect - loading:", loading, "user:", user);
  }, [loading, user]);

  useEffect(() => {
    if (!loading && user) {
      console.log("AuthRedirect - Redirecting authenticated user to:", redirectTo);
      router.push(redirectTo);
    }
  }, [user, loading, router, redirectTo]);

  if (loading) {
    console.log("AuthRedirect - Showing loading state");
    return <LoadingSpinner />;
  }

  if (user) {
    console.log("AuthRedirect - User is authenticated, returning null for redirect");
    return null; // Redirect will happen in useEffect
  }

  console.log("AuthRedirect - User is not authenticated, showing children");
  return <>{children}</>;
};
