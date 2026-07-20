"use client";

import { useCallback, useEffect, useState } from "react";
import { isAddress } from "ethers";
import { getRecordCount, type MedicalRecord, viewRecord } from "@/lib/medichain";

interface RecordListProps {
  address: string | null;
  refreshKey: number;
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return "Records could not be loaded. Please try again.";
}

function formatTimestamp(timestamp: bigint): string {
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(new Date(Number(timestamp) * 1000));
}

export default function RecordList({ address, refreshKey }: RecordListProps) {
  const [patientAddress, setPatientAddress] = useState("");
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadRecords = useCallback(async (targetAddress = patientAddress) => {
    if (!targetAddress || !isAddress(targetAddress)) return;
    setIsLoading(true);
    setError(null);
    try {
      const count = await getRecordCount(targetAddress);
      const loadedRecords = await Promise.all(Array.from({ length: count }, (_, index) => viewRecord(targetAddress, index)));
      setRecords(loadedRecords);
    } catch (loadError) {
      setRecords([]);
      setError(getErrorMessage(loadError));
    } finally {
      setIsLoading(false);
    }
  }, [patientAddress]);

  useEffect(() => {
    setPatientAddress(address ?? "");
    setRecords([]);
  }, [address]);

  useEffect(() => {
    if (address) void loadRecords(address);
  }, [address, loadRecords, refreshKey]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isAddress(patientAddress)) {
      setError("Enter a valid patient wallet address.");
      return;
    }
    void loadRecords();
  }

  return (
    <section className="rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-xl shadow-slate-950/20">
      <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-xl font-semibold text-white">Medical records</h2><p className="mt-1 text-sm text-slate-400">View your records or a patient who has granted you access.</p></div>{isLoading && <span className="text-sm text-cyan-300">Loading records…</span>}</div>
      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="patient-address">Patient wallet address</label>
        <input id="patient-address" value={patientAddress} onChange={(event) => setPatientAddress(event.target.value)} placeholder="Patient wallet address" disabled={!address || isLoading} className="min-w-0 flex-1 rounded-lg border border-slate-600 bg-slate-950 px-3 py-2.5 font-mono text-sm text-slate-100 outline-none placeholder:font-sans placeholder:text-slate-500 focus:border-cyan-400 disabled:opacity-60" />
        <button type="submit" disabled={!address || isLoading} className="rounded-lg border border-cyan-500 px-4 py-2.5 font-semibold text-cyan-300 hover:bg-cyan-500/10 disabled:cursor-not-allowed disabled:opacity-60">Refresh</button>
      </form>
      {error && <p role="alert" className="mt-4 text-sm text-rose-300">{error}</p>}
      {!isLoading && !error && address && records.length === 0 && <p className="mt-5 rounded-lg border border-dashed border-slate-700 p-5 text-sm text-slate-400">No records found for this patient.</p>}
      <ul className="mt-5 space-y-3">{records.map((record, index) => <li key={`${record.ipfsHash}-${record.timestamp.toString()}-${index}`} className="rounded-xl border border-slate-700 bg-slate-950/60 p-4"><p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Record {index + 1}</p><p className="mt-2 break-all font-mono text-sm text-cyan-200">{record.ipfsHash}</p><p className="mt-2 text-sm text-slate-400">Uploaded {formatTimestamp(record.timestamp)}</p></li>)}</ul>
    </section>
  );
}
