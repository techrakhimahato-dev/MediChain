"use client";

import { useState } from "react";

import { getContract } from "@/lib/contract";

export default function UploadRecord() {

    const [ipfsHash, setIpfsHash] = useState("");

    const [loading, setLoading] = useState(false);

    async function upload() {

        if (!ipfsHash) return;

        try {

            setLoading(true);

            const contract = await getContract();

            const tx = await contract.uploadRecord(ipfsHash);

            await tx.wait();

            alert("Record Uploaded!");

            setIpfsHash("");

        } catch (err) {

            console.log(err);

            alert("Transaction Failed");

        }

        setLoading(false);
    }

    return (

        <div className="border rounded-xl p-6">

            <h2 className="text-xl font-bold mb-4">

                Upload Medical Record

            </h2>

            <input

                value={ipfsHash}

                onChange={(e)=>setIpfsHash(e.target.value)}

                placeholder="Enter IPFS Hash"

                className="border w-full p-3 rounded mb-4"

            />

            <button

                onClick={upload}

                className="bg-blue-600 text-white px-6 py-2 rounded"

            >

                {

                    loading ?

                    "Uploading..."

                    :

                    "Upload"

                }

            </button>

        </div>

    );

}