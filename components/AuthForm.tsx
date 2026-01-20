"use client";

import ROUTES from "@/routes";
import { signIn } from "next-auth/react";
import { FaGithub } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { Bounce, toast } from "react-toastify";

function AuthForm() {
  const oAuthSignIn = async (type: "google" | "github") => {
    try {
      await signIn(type, {
        redirectTo: ROUTES.HOME,
      });
    } catch (e) {
      if (e instanceof Error) {
        toast.error(e.message, {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });
      }
    }
  };
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-1 sm:pt-2">
      <button
        onClick={() => oAuthSignIn("google")}
        className="flex w-full items-center justify-center gap-3 rounded-md border border-accent/70 px-4 py-2.5 text-sm text-white/90 hover:bg-white/5 transition"
      >
        <FcGoogle size={18} />
        Login with Google
      </button>

      <button
        onClick={() => oAuthSignIn("github")}
        className="flex w-full items-center justify-center gap-3 rounded-md border border-accent/70 px-4 py-2.5 text-sm text-white/90 hover:bg-white/5 transition"
      >
        <FaGithub size={18} />
        Login with Github
      </button>
    </div>
  );
}

export default AuthForm;
