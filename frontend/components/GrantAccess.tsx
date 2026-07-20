"use client";

import { useState } from "react";

import { getContract } from "@/lib/contract";

export default function GrantAccess() {

    const [doctor,setDoctor]=useState("");

    async function grant(){

        const contract=await getContract();

        const tx=await contract.grantAccess(doctor);

        await tx.wait();

        alert("Access Granted");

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

                onClick={grant}

                className="bg-purple-600 text-white px-5 py-2 mt-4 rounded"

            >

                Grant Access

            </button>

        </div>

    );

}