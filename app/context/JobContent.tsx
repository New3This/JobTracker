"use client"

import { createContext, useContext, useEffect, useState } from "react";

type Job = {
    id: number;
    status: string;
    position: string;
    salary: number | null;  
    company: string;
    description: string | null;
    location: string | null;
    tag: string | null;
    url: string | null;
}

type JobContextType = {
    jobs: Job[],
    setJobs: React.Dispatch<React.SetStateAction<Job[]>>;

}

const JobContext = createContext<null | JobContextType>(null);

export function JobProvider({children} : {children: React.ReactNode}) {
    const [jobs, setJobs] = useState<Job[]>([]);

    useEffect(() => {
        async function spawnJobs() {
            const response = await fetch('/api/jobs');
            const data = await response.json();
            if (Array.isArray(data)) {
                setJobs(data);
            }
        }

        spawnJobs();
    }, [])
    return (
        <JobContext.Provider value={{jobs, setJobs}}>
            {children}
        </JobContext.Provider>
    )
}

export function useJobs() {
    const context = useContext(JobContext);
    if (!context) {
        throw new Error("Provider boundary error");
    }
    return context;
}