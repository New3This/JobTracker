"use client";

import Link from "next/link";
import { useState } from "react";
import SampleA from "../../../assets/images/sampleA.png";
import SampleB from "../../../assets/images/sampleB.png";

export default function Homepage() {

    const [imageA, setImageA] = useState(true);
    const [imageB, setImageB] = useState(false);


    return (
        <main className="bg-amber-200 min-h-screen flex flex-col items-center p-3">
            <div className="flex flex-col items-center gap-3 w-4xl text-center">
                <div className="text-6xl font-bold">The efficient way of tracking your job applications</div>
                <button className="bg-amber-500 text-white py-2 px-4 rounded-lg hover:bg-amber-600">
                    <Link href="/pages/register" className="text-2xl text-black">Start for Free</Link>
                </button>
                <div className="text-2xl text-gray-500">Create, organise and manage your applications all in one place</div>
                <div className="text-lg italic">No matter what interview stage or who you're applying for</div>
            </div>

            <div className="flex flex-row gap-3 p-3">
                <button className="bg-amber-300 p-5 rounded-2xl cursor-pointer" onClick={() => { setImageA(true); setImageB(false); }}>Manage Applications</button>
                <button className="bg-amber-300 p-5 rounded-2xl cursor-pointer" onClick={() => { setImageB(true); setImageA(false); }}>Track Them</button>
            </div>
            {imageA && (
                <div className="flex flex-row gap-3 p-3">
                    <img src={SampleA.src} />
                </div>
            )}
            {imageB && (
                <div className="flex flex-row gap-3 p-3">
                    <img src={SampleB.src} />
                </div>
            )}


        </main>
    );
}
