import linkIcon from "../../assets/images/link.png";
import Link from "next/link";
import deleteIcon from "../../assets/images/remove.png"
import { useState } from "react";

export default function JobCard ({job, handleDel} : {job : { id : number, position: string, company: string, salary: number | null, description: string | null, location: string | null, tag: string | null, url: string | null}, handleDel : () => void}) {
	const tagArray = job.tag ? job.tag.split(",") : "";

	return (
		<div className="flex flex-col " key={job.id}>
			<div className="text-black text-1xl font-bold">{job.position}</div>
			<div className="flex flex-row gap-1">
				<div className="text-gray-500 text-sm">{job.company}</div>
				<div className="text-gray-500 text-sm">{job.salary ? job.salary : null}</div>
			</div>
			
			<div className="text-black text-sm">{job.location}</div>
			<div className="text-neutral-700 text-xs">{job.description}</div>
			<div className="text-black flex flex-row text-xs gap-1 pt-2 pb-2">
				{tagArray !== "" ? tagArray.map((tag) => (
					<div key={tag} className="bg-blue-400 rounded-lg p-2 text-blue-700">{tag}</div>
				)) : null}
			</div>
			{job.url && (
				<Link href={job.url} target="_blank" rel="noopener noreferrer">
					<img src={linkIcon.src} className="w-3 h-3"/> {/*treated like relative path if no https:*/}
				</Link>
			)}
		</div>

	);
}

