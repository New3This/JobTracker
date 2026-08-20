"use client"

import { useState } from "react";
import Link from "next/link";
import Logout from "../components/Logout";

type TokenType = {
    id: number;
    username: string;
    email: string;
}

export default function Navbar({ user }: { user: TokenType | null }) {

    const [dropDown, setDropDown] = useState(false);

    const findLogin = () => {
        window.location.href = "/pages/login";
    }

    return (
        <nav className="flex items-center justify-between bg-amber-50 p-4">

             <Link href={"/pages/homepage"}>
                    <div className="cursor-pointer text-3xl">Application Tracker</div>
            </Link>     

            <div className="flex items-center gap-4 flex-direction-row">
                <Link href={"/"}>
                    <div className="cursor-pointer">Dashboard</div>
                </Link>
                <div>
                    {user ? <button onClick={() => setDropDown(!dropDown)} className="bg-amber-300 rounded-full w-10 h-10 cursor-pointer">{user.username.charAt(0)}</button> : <Link href={"/pages/login"}><div>Login</div></Link>}
                    
                    {dropDown && (
                        <div className="absolute right-4 top-12 bg-white text-black p-2 rounded-lg shadow-lg flex flex-col gap-2">
                            <div>
                                <div>{user!.username.charAt(0).toLocaleUpperCase() + user!.username.slice(1)}</div>
                                <div className="">{user!.email.charAt(0).toLocaleUpperCase() + user!.email.slice(1)}</div>
                            </div>
                            <div><Logout/></div>
                        </div>
                    )}
                </div>
            </div>

        </nav>
    );
}