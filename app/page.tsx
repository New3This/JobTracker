import TrackerColumn from "./components/TrackerColumn";
import { redirect } from "next/navigation";
import { getUser } from "./lib/auth";
export default async function Home() {

    const user = await getUser();
    if (!user) {
        redirect("/pages/homepage");
    }

    const status = ["wishlist", "interviewing", "applied", "offer", "rejected"];


    return (

        <div className="pl-4 pr-4 pt-4">
            <div className="font-bold text-xl">Job Hunt</div>
            <p className="pb-4">Track your job applications here</p>
            <div className="flex flex-row gap-4 bg-white h-[80vh]">
                {status.map((status) => (
                    <TrackerColumn key={status} status={status} />
                ))}
            </div>
        </div>
    );
}
