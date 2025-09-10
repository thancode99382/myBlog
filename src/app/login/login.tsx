import { Dispatch, FormEvent, SetStateAction, useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/firebase/config";
import { useRouter } from "next/navigation";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

type IProp = {
  translate: Boolean;
  loader: Boolean;
  setLoader: Dispatch<SetStateAction<boolean>>;
  setTranslate: Dispatch<SetStateAction<boolean>>;
};

export default function Login(prop: IProp) {
  const [error, setError] = useState<string>("");
  const router = useRouter();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!email || !password) {
      setError("Vui lòng điền đầy đủ thông tin");
      return;
    }

    prop.setLoader(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/");
      prop.setLoader(false);
    } catch (error: any) {
      prop.setLoader(false);
      
      switch (error.code) {
        case 'auth/user-not-found':
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
          setError("Email hoặc mật khẩu không đúng");
          break;
        case 'auth/invalid-email':
          setError("Email không hợp lệ");
          break;
        case 'auth/too-many-requests':
          setError("Quá nhiều lần thử. Vui lòng thử lại sau");
          break;
        default:
          setError("Đăng nhập thất bại. Vui lòng thử lại");
      }
    }
  };

  const handleFocus = () => {
    setError("");
  };



  
  return (
    <>
      {" "}
      {prop.loader ? (
        <LoadingSpinner />
      ) : (
        <form
          onSubmit={handleSubmit}
          className={`  md:w-full flex flex-col justify-center items-center gap-6 ${
            prop.translate ? "translate-x-0" : "translate-x-full"
          }  transition-all duration-700 ease-in-out  `}
        >
          <div className="font-bold md:text-6xl text-2xl">Đăng nhập</div>
          
          {error && (
            <div className="text-red-600 text-center bg-red-50 p-3 rounded-lg border border-red-200 w-52 md:w-96">
              {error}
            </div>
          )}
          
          <div>
            <label htmlFor="login-email" className="sr-only">Email</label>
            <input
              id="login-email"
              onFocus={handleFocus}
              name="email"
              className="bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#533BAD] focus:border-transparent py-4 px-4 rounded-lg w-52 md:w-96"
              placeholder="Nhập email"
              type="email"
              required
            />
          </div>
          <div>
            <label htmlFor="login-password" className="sr-only">Mật khẩu</label>
            <input
              id="login-password"
              onFocus={handleFocus}
              name="password"
              className="bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#533BAD] focus:border-transparent py-4 px-4 rounded-lg w-52 md:w-96"
              placeholder="Nhập mật khẩu"
              type="password"
              required
            />
          </div>
          <button
            type="submit"
            className="border px-8 py-2 rounded-lg text-white transition-all ease-in-out duration-200 bg-[#533BAD] hover:bg-[#433a8d] disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={prop.loader}
          >
            Đăng nhập
          </button>
        </form>
      )}
    </>
  );
}
