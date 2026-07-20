"use client";

import { useState } from "react";

import { getContract } from "@/lib/contract";

export default function ViewRecords() {

    const [records, setRecords] = useState<any[]>([]);

    async function load() {

        try {

            const contract = await getContract();

            const signer = await contract.runner.getAddress();

            const count = await contract.getRecordCount(signer);

            let temp = [];

            for(let i=0;i<count;i++){

                const record = await contract.viewRecord(
                    signer,
                    i
                );

                temp.push(record);

            }

            setRecords(temp);

        }

        catch(err){

            console.log(err);

        }

    }

    return (

        <div className="border rounded-xl p-6 mt-6">

            <button

                onClick={load}

                className="bg-green-600 text-white px-5 py-2 rounded"

            >

                Load Records

            </button>

            {

                records.map((r,index)=>(

                    <div
                        key={index}
                        className="mt-4 border p-3 rounded"
                    >

                        <p>

                            <b>IPFS</b>

                            {r[0]}

                        </p>

                        <p>

                            <b>Timestamp</b>

                            {

                                new Date(

                                    Number(r[1])*1000

                                ).toLocaleString()

                            }

                        </p>

                    </div>

                ))

            }

        </div>

    );

}