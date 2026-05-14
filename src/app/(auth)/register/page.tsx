"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { authService } from "@/services/auth.service";

type Role = "ADMIN" | "USER" | "TRAINER";

const ROLES: Role[] = ["ADMIN", "USER", "TRAINER"];

const registerSchema = z
  .object({
    name: z.string().min(1, "Name is required"),
    email: z.string().min(1, "Email is required").email("Enter a valid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    role: z.enum(["ADMIN", "USER", "TRAINER"]),
    phoneNumber: z.string().min(1, "Phone number is required").max(10),
    isActive: z.boolean(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "USER",
      phoneNumber: "",
      isActive: true,
    },
  });

  const isActive = useWatch({
    control,
    name: "isActive",
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setApiError(null);
    try {
      const { confirmPassword: _, ...payload } = data;
      await authService.register(payload);
      window.location.assign("/dashboard/users");
    } catch (err: any) {
      setApiError(err?.response?.data?.message ?? "Registration failed. Please try again.");
    }
  };

  const inputClass = (hasError: boolean) =>
    `h-[44px] w-full rounded-xl border bg-white px-4 text-sm text-zinc-900 outline-none transition-all duration-200 placeholder:text-zinc-400 focus:outline-none focus:ring-4 shadow-sm ${
      hasError ? "border-red-400 focus:ring-red-500/10" : "border-zinc-200 focus:border-lime-500 focus:ring-lime-500/10"
    }`;

  return (
    <>
      <div className="border-b border-neutral-200 bg-white/60 backdrop-blur-md px-8 py-5 flex items-center justify-between relative z-10">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900 uppercase">Users List</h1>
        </div>
      </div>
      <div className="flex min-h-screen bg-zinc-50 text-zinc-800 relative overflow-hidden antialiased selection:bg-lime-400 selection:text-black">
        {/* Ambient background accent glows */}
        <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-lime-400/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-emerald-400/15 rounded-full blur-[140px] pointer-events-none" />

        {/* Form Panel */}
        <main className="flex flex-1 items-center justify-center bg-gradient-to-br from-zinc-100 via-neutral-50 to-zinc-200 px-4 py-8 sm:px-8 z-10 overflow-y-auto">
          <div className="w-full max-w-[560px] bg-white border border-zinc-200 p-8 rounded-2xl shadow-xl flex flex-col">
            <div className="mb-8">
              <h2 className="mb-1 text-2xl font-bold uppercase tracking-tight text-zinc-900">Create Account</h2>
            </div>

            {apiError && (
              <div
                className="mb-6 flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 font-medium shadow-sm"
                role="alert"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>{apiError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col space-y-4">
              {/* Name & Email */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Field label="Full name" error={errors.name?.message}>
                  <input {...register("name")} type="text" placeholder="full name" autoComplete="name" className={inputClass(!!errors.name)} />
                </Field>

                <Field label="Email address" error={errors.email?.message}>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="account@gmail.com"
                    autoComplete="email"
                    className={inputClass(!!errors.email)}
                  />
                </Field>
              </div>

              {/* Password & Confirm */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Field label="Password" error={errors.password?.message}>
                  <div className="relative">
                    <input
                      {...register("password")}
                      type={showPassword ? "text" : "password"}
                      placeholder="Min. 8 characters"
                      autoComplete="new-password"
                      className={`${inputClass(!!errors.password)} pr-10`}
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 transition-colors hover:text-zinc-600"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
                          <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
                          <line x1="1" y1="1" x2="23" y2="23" />
                        </svg>
                      ) : (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  </div>
                </Field>

                <Field label="Confirm password" error={errors.confirmPassword?.message}>
                  <input
                    {...register("confirmPassword")}
                    type={showPassword ? "text" : "password"}
                    placeholder="Repeat password"
                    autoComplete="new-password"
                    className={inputClass(!!errors.confirmPassword)}
                  />
                </Field>
              </div>

              {/* Phone & Role */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Field label="Phone number" error={errors.phoneNumber?.message}>
                  <input
                    {...register("phoneNumber")}
                    type="tel"
                    placeholder="98********"
                    autoComplete="tel"
                    className={inputClass(!!errors.phoneNumber)}
                    maxLength={10}
                  />
                </Field>

                <Field label="Role">
                  <select
                    {...register("role")}
                    className="h-[44px] w-full cursor-pointer rounded-xl border border-zinc-200 bg-white px-4 text-sm text-zinc-900 outline-none transition-all duration-200 shadow-sm focus:border-lime-500 focus:ring-4 focus:ring-lime-500/10"
                  >
                    {ROLES.map((r) => (
                      <option key={r} value={r} className="bg-white text-zinc-900">
                        {r.charAt(0) + r.slice(1).toLowerCase()}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              {/* isActive toggle */}
              <div className="pt-1">
                <label
                  className="flex cursor-pointer items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50/50 px-4 py-3.5 transition-all duration-200 hover:border-zinc-300"
                  htmlFor="isActive"
                >
                  <span className="flex flex-col gap-0.5 select-none">
                    <span className="text-sm font-semibold text-zinc-800">Active Account Status</span>
                    <span className="text-xs text-zinc-400">User is allowed core access immediately post-creation</span>
                  </span>
                  <div
                    className={`relative h-[24px] w-11 rounded-full transition-colors duration-200 shrink-0 ${isActive ? "bg-lime-500" : "bg-zinc-200"}`}
                  >
                    <input {...register("isActive")} id="isActive" type="checkbox" className="absolute h-0 w-0 opacity-0" />
                    <span
                      className={`absolute left-[4px] top-[4px] h-4 w-4 rounded-full transition-transform duration-200 ${
                        isActive ? "translate-x-[20px] bg-white" : "bg-zinc-400"
                      }`}
                    />
                  </div>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="flex h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-lime-500 text-sm font-bold text-white uppercase tracking-wider transition-all duration-200 hover:bg-lime-600 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 shadow-sm pt-1"
                disabled={isSubmitting}
              >
                {isSubmitting && (
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                )}
                {isSubmitting ? "Creating Profile…" : "Initialize Account"}
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-zinc-400">
              Already have an account?{" "}
              <a href="/login" className="text-lime-600 font-medium hover:underline transition-all">
                Sign in
              </a>
            </p>
          </div>
        </main>
      </div>
    </>
  );
}

function Field({ error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      {children}
      {error && (
        <span className="mt-0.5 text-xs font-medium text-red-600 pl-1" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
