"use client";

import { useState } from "react";
import { uploadRecord } from "@/lib/medichain";

interface UploadRecordProps {
  disabled?: boolean;
  onUploaded: () => void;
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return "The record could not be uploaded. Please try again.";
}

export default function UploadRecord({ disabled = false, onUploaded }: UploadRecordProps) {
  const [ipfsHash, setIpfsHash] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setError(null);
    setIsSubmitting(true);
    try {
      const result = await uploadRecord(ipfsHash);
      setIpfsHash("");
      setMessage(`Record confirmed. Transaction: ${result.hash.slice(0, 10)}…`);
      onUploaded();
    } catch (submitError) {
      setError(getErrorMessage(submitError));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-xl shadow-slate-950/20">
      <h2 className="text-xl font-semibold text-white">Upload a medical record</h2>
      <p className="mt-1 text-sm text-slate-400">Store an IPFS CID or URI on-chain. The file itself is not uploaded by this app.</p>
      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <label className="block text-sm font-medium text-slate-200" htmlFor="ipfs-hash">IPFS CID or URI</label>
        <input id="ipfs-hash" value={ipfsHash} onChange={(event) => setIpfsHash(event.target.value)} placeholder="bafybeigdyrzt..." disabled={disabled || isSubmitting} className="w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2.5 text-slate-100 outline-none placeholder:text-slate-500 focus:border-cyan-400 disabled:cursor-not-allowed disabled:opacity-60" />
        <button type="submit" disabled={disabled || isSubmitting} className="rounded-lg bg-cyan-500 px-4 py-2.5 font-semibold text-slate-950 hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60">{isSubmitting ? "Confirming transaction…" : "Upload record"}</button>
      </form>
      {message && <p role="status" className="mt-4 text-sm text-emerald-300">{message}</p>}
      {error && <p role="alert" className="mt-4 text-sm text-rose-300">{error}</p>}
    </section>
  );
}
