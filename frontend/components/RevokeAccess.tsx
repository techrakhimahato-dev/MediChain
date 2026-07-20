"use client";

import { useState } from "react";

import { getContract } from "@/lib/contract";

export default function RevokeAccess(){

    const [doctor,setDoctor]=useState("");

    async function revoke(){

        const contract=await getContract();

        const tx=await contract.revokeAccess(doctor);

        await tx.wait();

        alert("Access Revoked");

    }

    return(

        <div className="border rounded-xl p-6 mt-6">

            <input

                placeholder="Doctor Wallet"

                value={doctor}

                onChange={(e)=>setDoctor(e.target.value)}

                className="border w-full p-3"

            />

            <button

                onClick={revoke}

                className="bg-red-600 text-white px-5 py-2 mt-4 rounded"

            >

                Revoke Access

            </button>

        </div>

    );

}