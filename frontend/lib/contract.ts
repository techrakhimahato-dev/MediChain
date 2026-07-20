import { ethers } from "ethers";

import ABI from "@/abi/MediChain.json";

import { CONTRACT_ADDRESS } from "@/constants/contract";

export async function getContract() {

    if (!window.ethereum) {
        throw new Error("MetaMask not found");
    }

    const provider = new ethers.BrowserProvider(window.ethereum);

    const signer = await provider.getSigner();

    return new ethers.Contract(
        CONTRACT_ADDRESS,
        ABI,
        signer
    );
}