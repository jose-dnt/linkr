"use client";

import { Redirect } from '@/types';
import React, { createContext, useContext, useState } from 'react';

interface ConfigContextType {
    link: string;
    setLink: React.Dispatch<React.SetStateAction<string>>;
    name: string;
    setName: React.Dispatch<React.SetStateAction<string>>;
    currentRedirect: Redirect | null;
    setCurrentRedirect: React.Dispatch<React.SetStateAction<Redirect | null>>;
};

const ConfigContext = createContext<ConfigContextType | null>(null);

export function ConfigProvider({ children }: { children: React.ReactNode }) {

    const [link, setLink] = useState<string>("");
    const [name, setName] = useState<string>("");
    const [currentRedirect, setCurrentRedirect] = useState<Redirect | null>(null);

    return (
        <ConfigContext.Provider
            value={{link, setLink, name, setName, currentRedirect, setCurrentRedirect}}
        >
            {children}
        </ConfigContext.Provider>
    );
};

export function useConfig() {
    const ctx = useContext(ConfigContext);
    if (!ctx) throw new Error("useConfig must be used inside ConfigProvider");
    return ctx;
};
