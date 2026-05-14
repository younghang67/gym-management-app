"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { membershipService } from "@/services/membership.service";
import { Membership } from "@/types/membership";

export default function MembershipPage() {
  const params = useParams();
  const id = params?.id as string;

  const [membership, setMembership] = useState<Membership | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchMembership = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const data = await membershipService.getSingleMembership(id);
        setMembership(data);
      } catch (err) {
        console.error("Failed to fetch membership:", err);
        setError("Failed to load membership details.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchMembership();
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        {/* Bright accent spinner */}
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (error || !membership) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-red-500 font-medium bg-red-50 py-3 px-6 rounded-lg">{error || "Membership not found"}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-800 flex items-center justify-center p-6 font-sans">
      <div className="max-w-sm w-full border border-slate-100 rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] text-center transition-all hover:shadow-[0_8px_40px_rgb(0,0,0,0.08)]">
        <h1 className="text-6xl font-bold tracking-tight text-slate-900 mb-2">{membership.name}</h1>

        <div className="mt-6 mb-6 flex items-baseline justify-center gap-1">
          <span className="text-3xl font-black">NPR {membership.price}</span>
          <span className="text-sm font-semibold text-slate-400 uppercase tracking-wide">/ {membership.durationDays} Days</span>
        </div>

        {membership.description && <p className="text-slate-500 leading-relaxed mb-8 text-sm">{membership.description}</p>}
      </div>
    </div>
  );
}
