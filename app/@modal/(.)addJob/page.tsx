import JobForm from "../../components/JobForm";

export default function InterceptedJobForm () {

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
            <JobForm/>
        </div>
    )
}