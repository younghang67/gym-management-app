"use client";

import { formatCurrency, formatDate, formatDuration } from "@/lib/utils";
import { membershipService } from "@/services/membership.service";
import { AllMemberships } from "@/types/membership";
import { Trash2 } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const cardAccents = [
  "from-violet-50/60 border-violet-200",
  "from-sky-50/60 border-sky-200",
  "from-emerald-50/60 border-emerald-200",
  "from-amber-50/60 border-amber-200",
  "from-rose-50/60 border-rose-200",
  "from-teal-50/60 border-teal-200",
];

function MembershipCard({ membership, index }: { membership: AllMemberships; index: number }) {
  const accent = cardAccents[index % cardAccents.length];

  return (
    <div
      className={`relative rounded-2xl border bg-gradient-to-b ${accent} to-white p-6 flex flex-col gap-5 hover:scale-[1.015] hover:shadow-md transition-all duration-200`}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-mono text-zinc-400">#{membership.id}</span>
      </div>

      {/* Name + price */}
      <div>
        <h3 className="text-base font-bold text-zinc-900 leading-tight">{membership.name}</h3>
        <p className="text-3xl font-extrabold text-zinc-900 mt-1 tracking-tight">
          {formatCurrency(membership.price)}
          <span className="text-sm font-normal text-zinc-400 ml-1">/ plan</span>
        </p>
      </div>

      {/* Description */}
      <p className="text-sm text-zinc-600 leading-relaxed line-clamp-2">{membership.description}</p>

      {/* Duration pill */}
      <div className="flex items-center gap-2 text-xs text-zinc-500">
        <svg className="w-3.5 h-3.5 shrink-0 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <circle cx="12" cy="12" r="10" />
          <path strokeLinecap="round" d="M12 6v6l4 2" />
        </svg>
        <span>{formatDuration(membership.durationDays)} access</span>
      </div>

      {/* Divider */}
      <div className="border-t border-zinc-100" />

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-zinc-400">
        <span>Created {formatDate(membership.createdAt)}</span>
        <span>Updated {formatDate(membership.updatedAt)}</span>
      </div>
    </div>
  );
}

export default function Membership() {
  const pathname = usePathname();
  const [memberships, setMemberships] = useState<AllMemberships[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMembership = async () => {
      try {
        setLoading(true);
        const data = await membershipService.getAllMemberships();
        setMemberships(data);
      } catch {
        setError("Failed to load memberships. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchMembership();
  }, [pathname]);

  const handleDelete = async (id: string | number) => {
    try {
      await membershipService.deleteMembership(id);

      toast.success("Membership deleted successfully!");

      await new Promise((resolve) => setTimeout(resolve, 500));

      window.location.assign("/dashboard/memberships");
    } catch (error: any) {
      toast.error(error.message || "Failed to delete membership");
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-800">
      {/* Header */}
      <div className="border-b border-zinc-200 bg-white px-8 py-5 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold tracking-widest text-zinc-400 uppercase mb-0.5">Admin</p>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Memberships</h1>
        </div>

        <Link
          href="/dashboard/memberships/create"
          className="items-center justify-center gap-2 px-6 py-3 rounded-xl bg-lime-500 text-white text-xs font-extrabold uppercase tracking-wider hover:bg-lime-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 active:scale-[0.99] shadow-sm"
        >
          Create Membership
        </Link>
      </div>
      <Toaster position="top-center" reverseOrder={false} />

      {/* Keep the inline error ONLY for the initial fetch failure */}
      {error && (
        <div className="mb-6 max-w-sm w-full">
          <p className="text-red-600 font-medium bg-red-50 py-3 px-6 rounded-xl border border-red-100 text-center">{error}</p>
        </div>
      )}

      <main className="px-8 py-10 max-w-6xl mx-auto">
        {/* Loading skeleton */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-64 rounded-2xl bg-zinc-200/60 animate-pulse" style={{ opacity: 1 - i * 0.1 }} />
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-red-600 text-sm max-w-md shadow-sm">
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" strokeLinecap="round" />
              <circle cx="12" cy="16" r="0.5" fill="currentColor" />
            </svg>
            {error}
          </div>
        )}

        {/* Empty */}
        {!loading && !error && memberships.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-400">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
                />
              </svg>
            </div>
            <p className="text-zinc-400 text-sm font-medium">No membership plans found.</p>
          </div>
        )}

        {/* Grid */}
        {!loading && !error && memberships.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {memberships.map((membership, i) => (
              <div className="relative" key={membership.id}>
                <button
                  onClick={() => handleDelete(membership.id)}
                  className="absolute z-10 right-3 top-3 p-1 border rounded-md border-slate-200 text-red-500 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer "
                >
                  <Trash2 size={18} />
                </button>
                <Link href={`/dashboard/memberships/${membership.id}`}>
                  <MembershipCard membership={membership} index={i} />
                </Link>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
