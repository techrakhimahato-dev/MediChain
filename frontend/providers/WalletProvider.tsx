"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { BrowserProvider, JsonRpcSigner } from "ethers";
import { getBrowserProvider } from "@/lib/contract";
import { getEthereumProvider } from "@/lib/ethereum";

interface WalletContextValue {
  address: string | null;
  provider: BrowserProvider | null;
  signer: JsonRpcSigner | null;
  network: string | null;
  isConnecting: boolean;
  error: string | null;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
}

const WalletContext = createContext<WalletContextValue | null>(null);

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return "Unable to connect to MetaMask. Please try again.";
}

export function WalletProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [provider, setProvider] = useState<BrowserProvider | null>(null);
  const [signer, setSigner] = useState<JsonRpcSigner | null>(null);
  const [network, setNetwork] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hydrateWallet = useCallback(async (requestAccess: boolean) => {
    const ethereum = getEthereumProvider();
    const accounts = await ethereum.request({ method: requestAccess ? "eth_requestAccounts" : "eth_accounts" }) as string[];

    if (!accounts.length) {
      return;
    }

    const browserProvider = getBrowserProvider();
    const nextSigner = await browserProvider.getSigner();
    const nextNetwork = await browserProvider.getNetwork();

    setProvider(browserProvider);
    setSigner(nextSigner);
    setAddress(await nextSigner.getAddress());
    setNetwork(nextNetwork.name === "unknown" ? `Chain ${nextNetwork.chainId.toString()}` : nextNetwork.name);
  }, []);

  const connectWallet = useCallback(async () => {
    setIsConnecting(true);
    setError(null);
    try {
      await hydrateWallet(true);
    } catch (connectError) {
      setError(getErrorMessage(connectError));
    } finally {
      setIsConnecting(false);
    }
  }, [hydrateWallet]);

  const disconnectWallet = useCallback(() => {
    setAddress(null);
    setProvider(null);
    setSigner(null);
    setNetwork(null);
    setError(null);
  }, []);

  useEffect(() => {
    void hydrateWallet(false).catch(() => undefined);

    const ethereum = typeof window === "undefined" ? undefined : window.ethereum;
    if (!ethereum?.on) return;

    const handleAccountsChanged = (accounts: unknown) => {
      if (!Array.isArray(accounts) || accounts.length === 0) {
        disconnectWallet();
        return;
      }
      void hydrateWallet(false).catch(() => disconnectWallet());
    };
    const handleChainChanged = () => void hydrateWallet(false).catch(() => disconnectWallet());

    ethereum.on("accountsChanged", handleAccountsChanged);
    ethereum.on("chainChanged", handleChainChanged);
    return () => {
      ethereum.removeListener?.("accountsChanged", handleAccountsChanged);
      ethereum.removeListener?.("chainChanged", handleChainChanged);
    };
  }, [disconnectWallet, hydrateWallet]);

  const value = useMemo(() => ({ address, provider, signer, network, isConnecting, error, connectWallet, disconnectWallet }), [address, provider, signer, network, isConnecting, error, connectWallet, disconnectWallet]);

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useWallet(): WalletContextValue {
  const context = useContext(WalletContext);
  if (!context) throw new Error("useWallet must be used inside WalletProvider.");
  return context;
}
