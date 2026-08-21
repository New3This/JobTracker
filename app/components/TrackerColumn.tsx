"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import DropDown from "./DropDown";
import JobCard from "./JobCard";
import { useJobs } from "../context/JobContent";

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
};

export default function TrackerColumn( {status} : {status : string}) {

    const [openOptions, setOpenOptions] = useState<number | null>(null);
    const {jobs, setJobs} = useJobs();
    const router = useRouter();
    const [deleteJobId, setDeleteJobId] = useState<number | null>(null);
    const [deleteBtn, setDeleteBtn] = useState<number | null>(null);

    const handleDelete = async(id : number) => {

        const response = await fetch(`/api/jobs/${id}`, {
            method: "DELETE"
        });

        if (response.ok) {
            const deletedTask = await response.json();
            setJobs(prev => prev.filter(job => job.id !== id));
        }

    }

    const updateStatus = async (id: number, statusUpdate: string) => {
        const response = await fetch(`/api/jobs/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type" : "application/json"
            },
            body: JSON.stringify({
                status: statusUpdate
            })
        });
        if (response.ok) {
            setJobs(
                jobs.map((job) => {
                        if (job.id === id) {
                            return { ...job, status: statusUpdate };
                        }
                        return job;
                })
            )
        }

        setOpenOptions(null);
    }

	const styling = status === 'wishlist' ? 'border-yellow-600 bg-yellow-500' : status === 'interviewing' ? 'border-blue-600 bg-blue-500' : status === 'applied' ? 'border-green-600 bg-green-500' : status === 'offer' ? 'border-purple-600 bg-purple-500' : 'border-red-600 bg-red-500';


    return (
			<div className="bg-gray-200 text-white w-full rounded-lg flex flex-col gap-2">

                <div className={`header-div flex flex-row border-2 border-b-0  p-3 rounded-t-lg ${styling}`}>
                    <div className=" text-white w-full text-center">{status.charAt(0).toUpperCase() + status.slice(1)}</div>
                </div>  

                {jobs.filter((job) => job.status === status).map((job) => (
                    <div key={job.id} className="flex flex-col">
                        <div key={job.id} onClick={() => setDeleteJobId(prev => prev === job.id ? null : job.id)} className="relative bg-white/50 text-white p-5 border border-black mx-5 rounded-lg flex flex-row justify-between cursor-pointer box-shadow-md hover:shadow-lg transition-shadow duration-300">
                            <JobCard job={job} handleDel={() => handleDelete(job.id)}/>
                            <div className="flex flex-row">
                                <button className="cursor-pointer font-bold text-black" onClick={(event) => {setOpenOptions(job.id); event.stopPropagation();}}>⋮</button>
                                {
                                    openOptions === job.id && (
                                        <DropDown jobID={job.id} updateStatus={updateStatus} toggleDropdown={() => setOpenOptions(null)}/>
                                    )
                                }
                            </div>
                        </div>
                        {deleteJobId === job.id && (
                            <div className="grid grid-cols-[auto_auto] pl-5 pr-5 pt-1">
                                <div className={`${deleteBtn === job.id ? 'bg-red-500/50' : 'bg-red-500'} row-span-1 text-white p-3 text-center border rounded-lg cursor-pointer`} onClick={() => {setDeleteBtn(job.id); handleDelete(job.id);}}>Delete</div>
                                <div className="bg-blue-500 text-white p-3 text-center border rounded-lg row-span-1 cursor-pointer" onClick={() => router.push(`/addJob?edit=${job.id}`)}>Edit</div>
                            </div>
                        )}
                    </div>
                ))}

				<button className="bg-white/50 text-black border-black border-3 border-dotted mx-5 rounded-lg w-30 text-center cursor-pointer p-2" onClick={() => router.push(`/addJob?status=${status}`)}>+ Add Job</button>

            
            </div>
		)
    
}