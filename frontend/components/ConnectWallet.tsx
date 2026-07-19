"use client";

import { useState } from "react";
import { getProvider } from "@/lib/ethereum";

export default function ConnectWallet() {
  const [walletAddress, setWalletAddress] = useState("");
  const [network, setNetwork] = useState("");

  const connectWallet = async () => {
    try {
      const provider = await getProvider();

      // Request wallet connection
      await provider.send("eth_requestAccounts", []);

      // Get signer
      const signer = await provider.getSigner();

      // Wallet address
      const address = await signer.getAddress();

      // Network
      const net = await provider.getNetwork();

      setWalletAddress(address);
      setNetwork(net.name);
    } catch (error) {
      console.error(error);
      alert("Failed to connect MetaMask.");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-xl">

      <button
        onClick={connectWallet}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
      >
        Connect Wallet
      </button>

      {walletAddress && (
        <div className="mt-6 space-y-2">

          <p>
            <strong>Wallet:</strong>
          </p>

          <p className="break-all text-gray-700">
            {walletAddress}
          </p>

          <p>
            <strong>Network:</strong> {network}
          </p>

        </div>
      )}

    </div>
  );
}