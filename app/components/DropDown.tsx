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
			<button onClick={(event) => {event.stopPropagation(); updateStatus(jobID, "wishlist")}} className="hover:bg-pink-100 cursor-pointer rounded p-1 text-left"> Move to Wishlist </button>
			<button onClick={(event) => {event.stopPropagation(); updateStatus(jobID, "interviewing")}} className="hover:bg-pink-100 cursor-pointer rounded p-1 text-left"> Move to Interviewing </button>
			<button onClick={(event) => {event.stopPropagation(); updateStatus(jobID, "applied")}} className="hover:bg-pink-100 cursor-pointer rounded p-1 text-left"> Move to Applied </button>
			<button onClick={(event) => {event.stopPropagation(); updateStatus(jobID, "offer")}} className="hover:bg-pink-100 cursor-pointer rounded p-1 text-left"> Move to Offer </button>
			<button onClick={(event) => {event.stopPropagation(); updateStatus(jobID, "rejected")}} className="hover:bg-pink-100 cursor-pointer rounded p-1 text-left"> Move to Rejected </button>
		</div>
	)
}