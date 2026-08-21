"use client"

import { SyntheticEvent } from "react";
import { useState, useEffect } from "react";
import { useJobs } from "../context/JobContent";
import { useSearchParams, useRouter } from "next/navigation";

type JobFormProps = {
    initialStatus?: string;
};


export default function JobForm({ initialStatus  }: JobFormProps) {
    const [company, setCompany] = useState("");
    const [position, setPosition] = useState("");
    const [location, setLocation] = useState("");
    const [salary, setSalary] = useState<number | null>(null);    
    const [url, setURL] = useState("");
    const [tags, setTags] = useState("");
    const [description, setDescription] = useState("");
    const {jobs, setJobs} = useJobs();

    const searchParams = useSearchParams();
    const status = searchParams.get("status");
    const router = useRouter(); 

    const editJob = searchParams.get("edit");
    const selectJob = jobs.find(job => job.id === parseInt(editJob as string));

    useEffect(() => {
        if (selectJob) {
                setCompany(selectJob.company);
                setPosition(selectJob.position);
                setLocation(selectJob.location ?? "");
                setSalary(selectJob.salary);
                setURL(selectJob.url ?? "");
                setTags(selectJob.tag ?? "");
                setDescription(selectJob.description ?? "");
        }
    }, [selectJob]);

    const handleSubmit = async (e : SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        const job = {
            status: selectJob?.status ?? status,
            position,
            salary,
            company,
            desc: description,
            location,
            tag : tags,
            url
        }
        let response;

        if (editJob) {
            response = await fetch(`/api/jobs/${editJob}`, {
                method: "PATCH",
                headers: {
                    "Content-Type" : "application/json"
                },
                body: JSON.stringify(job),
            });
        }

        else {
            response = await fetch('/api/jobs', {
                method: "POST",
                headers: {
                    "Content-Type" : "application/json"
                },
                body: JSON.stringify(job),
            });
        }


        if (response.ok) {
            const receivedJob = await response.json();

            if (editJob) {
                setJobs(prev => prev.map(job => job.id === receivedJob.id ? receivedJob : job));
            }
            else {
                setJobs(prev => [...prev, receivedJob]);
            }
            router.back();
        }
    }
    
    return (
            <form onSubmit={handleSubmit} className="bg-gray-50">
                <div className="flex flex-col gap-2 border-2 border-black w-md pb-3 pl-5 pr-5">
                    <div className="flex justify-end pt-5">
                        <button type="button" className="cursor-pointer text-red-600 text-2xl bg-gray-50 w-10 text-end" onClick={() => router.back()}>X</button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col">
                            <label>Company:* </label>
                            <input className="border-2 border-black p-2 text-xl" value={company} onChange={(e) => setCompany(e.target.value)} required />
                        </div>
                        <div className="flex flex-col">
                            <label>Position:* </label>
                            <input className="border-2 border-black p-2 text-xl" value={position} onChange={(e) => setPosition(e.target.value)} required />
                        </div>
                        <div className="flex flex-col">
                            <label>Location: </label>
                            <input className="border-2 border-black p-2 text-xl" value={location ? location.toString() : ''} onChange={(e) => setLocation(e.target.value)} />
                        </div>
                        <div className="flex flex-col">
                            <label>Salary: </label>
                            <input className="border-2 border-black p-2 text-xl" value={salary ? salary.toString() : ''} onChange={(e) => setSalary(e.target.value ? Number(e.target.value) : null)} placeholder="0"/>
                        </div>
                    </div>

                    <label>Job URL: </label>
                    <input className="border-2 border-black p-2 text-xl" type="url" value={url ? url : ''} onChange={(e) => setURL(e.target.value)} placeholder="https://example.job.com/"/>
                    <label>Tags: </label>
                    <input className="border-2 border-black p-2 text-xl" value={tags ? tags : ''} onChange={(e) => setTags(e.target.value)} placeholder="NextJS, Prisma, Fullstack"/>
                    <label>Description: </label>
                    <input className="border-2 border-black p-2 text-xl" value={description ? description : ''} onChange={(e) => setDescription(e.target.value)} placeholder="Job description"/>
                    <button className="b-1 border-black bg-blue-200 p-5 text-2xl cursor-pointer hover:bg-blue-300" type="submit">Submit</button>
                </div>
            </form>
    )
}