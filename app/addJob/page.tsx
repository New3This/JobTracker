import JobForm from "../components/JobForm";

const validStatuses = ["wishlist", "interviewing", "applied", "offer", "rejected"];

export default function AddJob({ searchParams }: { searchParams: { status?: string } }) {
    const selectedStatus = validStatuses.includes(searchParams.status ?? "") ? searchParams.status : "wishlist";

    return (
        <div className="p-8">
            <div className="mb-6 text-2xl font-bold">Add Job Application</div>
            <JobForm initialStatus={selectedStatus} />
        </div>
    )
}