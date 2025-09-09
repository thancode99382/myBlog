"use client";

import { useState, useEffect } from "react";
import Login from "./login";
import Signup from "./signup";
import LayoutEmpty from "@/components/layout/layoutEmpty/LayoutEmpty";
import { useAuth, AuthProvider } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

function LoginPageContent() {
  const [translate, setTranslate] = useState(false);
  const [loader, setLoader] = useState(false);
  const { user, logout, loading } = useAuth();
  const router = useRouter();
  
  console.log("Login Page - Auth state:", { user: user?.email || null, loading });
  
  const handleChange = () => {
    setTranslate(!translate);
  };

  // Temporary debug info and logout button
  const handleLogout = async () => {
    try {
      await logout();
      console.log("Logged out successfully");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Handle redirect for authenticated users
  useEffect(() => {
    if (!loading && user) {
      console.log("Login Page - Redirecting authenticated user to home");
      router.push("/");
    }
  }, [user, loading, router]);

  // Show loading state
  if (loading) {
    console.log("Login Page - Showing loading state");
    return <LoadingSpinner />;
  }

 

  console.log("Login Page - Showing login/signup forms");
  return (
    <LayoutEmpty>
      <div className="relative flex justify-center items-center w-full  h-screen">
        <div className="w-full   overflow-hidden ">
          <Login translate={translate} setTranslate={setTranslate}   loader={loader} setLoader ={setLoader} />
        </div>

        <div className="w-full   overflow-hidden ">
          <Signup setTranslate={setTranslate} translate={translate}  loader={loader} setLoader ={setLoader}/>
        </div>

        <div
          className={` text-white  flex justify-center  overflow-hidden items-center  absolute bg-[#533BAD]  h-screen w-1/2 left-0  transition-all duration-700 ease-in-out ${
            translate
              ? "translate-x-full  rounded-l-[200px]"
              : "translate-x-0  rounded-r-[200px]"
          }   `}
        >
          <div className=" absolute  inset-0  flex justify-center   items-center">
          
            <div className={ `flex gap-6 flex-col justify-center  ${translate?"translate-x-[1000px]":""}   absolute transition-all duration-700 ease-in-out  items-center`}>
              <div className="font-bold md:text-6xl text-2xl px-4"> Chào mừng trở lại! </div>
              <div className="font-light px-4">
                
                Nhập thông tin chi tiết để sử dụng các tính năng{" "}
              </div>
              <button
                onClick={handleChange}
                className="border px-4 py-2 rounded-lg hover:bg-white hover:text-black transition-all ease-in-out duration-200 "
              >
                {" "}
                Đăng nhập nào{" "}
              </button>
            </div>{" "}
                  {/* đăng kí */}
            <div className={ `flex gap-6 flex-col justify-center ${translate?"":"-translate-x-[1000px]"}    absolute transition-all duration-700 ease-in-out  items-center`}>
              <div className="font-bold md:text-6xl text-2xl px-4"> Xin chào! </div>
              <div className="md:font-light px-4">
                
                Nhập thông tin chi tiết để sử dụng các tính năng{" "}
              </div>
              <button
                onClick={handleChange}
                className="border px-4 py-2 rounded-lg hover:bg-white hover:text-black transition-all ease-in-out duration-200 "
              >
                {" "}
                Đăng kí nào{" "}
              </button>
            </div>{" "}
          </div>
        </div>
      </div>
    </LayoutEmpty>
  );
}

export default function Page() {
  return (
    <AuthProvider>
      <LoginPageContent />
    </AuthProvider>
  );
}
