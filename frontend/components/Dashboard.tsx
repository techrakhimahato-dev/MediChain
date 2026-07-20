"use client";

import { useState } from "react";
import ConnectWallet from "@/components/ConnectWallet";
import GrantAccess from "@/components/GrantAccess";
import RecordList from "@/components/RecordList";
import RevokeAccess from "@/components/RevokeAccess";
import UploadRecord from "@/components/UploadRecord";
import { useWallet } from "@/hooks/useWallet";

export default function Dashboard() {
  const { address } = useWallet();
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-950/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-5">
          <div><p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-400">MediChain</p><h1 className="mt-1 text-2xl font-semibold text-white">Medical record dashboard</h1></div>
          <ConnectWallet />
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-6 py-10">
        {!address ? (
          <section className="rounded-2xl border border-slate-700 bg-slate-900 p-8 text-center shadow-xl shadow-slate-950/20"><h2 className="text-2xl font-semibold text-white">Connect your wallet to continue</h2><p className="mx-auto mt-3 max-w-xl text-slate-400">MediChain uses your wallet to sign record uploads and manage access. Your records stay governed by the smart contract.</p><div className="mt-6 flex justify-center"><ConnectWallet /></div></section>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2"><div className="space-y-6"><UploadRecord onUploaded={() => setRefreshKey((key) => key + 1)} /><div className="grid gap-6 sm:grid-cols-2"><GrantAccess /><RevokeAccess /></div></div><RecordList address={address} refreshKey={refreshKey} /></div>
        )}
      </div>
    </main>
  );
}
