import React from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

const Login = () => {
  const { user, signInWithGoogle } = useAuth();

  if (user) {
    return <Navigate to="/" />;
  }

  return (
    <div 
      className="relative flex h-screen w-screen flex-col bg-black md:items-center md:justify-center md:bg-transparent"
      style={{
        backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0.8) 100%), url('https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bca1-0758118ff77c/da3663a8-6f17-4886-9a2c-f69894e637f9/IN-en-20220502-popsignuptwoweeks-perspective_alpha_website_small.jpg')`,
        backgroundSize: "cover",
      }}
    >
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
        alt="Netflix"
        className="absolute left-4 top-4 w-32 cursor-pointer object-contain md:left-10 md:top-6 md:w-44"
      />

      <div className="relative mt-24 rounded bg-black/75 px-8 py-16 md:mt-0 md:max-w-md md:px-14">
        <h1 className="mb-8 text-3xl font-bold">Sign In</h1>
        
        <div className="space-y-4">
          <button
            onClick={signInWithGoogle}
            className="flex w-full items-center justify-center gap-2 rounded bg-white py-3 font-semibold text-black hover:bg-gray-200 transition-all"
          >
            <img src="https://www.google.com/favicon.ico" alt="google" className="h-5 w-5" />
            Continue with Google
          </button>
          
          <p className="text-gray-400 text-sm">
            This is a demonstration of Firebase Auth integration. Only Google Login is enabled as requested.
          </p>
        </div>

        <div className="mt-12 text-gray-400">
          New to Netflix? <span className="font-bold text-white hover:underline cursor-pointer">Sign up now.</span>
        </div>
        
        <p className="mt-4 text-xs text-gray-500">
          This page is protected by Google reCAPTCHA to ensure you're not a bot.
        </p>
      </div>
    </div>
  );
};

export default Login;
