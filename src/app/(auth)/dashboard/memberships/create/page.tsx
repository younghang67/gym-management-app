"use client";

import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { membershipService } from "@/services/membership.service";

const membershipSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(64, "Name must be under 64 characters"),
  price: z.number({ error: "Price is required" }).positive("Price must be greater than 0"),
  durationDays: z.number({ error: "Duration is required" }).int("Duration must be a whole number").positive("Duration must be at least 1 day"),
  description: z.string().max(500, "Description must be under 500 characters").optional(),
});

type MembershipFormData = z.infer<typeof membershipSchema>;

const DURATION_PRESETS = [
  { label: "1 month", value: 30 },
  { label: "3 months", value: 90 },
  { label: "6 months", value: 180 },
  { label: "12 months", value: 365 },
];

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="flex items-center gap-1.5 text-xs text-red-600 mt-2 font-medium transition-all duration-200">
      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" strokeLinecap="round" />
        <circle cx="12" cy="16" r="0.5" fill="currentColor" />
      </svg>
      {message}
    </p>
  );
}

const inputClass = (hasError?: boolean) =>
  `w-full bg-white border rounded-xl px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 outline-none shadow-sm transition-all duration-200 ${
    hasError ? "border-red-400 focus:ring-4 focus:ring-red-500/10" : "border-zinc-200 focus:border-lime-500 focus:ring-4 focus:ring-lime-500/10"
  }`;

export default function CreateMembership() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<MembershipFormData>({
    resolver: zodResolver(membershipSchema),
    defaultValues: { description: "" },
  });

  const watchedDuration = useWatch({ control, name: "durationDays" });
  const watchedDescription = useWatch({ control, name: "description" }) ?? "";

  const onSubmit = async (data: MembershipFormData) => {
    await membershipService.createMembership(data);
    router.push("/dashboard/memberships");
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-zinc-50 via-white to-zinc-50 text-zinc-800 overflow-hidden select-none">
      {/* Visual Effects: Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-lime-400/15 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-emerald-400/15 blur-[120px] pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 border-b border-zinc-200 bg-white/60 backdrop-blur-md px-8 py-5 flex items-center gap-4">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex items-center gap-1.5 text-zinc-400 hover:text-zinc-600 text-xs uppercase tracking-wider font-semibold transition-all duration-200 active:scale-[0.98]"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Memberships
        </button>
        <span className="text-zinc-300">/</span>
        <span className="text-xs text-lime-600 font-bold uppercase tracking-wider">New Plan</span>
      </header>

      <main className="relative z-10 max-w-xl mx-auto px-4 sm:px-8 py-12">
        {/* Page Title */}
        <div className="mb-10 text-center sm:text-left">
          <h1 className="text-3xl font-extrabold text-zinc-900 tracking-tight uppercase">Create Membership</h1>
          <p className="text-sm text-zinc-500 mt-1.5">Deploy an elite fitness plan available for immediate subscription.</p>
        </div>

        {/* Form Container */}
        <div className="bg-white border border-zinc-200/80 backdrop-blur-xl rounded-2xl p-6 sm:p-8 shadow-xl">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
            {/* Name */}
            <div>
              <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                Plan Name <span className="text-red-500">*</span>
              </label>
              <input {...register("name")} type="text" placeholder="Gold, Platinum, Diamond" className={inputClass(!!errors.name)} />
              <FieldError message={errors.name?.message} />
            </div>

            {/* Price */}
            <div>
              <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                Price <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 font-semibold text-sm pointer-events-none">NPR</span>
                <input
                  {...register("price", { valueAsNumber: true })}
                  type="number"
                  min={0}
                  step="0.01"
                  className={`${inputClass(!!errors.price)} pl-12 font-mono`}
                />
              </div>
              <FieldError message={errors.price?.message} />
            </div>

            {/* Duration */}
            <div>
              <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                Duration (Days) <span className="text-red-500">*</span>
              </label>

              {/* Presets */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 mb-3">
                {DURATION_PRESETS.map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => setValue("durationDays", preset.value, { shouldValidate: true })}
                    className={`px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all duration-200 active:scale-[0.97] ${
                      watchedDuration === preset.value
                        ? "bg-lime-500 text-white border-lime-500 shadow-sm"
                        : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400 hover:text-zinc-900"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <input
                {...register("durationDays", { valueAsNumber: true })}
                type="number"
                min={1}
                placeholder="Enter days"
                className={`${inputClass(!!errors.durationDays)} font-mono`}
              />
              <FieldError message={errors.durationDays?.message} />
            </div>

            {/* Description */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                  Description <span className="text-zinc-400 font-normal tracking-normal lowercase">(optional)</span>
                </label>
                <span className={`text-xs font-mono tabular-nums ${watchedDescription.length > 450 ? "text-amber-600 font-bold" : "text-zinc-400"}`}>
                  {watchedDescription.length}/500
                </span>
              </div>
              <textarea
                {...register("description")}
                rows={4}
                placeholder="Outline tactical structural advantages, perks, and access parameters rules..."
                className={`${inputClass(!!errors.description)} resize-none`}
              />
              <FieldError message={errors.description?.message} />
            </div>

            {/* Success Banner */}
            {isSubmitSuccessful && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-emerald-700 text-xs font-semibold uppercase tracking-wider animate-pulse">
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                System initialized. Redirecting...
              </div>
            )}

            {/* Action Matrix */}
            <div className="flex flex-col-reverse sm:flex-row items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => router.back()}
                className="w-full sm:w-auto px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-all duration-200 active:scale-[0.99]"
              >
                Cancel
              </button>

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
                {isSubmitting ? "Processing..." : "Deploy Plan"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
