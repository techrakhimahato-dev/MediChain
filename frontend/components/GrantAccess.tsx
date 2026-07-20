"use client";

import { useState } from "react";
import { grantAccess } from "@/lib/medichain";

interface GrantAccessProps { disabled?: boolean; }

export default function GrantAccess({ disabled = false }: GrantAccessProps) {
  const [doctor, setDoctor] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); setMessage(null); setError(null); setIsSubmitting(true); try { await grantAccess(doctor.trim()); setDoctor(""); setMessage("Access granted and confirmed on-chain."); } catch (submitError) { setError(submitError instanceof Error ? submitError.message : "Access could not be granted."); } finally { setIsSubmitting(false); } }
  return <section className="rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-xl shadow-slate-950/20"><h2 className="text-xl font-semibold text-white">Grant access</h2><p className="mt-1 text-sm text-slate-400">Allow a doctor wallet to read your records.</p><form onSubmit={handleSubmit} className="mt-5 space-y-4"><label className="block text-sm font-medium text-slate-200" htmlFor="grant-doctor">Doctor wallet address</label><input id="grant-doctor" value={doctor} onChange={(event) => setDoctor(event.target.value)} placeholder="0x..." disabled={disabled || isSubmitting} className="w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2.5 font-mono text-sm text-slate-100 outline-none placeholder:font-sans focus:border-cyan-400 disabled:opacity-60" /><button type="submit" disabled={disabled || isSubmitting} className="rounded-lg bg-violet-500 px-4 py-2.5 font-semibold text-white hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-60">{isSubmitting ? "Confirming transaction…" : "Grant access"}</button></form>{message && <p role="status" className="mt-4 text-sm text-emerald-300">{message}</p>}{error && <p role="alert" className="mt-4 text-sm text-rose-300">{error}</p>}</section>;
}
