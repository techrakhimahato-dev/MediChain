import { BrowserProvider, Contract } from "ethers";
import MediChainArtifact from "@/abi/MediChain.json";
import { CONTRACT_ADDRESS } from "@/constants/contract";
import { getEthereumProvider } from "@/lib/ethereum";

export const medichainAbi = MediChainArtifact.abi;

export function getBrowserProvider(): BrowserProvider {
  return new BrowserProvider(getEthereumProvider());
}

export async function getContract(): Promise<Contract> {
  const provider = getBrowserProvider();
  const signer = await provider.getSigner();

  return new Contract(CONTRACT_ADDRESS, medichainAbi, signer);
}

export function getReadContract(): Contract {
  return new Contract(CONTRACT_ADDRESS, medichainAbi, getBrowserProvider());
}
