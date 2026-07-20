import type { Eip1193Provider } from "ethers";

export interface MetaMaskProvider extends Eip1193Provider {
  on(event: "accountsChanged" | "chainChanged", listener: (...args: unknown[]) => void): void;
  removeListener?(event: "accountsChanged" | "chainChanged", listener: (...args: unknown[]) => void): void;
}

declare global {
  interface Window {
    ethereum?: MetaMaskProvider;
  }
}

export function getEthereumProvider(): MetaMaskProvider {
  if (typeof window === "undefined" || !window.ethereum) {
    throw new Error("MetaMask is not installed. Install MetaMask to use MediChain.");
  }

  return window.ethereum;
}
