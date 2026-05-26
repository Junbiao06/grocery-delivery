import { useState } from "react";
import { BikeIcon, Lock, Mail, UserIcon } from "lucide-react";
import heroImage from "@/assets/hero.jpeg";
import { Link } from "react-router-dom";
import AppLoading from "@/components/ui/AppLoading";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      window.location.href = "/";
    }, 3000);
  };

  return (
    <>
      <div className="h-screen flex">
        {/* Left Container */}
        <div className="hidden md:block relative flex-1 h-screen bg-app-green">
          <img
            src={heroImage}
            alt=""
            className="absolute object-cover h-full w-full opacity-10"
          />
          <div className="flex flex-col h-full justify-center items-center gap-4 text-center">
            <h2 className="text-4xl font-semibold text-white">
              Welcome back to Instacart
            </h2>
            <p className="text-xl text-white/60 max-w-sm mx-auto">
              Fresh groceries and organic produce, delivered to your doorstep.
            </p>
          </div>
        </div>
        {/* Right Container */}
        <div className="flex-1 h-screen bg-app-cream px-4 overflow-hidden">
          <div className="flex flex-col items-center h-full w-full max-w-md mx-auto pt-18 gap-y-4">
            {/* Form Header */}
            <div className="flex flex-col justify-center items-center w-full gap-y-4">
              <Link to={"/"} className="flex items-center gap-x-2 mb-8">
                <BikeIcon className="size-8 text-app-green" />
                <span className="text-4xl font-semibold">Instacart</span>
              </Link>
              <h1 className="text-3xl font-semibold">
                {isLogin ? "Sign in to your account" : "Sign up for an account"}
              </h1>
              <div className="flex text-sm text-app-text-light gap-x-2">
                <div className="text-app-text-light">
                  {isLogin
                    ? "Don't have an account? "
                    : "Already have an account? "}
                </div>
                <button
                  onClick={() => setIsLogin((isLogin) => !isLogin)}
                  className="text-orange-500 font-semibold hover:text-orange-600 transition-colors"
                >
                  {isLogin ? "Create one" : "Please Sign in"}
                </button>
              </div>
            </div>
            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6 w-full">
              {/* Name */}
              {!isLogin && (
                <div className="flex flex-col gap-y-1">
                  <label htmlFor="name" className="">
                    <span className="ml-2">Name</span>
                  </label>
                  <div className="flex relative">
                    <UserIcon className="absolute size-6 left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full text-lg bg-white rounded-xl border px-12 py-3 not-focus:border-app-border transition-colors focus:outline-none focus:ring-1 focus:ring-app-green"
                    />
                  </div>
                </div>
              )}
              {/* Email */}
              <div className="flex flex-col gap-y-1">
                <label htmlFor="email" className="">
                  <span className="ml-2">Email</span>
                </label>
                <div className="flex relative">
                  <Mail className="absolute size-6 left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full text-lg bg-white rounded-xl border px-12 py-3 not-focus:border-app-border transition-colors focus:outline-none focus:ring-1 focus:ring-app-green"
                  />
                </div>
              </div>
              {/* Password */}
              <div className="flex flex-col gap-y-1">
                <label htmlFor="password" className="">
                  <span className="ml-2">Password</span>
                </label>
                <div className="flex relative">
                  <Lock className="absolute size-6 left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full text-lg bg-white rounded-xl border px-12 py-3 not-focus:border-app-border transition-colors focus:outline-none focus:ring-1 focus:ring-app-green"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="mt-4 w-full bg-app-green text-white font-semibold py-3 rounded-xl hover:bg-app-green-lighter transition-colors"
              >
                {loading ? (
                  <AppLoading className="flex justify-center w-full" />
                ) : isLogin ? (
                  "Sign In"
                ) : (
                  "Sign Up"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
