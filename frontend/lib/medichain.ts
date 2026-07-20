import { isAddress } from "ethers";
import { getContract, getReadContract } from "@/lib/contract";

export interface MedicalRecord {
  ipfsHash: string;
  timestamp: bigint;
}

export interface TransactionResult {
  hash: string;
}

function requireAddress(address: string, label: string): void {
  if (!isAddress(address)) {
    throw new Error(`${label} must be a valid Ethereum address.`);
  }
}

function requireIpfsHash(ipfsHash: string): void {
  if (!ipfsHash.trim()) {
    throw new Error("Enter an IPFS CID or URI before uploading.");
  }
}

export async function getRecordCount(patient: string): Promise<number> {
  requireAddress(patient, "Patient address");
  const count = await getReadContract().getRecordCount(patient) as bigint;
  return Number(count);
}

export async function viewRecord(patient: string, index: number): Promise<MedicalRecord> {
  requireAddress(patient, "Patient address");
  if (!Number.isSafeInteger(index) || index < 0) {
    throw new Error("Record index must be a non-negative integer.");
  }

  // `viewRecord` authorizes against msg.sender, so its read call must use the connected signer.
  const record = await (await getContract()).viewRecord(patient, index) as readonly [string, bigint];
  return { ipfsHash: record[0], timestamp: record[1] };
}

export async function uploadRecord(ipfsHash: string): Promise<TransactionResult> {
  requireIpfsHash(ipfsHash);
  const transaction = await (await getContract()).uploadRecord(ipfsHash.trim());
  await transaction.wait();
  return { hash: transaction.hash };
}

export async function grantAccess(doctor: string): Promise<TransactionResult> {
  requireAddress(doctor, "Doctor address");
  const transaction = await (await getContract()).grantAccess(doctor);
  await transaction.wait();
  return { hash: transaction.hash };
}

export async function revokeAccess(doctor: string): Promise<TransactionResult> {
  requireAddress(doctor, "Doctor address");
  const transaction = await (await getContract()).revokeAccess(doctor);
  await transaction.wait();
  return { hash: transaction.hash };
}
