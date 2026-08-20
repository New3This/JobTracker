import { useEffect, useRef } from "react"
import { useRouter } from "next/navigation";

export default function DropDown ({ jobID, updateStatus, toggleDropdown } : { jobID: number, updateStatus: (id: number, statusUpdate: string) => void, toggleDropdown : () => void}) {

	const dropdown = useRef<HTMLDivElement>(null);
	const router = useRouter();
	
	useEffect(() => {
		
		const clickLocation = (event : MouseEvent) => {
			if (dropdown.current && !dropdown.current.contains(event.target as Node)) {
				toggleDropdown();
			}
		}

		document.addEventListener("mousedown", clickLocation);

		return () => {
			document.removeEventListener("mousedown", clickLocation);
		}
	}, [toggleDropdown]);


	return (
		<div ref={dropdown} className="absolute z-50 bg-white text-black p-2 rounded-lg shadow-lg flex flex-col gap-2 right-8 top-12">
      		<button onClick={(event) => {event.stopPropagation(); router.push(`/addJob?edit=${jobID}`)}} className="hover:bg-pink-100 cursor-pointer rounded p-1"> Edit </button>
			<button onClick={(event) => {event.stopPropagation(); updateStatus(jobID, "wishlist")}} className="hover:bg-pink-100 cursor-pointer rounded p-1"> Wishlist </button>
			<button onClick={(event) => {event.stopPropagation(); updateStatus(jobID, "interviewing")}} className="hover:bg-pink-100 cursor-pointer rounded p-1"> Interviewing </button>
			<button onClick={(event) => {event.stopPropagation(); updateStatus(jobID, "applied")}} className="hover:bg-pink-100 cursor-pointer rounded p-1"> Applied </button>
			<button onClick={(event) => {event.stopPropagation(); updateStatus(jobID, "offer")}} className="hover:bg-pink-100 cursor-pointer rounded p-1"> Offer </button>
			<button onClick={(event) => {event.stopPropagation(); updateStatus(jobID, "rejected")}} className="hover:bg-pink-100 cursor-pointer rounded p-1"> Rejected </button>
		</div>
	)
}