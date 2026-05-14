"use client";

import { membershipService } from "@/services/membership.service";
import { AllMemberships, UserLookup } from "@/types/membership";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

enum Status {
  active = "ACTIVE",
  expired = "EXPIRED",
  cancelled = "CANCELLED",
  completed = "COMPLETED",
  failed = "FAILED",
}

const assignSchema = z.object({
  userId: z.coerce.number({ error: "User is required" }).positive("User ID must be positive"),
  membershipId: z.coerce.number({ error: "Plan is required" }).positive("Plan must be selected"),
  startDate: z.string({ error: "Start date is required" }).min(1, "Start date is required"),
  status: z.nativeEnum(Status, { error: "Status is required" }),
});

type AssignMembershipForm = z.infer<typeof assignSchema>;

type AssignMembershipFormInput = z.input<typeof assignSchema>;

export default function AssignMembershipUser() {
  const [memberships, setMemberships] = useState<AllMemberships[]>([]);
  const [users, setUsers] = useState<UserLookup[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AssignMembershipFormInput, unknown, AssignMembershipForm>({
    resolver: zodResolver(assignSchema),
    defaultValues: {
      status: Status.active,
      startDate: new Date().toISOString().split("T")[0],
    },
  });

  useEffect(() => {
    let isMounted = true;

    const fetchMembership = async () => {
      try {
        const [membershipData, usersData] = await Promise.all([membershipService.getAllMemberships(), membershipService.getUsersLookup()]);

        if (!isMounted) return;

        setMemberships(membershipData);
        setUsers(usersData);
      } catch {
        if (isMounted) {
          setError("Failed to load required setup data. Please try again.");
        }
      }
    };

    fetchMembership();

    return () => {
      isMounted = false;
    };
  }, []);

  const onSubmit = async (data: AssignMembershipForm) => {
    setError(null);
    setSuccess(null);
    setIsSubmitting(true);

    try {
      await membershipService.assignMembership(data);

      setSuccess("Membership assigned successfully.");

      reset({
        userId: undefined,
        membershipId: undefined,
        startDate: new Date().toISOString().split("T")[0],
        status: Status.active,
      });
    } catch {
      setError("An error occurred while assigning the membership.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="border-b border-zinc-200 bg-white px-8 py-5 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">AssignMemberships</h1>
        </div>
      </div>
      <div className=" bg-slate-50 text-slate-900 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 antialiased">
        <div className="sm:mx-auto w-full container">
          <div className="max-w-lg mx-auto bg-white py-8 px-6 border border-slate-200/80 rounded-xl shadow-sm sm:px-10">
            <div className="mb-6">
              <h2 className="text-xl font-semibold tracking-tight text-slate-900">Assign Membership</h2>
            </div>

            {error && <div className="mb-5 p-3 rounded-lg bg-slate-50 border border-red-200 text-xs text-red-600 font-medium">{error}</div>}
            {success && <div className="mb-5 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 font-medium">{success}</div>}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label htmlFor="userId" className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Select User
                </label>
                <select
                  id="userId"
                  {...register("userId")}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900 transition-colors"
                >
                  <option value="">Choose a user...</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name || `User #${user.id}`}
                    </option>
                  ))}
                </select>
                {errors.userId && <p className="mt-1 text-xs text-red-500 font-medium">{errors.userId.message}</p>}
              </div>

              {/* Membership Selection */}
              <div>
                <label htmlFor="membershipId" className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Membership Plan
                </label>
                <select
                  id="membershipId"
                  {...register("membershipId")}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900 transition-colors"
                >
                  <option value="">Choose a membership...</option>
                  {memberships.map((membership) => (
                    <option key={membership.id} value={membership.id}>
                      {membership.name || `Plan #${membership.id}`}
                    </option>
                  ))}
                </select>
                {errors.membershipId && <p className="mt-1 text-xs text-red-500 font-medium">{errors.membershipId.message}</p>}
              </div>

              {/* Start Date */}
              <div>
                <label htmlFor="startDate" className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Activation Start Date
                </label>
                <input
                  id="startDate"
                  type="date"
                  {...register("startDate")}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900 transition-colors"
                />
                {errors.startDate && <p className="mt-1 text-xs text-red-500 font-medium">{errors.startDate.message}</p>}
              </div>

              {/* Status */}
              <div>
                <label htmlFor="status" className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Initial Status
                </label>
                <select
                  id="status"
                  {...register("status")}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900 transition-colors"
                >
                  {Object.values(Status).map((statusVal) => (
                    <option key={statusVal} value={statusVal}>
                      {statusVal}
                    </option>
                  ))}
                </select>
                {errors.status && <p className="mt-1 text-xs text-red-500 font-medium">{errors.status.message}</p>}
              </div>

              {/* Submit Action */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-lime-500 text-white text-xs font-extrabold uppercase tracking-wider hover:bg-lime-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 active:scale-[0.99] shadow-sm"
                >
                  {isSubmitting && (
                    <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                  )}
                  {isSubmitting ? "Assigning..." : "Assign Membership"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
