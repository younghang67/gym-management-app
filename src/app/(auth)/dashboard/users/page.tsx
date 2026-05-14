"use client";

import { useEffect, useMemo, useState } from "react";
import { userService } from "@/services/user.service";
import { UserInfo } from "@/types/user";
import { usePathname } from "next/navigation";
import { Eye } from "lucide-react";
import Link from "next/link";
import { dateDiff, daysUntil, getInitials, getRemainingDays } from "@/lib/utils";

const getRoleBadge = (role: string) => {
  const map: Record<string, string> = {
    admin: "bg-amber-50 text-amber-700 border border-amber-200 font-semibold",
    trainer: "bg-lime-50 text-lime-700 border border-lime-200 font-semibold",
    user: "bg-neutral-100 text-neutral-600 border border-neutral-200",
  };
  return map[role?.toLowerCase()] ?? "bg-neutral-100 text-neutral-600 border border-neutral-200";
};

const avatarColors = [
  "bg-neutral-100 text-neutral-600 border border-neutral-200",
  "bg-lime-50 text-lime-700 border border-lime-200",
  "bg-zinc-100 text-zinc-600 border border-zinc-200",
  "bg-emerald-50 text-emerald-700 border border-emerald-200",
  "bg-slate-100 text-slate-600 border border-slate-200",
  "bg-amber-50 text-amber-700 border border-amber-200",
  "bg-orange-50 text-orange-700 border border-orange-200",
  "bg-neutral-50 text-neutral-500 border border-neutral-200",
];

const getAvatarColor = (id: string | number) => avatarColors[Number(id) % avatarColors.length];

export default function UsersPage() {
  const pathname = usePathname();

  const [users, setUsers] = useState<UserInfo[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchUsers = async () => {
      try {
        setLoading(true);
        const data = await userService.getAllUsers();
        if (!cancelled) {
          setUsers(data);
          setError(null);
        }
      } catch {
        if (!cancelled) setError("Failed to load users. Please try again.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchUsers();
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return users.filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.role?.toLowerCase().includes(q));
  }, [search, users]);
  console.log(users);
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-neutral-50 text-neutral-900 font-[family-name:var(--font-geist-sans,ui-sans-serif)] relative overflow-hidden antialiased selection:bg-lime-400 selection:text-black">
      {/* Ambient background accent glows */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-96 h-96 bg-lime-400/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 translate-x-1/2 w-96 h-96 bg-emerald-400/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Top bar */}
      <div className="border-b border-neutral-200 bg-white/60 backdrop-blur-md px-8 py-5 flex items-center justify-between relative z-10">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900 uppercase">Users List</h1>
        </div>
        <div>
          <Link
            href="/dashboard/memberships/assign"
            className="items-center justify-center gap-2 px-6 py-3 rounded-xl bg-lime-500 text-white text-xs font-extrabold uppercase tracking-wider hover:bg-lime-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 active:scale-[0.99] shadow-sm"
          >
            Assign Membership
          </Link>
        </div>
      </div>

      <main className="px-8 py-10 container mx-auto relative z-10">
        {/* Search */}
        <div className="flex justify-between items-center">
          <div className="relative mb-8 max-w-sm group">
            <svg
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4 pointer-events-none group-focus-within:text-lime-600 transition-colors duration-200"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              placeholder="Search roster matrices…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-neutral-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 outline-none focus:outline-none focus:border-lime-500 focus:ring-4 focus:ring-lime-500/10 shadow-sm transition-all duration-200"
            />
          </div>
          <div>
            <Link
              href="/register"
              className="items-center justify-center gap-2 px-6 py-3 rounded-xl bg-lime-500 text-white text-xs font-extrabold uppercase tracking-wider hover:bg-lime-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 active:scale-[0.99] shadow-sm"
            >
              Create user
            </Link>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="space-y-3.5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-16 rounded-xl bg-neutral-100 border border-neutral-200/60 animate-pulse" style={{ opacity: 1 - i * 0.15 }} />
            ))}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-red-600 text-sm font-medium">
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" strokeLinecap="round" />
              <circle cx="12" cy="16" r="0.5" fill="currentColor" />
            </svg>
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="rounded-2xl border border-neutral-200 bg-white/80 backdrop-blur-xl shadow-xl overflow-hidden">
            <div className="grid grid-cols-9 gap-4 px-6 py-4.5 bg-neutral-50 border-b border-neutral-200 text-[11px] font-bold tracking-wider text-neutral-500 uppercase select-none">
              <span>User Profile</span>
              <span>Email Address</span>
              <span>Authorization</span>
              <span>Membership</span>
              <span>Membership Status</span>
              <span>Start Date</span>
              <span>End Date</span>
              <span>Active Days</span>
              <span className="text-right">Actions</span>
            </div>

            {filtered.length === 0 ? (
              <div className="py-20 text-center text-neutral-400 text-sm font-medium border-t border-neutral-100">
                No matching accounts identified in database.
              </div>
            ) : (
              <ul className="divide-y divide-neutral-100">
                {filtered.map((user) => (
                  <li
                    key={user.id}
                    className="grid grid-cols-9 gap-4 items-center px-6 py-4 hover:bg-neutral-50 transition-colors duration-200 group"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 transition-transform duration-200 group-hover:scale-105 ${getAvatarColor(user.id)}`}
                      >
                        {getInitials(user.name)}
                      </div>
                      <span className="text-sm font-semibold text-neutral-800 truncate tracking-tight group-hover:text-neutral-900 transition-colors">
                        {user.name}
                      </span>
                    </div>
                    <span className="text-sm text-neutral-500 truncate font-medium">{user.email}</span>
                    <span>
                      <span
                        className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-xs font-medium uppercase tracking-wider border transition-all duration-200 ${getRoleBadge(user.role)}`}
                      >
                        {user.role}
                      </span>
                    </span>
                    <Link href={``}>
                      <span
                        className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-xs font-medium uppercase tracking-wider border transition-all duration-200 ${getRoleBadge(user.role)}`}
                      >
                        {user.membershipName}
                      </span>
                    </Link>
                    <span>
                      <span
                        className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-xs font-medium uppercase tracking-wider border transition-all duration-200 ${getRoleBadge(user.role)}`}
                      >
                        {user.membershipStatus}
                      </span>
                    </span>
                    <span className="inline-flex items-center rounded-lg text-xs font-medium uppercase tracking-wider">{user.startDate}</span>
                    <span className="inline-flex items-center rounded-lg text-xs font-medium uppercase tracking-wider">
                      {user.endDate ? user.endDate : "-"}
                    </span>

                    <span className="inline-flex items-center rounded-lg text-xs font-medium uppercase tracking-wider">
                      {user.endDate ? `${getRemainingDays(user.startDate, user.endDate)} days` : "-"}
                    </span>

                    {/* Action Button */}
                    <div className="flex justify-end items-center">
                      <Link
                        href={`/dashboard/users/${user.id}`}
                        className="flex items-center justify-center w-8 h-8 rounded-lg bg-neutral-50 border border-neutral-200 text-neutral-500 hover:text-lime-700 hover:border-lime-500/30 hover:bg-lime-50 transition-all duration-200 active:scale-95"
                      >
                        <Eye size={15} />
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
