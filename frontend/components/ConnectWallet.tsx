"use client";

import { useWallet } from "@/hooks/useWallet";

function shortenAddress(address: string): string {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

export default function ConnectWallet() {
  const { address, network, isConnecting, error, connectWallet, disconnectWallet } = useWallet();

  if (!address) {
    return (
      <div className="space-y-2">
        <button type="button" onClick={() => void connectWallet()} disabled={isConnecting} className="rounded-lg bg-cyan-500 px-5 py-2.5 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60">
          {isConnecting ? "Connecting…" : "Connect MetaMask"}
        </button>
        {error && <p role="alert" className="max-w-xs text-sm text-rose-300">{error}</p>}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="text-right text-sm"><p className="font-mono text-slate-100">{shortenAddress(address)}</p><p className="text-slate-400">{network}</p></div>
      <button type="button" onClick={disconnectWallet} className="rounded-lg border border-slate-600 px-3 py-2 text-sm font-medium text-slate-200 hover:border-slate-400">Disconnect</button>
    </div>
  );
}
