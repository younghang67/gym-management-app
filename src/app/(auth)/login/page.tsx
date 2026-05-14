"use client";

import { useForm } from "react-hook-form";
import { authService } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth.store";
import { LoginPayload } from "@/types/auth";
import { APP_NAME } from "@/lib/constants";
import { Dumbbell } from "lucide-react";

export default function LoginPage() {
  const appName = APP_NAME;
  const setAuth = useAuthStore((state) => state.setAuth);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginPayload>();

  const onSubmit = async (data: LoginPayload) => {
    try {
      const response = await authService.login(data);
      setAuth(response.user);
      window.location.assign("/dashboard");
    } catch (error) {
      console.error(error);

      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden antialiased selection:bg-lime-400 selection:text-black">
      <div className="w-full max-w-md bg-neutral-900/60 backdrop-blur-xl border border-neutral-800/60 p-8 rounded-2xl shadow-2xl z-10 flex flex-col">
        {/* Gym Identity / Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-lime-400 text-black font-black text-xl tracking-tighter mb-4 shadow-lg shadow-lime-400/20">
            <Dumbbell />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white uppercase">{appName}</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email Field */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-white uppercase tracking-wider block">Email Address</label>
            <input
              type="email"
              placeholder="username@gmail.com"
              {...register("email", {
                required: "Email is required",
              })}
              className={`w-full bg-neutral-800/40 border ${
                errors.email ? "border-red-500 focus:ring-red-500/30" : "border-neutral-700/80 focus:ring-lime-400/30"
              } rounded-xl px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:ring-4 transition-all duration-200`}
            />

            {errors.email && <p className="text-red-400 text-xs font-medium pl-1 mt-1">{errors.email.message}</p>}
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-white uppercase tracking-wider block">Password</label>
            </div>
            <input
              type="password"
              placeholder="••••••••"
              {...register("password", {
                required: "Password is required",
              })}
              className={`w-full bg-neutral-800/40 border ${
                errors.password ? "border-red-500 focus:ring-red-500/30" : "border-neutral-700/80 focus:ring-lime-400/30"
              } rounded-xl px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:ring-4 transition-all duration-200`}
            />

            {errors.password && <p className="text-red-400 text-xs font-medium pl-1 mt-1">{errors.password.message}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-lime-400 hover:bg-lime-500 text-neutral-950 font-bold py-3.5 px-4 rounded-xl transition-all duration-200 shadow-lg shadow-lime-400/10 active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none mt-2 uppercase tracking-wider text-sm flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-4 w-4 text-neutral-950" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                <span>Accessing Zone...</span>
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
