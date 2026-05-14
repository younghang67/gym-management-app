"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { userService } from "@/services/user.service";
import { User, UpdateUserPayload } from "@/types/user";
import Link from "next/link";

const avatarColors = ["bg-rose-500", "bg-violet-500", "bg-sky-500", "bg-emerald-500", "bg-orange-500", "bg-pink-500", "bg-teal-500", "bg-indigo-500"];

const getAvatarColor = (id: string | number) => avatarColors[Number(id) % avatarColors.length];

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const getRoleBadge = (role: string) => {
  const map: Record<string, string> = {
    admin: "bg-amber-100 text-amber-800 ring-amber-200",
    moderator: "bg-blue-100 text-blue-800 ring-blue-200",
    user: "bg-zinc-100 text-zinc-600 ring-zinc-200",
  };
  return map[role?.toLowerCase()] ?? "bg-zinc-100 text-zinc-600 ring-zinc-200";
};

type SaveStatus = "idle" | "saving" | "success" | "error";

export default function SingleUserPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [saveError, setSaveError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { isDirty, errors },
  } = useForm<UpdateUserPayload>();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await userService.getUserById(id);
        setUser(data);
        reset({
          name: data.name,
          email: data.email,
          role: data.role,
          phoneNumber: data.phoneNumber ?? "",
          isActive: data.isActive ?? true,
        });
      } catch {
        setFetchError("Could not load user. They may not exist.");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id, reset]);

  const watchedName = useWatch({
    control,
    name: "name",
  });
  const watchedRole = useWatch({
    control,
    name: "role",
  });

  const watchedIsActive = useWatch({
    control,
    name: "isActive",
  });
  const onSubmit = async (formData: UpdateUserPayload) => {
    setSaveStatus("saving");
    setSaveError(null);
    try {
      const updated = await userService.updateUser(id, formData);
      setUser(updated);
      reset({
        name: updated.name,
        email: updated.email,
        role: updated.role,
        phoneNumber: updated.phoneNumber ?? "",
        isActive: updated.isActive ?? true,
      });
      setSaveStatus("success");
      setTimeout(() => setSaveStatus("idle"), 2500);
    } catch {
      setSaveError("Failed to save changes. Please try again.");
      setSaveStatus("error");
    } finally {
      window.location.assign("/dashboard/users");
    }
  };

  const handleDiscard = () => {
    if (!user) return;
    reset({
      name: user.name,
      email: user.email,
      role: user.role,
      phoneNumber: user.phoneNumber ?? "",
      isActive: user.isActive ?? true,
    });
    setSaveStatus("idle");
    setSaveError(null);
  };

  /* ── Loading ── */
  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <div className="flex items-center gap-3 text-zinc-500 text-sm">
          <span className="w-4 h-4 rounded-full border-2 border-zinc-300 border-t-zinc-600 animate-spin" />
          Loading user…
        </div>
      </div>
    );
  }

  /* ── Fetch error ── */
  if (fetchError || !user) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center px-8">
        <div className="text-center space-y-4">
          <p className="text-zinc-600 text-sm">{fetchError ?? "User not found."}</p>
          <button onClick={() => router.back()} className="text-xs text-zinc-500 hover:text-zinc-800 underline underline-offset-2 transition">
            ← Go back
          </button>
        </div>
      </div>
    );
  }

  /* ── Page ── */
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-800">
      {/* Header */}
      <header className="border-b border-zinc-200 bg-white px-8 py-5 flex items-center gap-4">
        <Link href="/dashboard/users" className="flex items-center gap-1.5 text-zinc-400 hover:text-zinc-600 text-sm transition">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Users
        </Link>
        <span className="text-zinc-300">/</span>
        <span className="text-sm text-zinc-800 font-medium">{user.name}</span>
      </header>

      <main className="max-w-2xl mx-auto px-8 py-10 space-y-8">
        {/* Profile card — reflects live form values */}
        <div className="flex items-center gap-5 p-6 rounded-2xl border border-zinc-200 bg-white shadow-sm">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold text-white shrink-0 ${getAvatarColor(user.id)}`}>
            {getInitials(watchedName || user.name)}
          </div>
          <div className="min-w-0">
            <h2 className="text-lg font-semibold text-zinc-900 truncate">{watchedName || user.name}</h2>
            <p className="text-sm text-zinc-500 truncate">{user.email}</p>
            <div className="mt-2 flex items-center gap-2">
              <span
                className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset capitalize ${getRoleBadge(watchedRole || user.role)}`}
              >
                {watchedRole || user.role}
              </span>
              {/* isActive badge reflects live toggle */}
              {watchedIsActive ? (
                <span className="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset bg-emerald-100 text-emerald-700 ring-emerald-200">
                  Active
                </span>
              ) : (
                <span className="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset bg-zinc-100 text-zinc-500 ring-zinc-200">
                  Inactive
                </span>
              )}
            </div>
          </div>
          <span className="ml-auto text-xs font-mono text-zinc-400 self-start">#{user.id}</span>
        </div>

        {/* Edit form */}
        <div className="rounded-2xl border border-zinc-200 bg-white shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-200 bg-zinc-50">
            <h3 className="text-sm font-semibold text-zinc-800">Edit details</h3>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="p-6 space-y-5">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider">Full name</label>
                <input
                  type="text"
                  {...register("name", { required: "Name is required" })}
                  className="w-full bg-white border border-zinc-200 rounded-lg px-4 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 transition"
                  placeholder="Full name"
                />
                {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider">Email address</label>
                <input
                  type="email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
                  })}
                  className="w-full bg-white border border-zinc-200 rounded-lg px-4 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 transition"
                  placeholder="email@example.com"
                />
                {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
              </div>

              {/* Phone number */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider">Phone number</label>
                <input
                  type="tel"
                  {...register("phoneNumber")}
                  className="w-full bg-white border border-zinc-200 rounded-lg px-4 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 transition"
                  placeholder="+1 (555) 000-0000"
                />
                {errors.phoneNumber && <p className="text-xs text-red-600 mt-1">{errors.phoneNumber.message}</p>}
              </div>

              {/* Role */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider">Role</label>
                <select
                  {...register("role", { required: "Role is required" })}
                  className="w-full bg-white border border-zinc-200 rounded-lg px-4 py-2.5 text-sm text-zinc-900 outline-none focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 transition appearance-none cursor-pointer"
                >
                  <option value="USER">User</option>
                  <option value="TRAINER">Trainer</option>
                  <option value="ADMIN">Admin</option>
                </select>
                {errors.role && <p className="text-xs text-red-600 mt-1">{errors.role.message}</p>}
              </div>

              {/* isActive toggle */}
              <div className="flex items-center justify-between rounded-lg border border-zinc-200 px-4 py-3 bg-zinc-50/50">
                <div>
                  <p className="text-sm font-medium text-zinc-800">Active account</p>
                  <p className="text-xs text-zinc-400 mt-0.5">Inactive users cannot sign in</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" {...register("isActive")} className="sr-only peer" />
                  <div className="w-10 h-6 bg-zinc-200 peer-focus:ring-2 peer-focus:ring-zinc-400 rounded-full peer peer-checked:bg-emerald-600 transition-colors after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-4 shadow-sm" />
                </label>
              </div>

              {/* Save error */}
              {saveStatus === "error" && saveError && (
                <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-600 text-xs font-medium">
                  <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" strokeLinecap="round" />
                    <circle cx="12" cy="16" r="0.5" fill="currentColor" />
                  </svg>
                  {saveError}
                </div>
              )}

              {/* Success */}
              {saveStatus === "success" && (
                <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-emerald-700 text-xs font-medium">
                  <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Changes saved successfully.
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={!isDirty || saveStatus === "saving"}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-900 text-white text-sm font-semibold hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed shadow-sm transition"
                >
                  {saveStatus === "saving" && <span className="w-3.5 h-3.5 rounded-full border-2 border-zinc-700 border-t-white animate-spin" />}
                  {saveStatus === "saving" ? "Saving…" : "Save changes"}
                </button>

                {isDirty && saveStatus !== "saving" && (
                  <button
                    type="button"
                    onClick={handleDiscard}
                    className="px-4 py-2.5 rounded-lg text-sm text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100 transition"
                  >
                    Discard
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
