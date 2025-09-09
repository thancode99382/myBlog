"use client";
import { useRef, FormEvent, useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "@/firebase/config";
import { Dispatch, SetStateAction } from "react";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

type IProp = {
  translate: Boolean;
  loader: Boolean;
  setTranslate: Dispatch<SetStateAction<boolean>>;
  setLoader: Dispatch<SetStateAction<boolean>>;
};

export default function Signup(prop: IProp) {
  // Create refs for the input fields
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  // State for error handling
  const [error, setError] = useState<string>("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(""); // Clear previous errors

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    // Basic validation
    if (!name || !email || !password) {
      setError("Vui lòng điền đầy đủ thông tin");
      return;
    }

    if (password.length < 6) {
      setError("Mật khẩu phải có ít nhất 6 ký tự");
      return;
    }

    prop.setLoader(true);

    try {
      // Create user with Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // Update user profile with display name
      await updateProfile(userCredential.user, {
        displayName: name,
      });

      // Reset form fields
      if (nameRef.current) nameRef.current.value = "";
      if (emailRef.current) emailRef.current.value = "";
      if (passwordRef.current) passwordRef.current.value = "";

      // Switch to login form
      prop.setTranslate(!prop.translate);
      prop.setLoader(false);
      
    } catch (error: any) {
      prop.setLoader(false);
      
      // Handle Firebase Auth errors
      switch (error.code) {
        case 'auth/email-already-in-use':
          setError("Email này đã được sử dụng");
          break;
        case 'auth/invalid-email':
          setError("Email không hợp lệ");
          break;
        case 'auth/weak-password':
          setError("Mật khẩu quá yếu");
          break;
        case 'auth/network-request-failed':
          setError("Lỗi kết nối mạng");
          break;
        default:
          setError("Đăng ký thất bại. Vui lòng thử lại");
      }
    }
  };

  const handleFocus = () => {
    setError(""); // Clear error when user starts typing
  };

  return (
<> 

    {prop.loader?(
      <LoadingSpinner />
    ):(<form
        onSubmit={handleSubmit}
        className={`w-full flex flex-col justify-center items-center gap-6 ${
          prop.translate ? "-translate-x-full" : "-translate-x-0"
        }  transition-all duration-700 ease-in-out`}
      >
        <div className="font-bold md:text-6xl text-2xl">Tạo tài khoản</div>
        
        {error && (
          <div className="text-red-600 text-center bg-red-50 p-3 rounded-lg border border-red-200 w-52 md:w-96">
            {error}
          </div>
        )}
        
        <div>
          <label htmlFor="name" className="sr-only">Tên</label>
          <input
            id="name"
            ref={nameRef}
            name="name"
            onFocus={handleFocus}
            className="bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#533BAD] focus:border-transparent py-4 px-4 rounded-lg w-52 md:w-96"
            placeholder="Nhập tên"
            type="text"
            required
          />
        </div>
        <div>
          <label htmlFor="email" className="sr-only">Email</label>
          <input
            id="email"
            ref={emailRef}
            name="email"
            onFocus={handleFocus}
            className="bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#533BAD] focus:border-transparent py-4 px-4 rounded-lg w-52 md:w-96"
            placeholder="Nhập email"
            type="email"
            required
          />
        </div>
        <div>
          <label htmlFor="password" className="sr-only">Mật khẩu</label>
          <input
            id="password"
            ref={passwordRef}
            name="password"
            onFocus={handleFocus}
            className="bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#533BAD] focus:border-transparent py-4 px-4 rounded-lg w-52 md:w-96"
            placeholder="Nhập mật khẩu (ít nhất 6 ký tự)"
            type="password"
            required
            minLength={6}
          />
        </div>
        <button
          type="submit"
          className="border px-8 py-2 rounded-lg text-white transition-all ease-in-out duration-200 bg-[#533BAD] hover:bg-[#433a8d] disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={prop.loader}
        >
          Đăng ký
        </button>
      </form>) }
      </>
  );
}
