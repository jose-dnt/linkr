'use client';

import { useState, useEffect, useRef } from "react";
import { useUser } from "@/context/UserContext";
import "./globals.css";
import { UserProvider } from "@/context/UserContext";
import { ConfigProvider } from "@/context/ConfigContext";



function Header() {

    const [mode, setMode] = useState<"login" | "register" | null>(null);
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const { user, login, register, logout } = useUser()

    function onUsername(event: React.ChangeEvent<HTMLInputElement>) {
        const newUsername = event.target.value; setUsername(newUsername);
    }

    function onPassword(event: React.ChangeEvent<HTMLInputElement>) {
        const newPassword = event.target.value; setPassword(newPassword);
    }

    async function handleAuth() {
        if (!username.trim() || !password.trim()) return;

        mode === "login" ? login(username, password) : register(username, password);

    }

    const panelRef = useRef<HTMLDivElement>(null);
    const loginButtonRef = useRef<HTMLButtonElement>(null);
    const registerButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        function handleClick(e: MouseEvent) {
            const target = e.target as Node;
            if ((panelRef.current && loginButtonRef.current && registerButtonRef.current)
                && (!panelRef.current.contains(target) && !loginButtonRef.current.contains(target) && !registerButtonRef.current.contains(target))) {
                setMode(null)
            }
        } document.addEventListener("click", handleClick);
        return () => {
            document.removeEventListener("click", handleClick);
        }
    }, [])

    return (
        <header className="absolute h-13 w-screen flex justify-between items-center p-5 bg-white gap-2 shadow-xl">
            <div className="flex justify-center items-center">
                <img width="75px" src="/logo.png"></img>
            </div>
            <div className="relative flex justify-center items-center">
                {!user &&
                    <div>
                        {/* Buttons */}
                        <div className="flex justify-center items-center gap-2 font-semibold font-mono">
                            <button
                                ref={registerButtonRef}
                                className="bg-green-600 h-9 w-25 text-white rounded-lg shadow-md transition duration-300 ease-in-out hover:scale-105 hover:bg-green-700"
                                onClick={(e) => { e.stopPropagation(); setMode(mode === "register" ? null : "register"); }}
                            >
                                REGISTER
                            </button>
                            <button
                                ref={loginButtonRef}
                                className="bg-blue-500 h-9 w-25 text-white rounded-lg shadow-md transition duration-300 ease-in-out hover:scale-105 hover:bg-blue-600"
                                onClick={(e) => { e.stopPropagation(); setMode(mode === "login" ? null : "login"); }}
                            >
                                LOG IN
                            </button>
                        </div>
                        {/* Panel */}
                        <div
                            ref={panelRef}
                            onClick={(e) => e.stopPropagation()}
                            className={`absolute top-full right-0 mt-2 z-50
      transition-all duration-300 ease-out
      ${mode ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"}
    `}
                        >
                            {mode &&
                                (<div className="bg-white border rounded-md p-4 space-y-3 shadow w-72">
                                    <h3 className="text-lg font-semibold text-center">
                                        {mode === "login" ? "Log in" : "Register"}
                                    </h3>
                                    <input type="text" placeholder="Username" className="w-full p-2 border rounded-md" onChange={onUsername} />
                                    <input type="password" placeholder="Password" className="w-full p-2 border rounded-md" onChange={onPassword} />
                                    <button
                                        className={`w-full py-2 rounded-md text-white transition ${mode === "login" ? "bg-blue-600 hover:bg-blue-700" : "bg-green-600 hover:bg-green-700"}`}
                                        onClick={handleAuth} > {mode === "login" ? "Log in" : "Register"}
                                    </button>
                                </div>)}
                        </div>
                    </div>
                }
                {
                    user &&
                    <div
                        className="flex justify-center items-center gap-5 font-mono font-semibold">
                        <h2 className="font-semibold font-mono">{user.username}</h2>
                        <button
                            onClick={logout}
                            className="bg-gray-600 h-9 w-25 text-white rounded-lg shadow-md transition duration-300 ease-in-out hover:scale-105 hover:bg-gray-700"
                        >
                            LOG OUT
                        </button>
                    </div>
                }
            </div>
        </header >
    )
}

export default function ClientLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <UserProvider>
            <ConfigProvider>
                <Header />
                <main>
                    {children}
                </main>
            </ConfigProvider>
        </UserProvider>
    );
}
