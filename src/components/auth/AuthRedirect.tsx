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

  useEffect(() => {

  console.log(">>>>user_authRedirect",user)
  
    if (!loading && user) {
      router.push(redirectTo);
    }
  }, [user, loading, router, redirectTo]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (user) {
    return null; // Redirect will happen in useEffect
  }

  return <>{children}</>;
};
