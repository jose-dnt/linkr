"use client";

import { createContext, useContext, useEffect, useState } from 'react';
import { User } from '@/types';
import { authLogin, authLogout, authRegister } from '@/lib/api/auth';

interface UserContextType {
    user: User | null;
    login: (username: string, password: string) => void;
    register: (username: string, password: string) => void;
    logout: () => void;
};

const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({ children }: { children: React.ReactNode }) {

    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        async function loadUser() {
            const res = await fetch("/api/me");
            if (!res.ok) return null;
            const userData = await res.json();
            if (!userData) return null
            setUser(userData);
        }
        loadUser();
    }, [])

    async function login(username:string, password: string) {
        const userData = await authLogin(username, password);
        if (!userData) {
            alert("Invalid username or password!")
            return null;
        };
        setUser(userData);
    }

    async function register(username: string, password: string) {
        const userData = await authRegister(username, password);
        if (!userData) {
            alert("User already exists!")
            return null;
        };
        setUser(userData);
    }

    async function logout() {
        await authLogout();
        setUser(null);
    }

    return (
        <UserContext.Provider
            value={{user, login, register, logout}}
        >
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const ctx = useContext(UserContext);
    if (!ctx) throw new Error("useUser must be used inside UserProvider");
    return ctx;
}
