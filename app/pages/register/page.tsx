"use client"

import Link from "next/link";
import { SyntheticEvent, useState } from "react";

export default function Register () {
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string[] | null>(null);
    
    const handleSubmit = async (e:SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        const response = await fetch("/api/auth/register", {
            method: "POST",
            headers: {
                "Content-type" : "application/json"
            },
            body: JSON.stringify({
                email, username, password
            })
        })

        const data = await response.json();

        if (response.ok) {
            // full navigation so browser applies Set-Cookie before the next request
            window.location.href = "/";
        }
        else {
            setError(data.errorArray);
        }
    }
    
    return (
        <main className="min-h-screen flex items-center justify-center bg-amber-50 p-6">
            <div className="w-full max-w-md bg-white rounded-xl shadow-md p-6">
                <h2 className="text-2xl font-semibold text-gray-800 text-center mb-4">Create an account</h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="flex flex-col">
                        <label className="text-sm font-medium text-gray-700 mb-1">Username</label>
                        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="border border-gray-300 rounded-md px-3 py-2"/>
                    </div>

                    <div className="flex flex-col">
                        <label className="text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="border border-gray-300 rounded-md px-3 py-2"/>
                    </div>

                    <div className="flex flex-col">
                        <label className="text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="border border-gray-300 rounded-md px-3 py-2"/>
                    </div>

                    <button type="submit" className="mt-2 w-full bg-amber-500 text-white py-2 rounded-md hover:bg-amber-600">Create account</button>
                </form>

                {error && (
                    <>
                        <div>Password must: </div> 


                        <ul className="list-disc ml-7">
                                {error?.map((err) => (
                                    <li key={err} className="text-sm text-red-600">{err}</li>
                            ))}
                        </ul>
                    </>
                )}
                <div className="text-center text-sm text-gray-600 mt-4">
                    Already have an account? <Link href="/pages/login" className="text-amber-600 font-medium">Login</Link>
                </div>
            </div>
        </main>
    )

}