import { ViewerShell } from "@/app/viewer/_components/ViewerShell";


export default function VirtualViewer() {
    return (
        <div className="bg-gray-100 rounded-2xl flex items-center justify-center mb-10">
            <div className="h-[500px] w-full rounded-2xl">
            <ViewerShell />
            </div>
        </div>
    );
}