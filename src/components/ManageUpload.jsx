import Sidebar from "../components/Sidebar";
import { materials } from "../components/Uploads";
import { Trash2Icon} from "lucide-react";

export default function ManageUploads () {
    return (
        <div
          className="flex min-h-screen"
          style={{
            background: "linear-gradient(135deg, #ffe4f1 0%, #ffb3d9 50%, #ffc0e0 100%)",
          }}
        >
            <Sidebar />
            {/* Page Contents */}
            <div className="flex flex-col p-6">
                {/* Hero Heading */}
                <div className="flex">
                    <p className="text-2xl font-bold text-pink-700">Video Software Engineering</p>
                    <button className="ml-50 bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg text-sm shadow">
                    + Upload
                    </button>
                </div>
                {/* Materials */}
                <div className="mt-4 bg-white bg-opacity-90 p-6 rounded-sm shadow-md">
                <div className="grid  gap-4">
                    {materials.map((file, index) => (
                    <div
                        key={index}
                        className="bg-pink-50 p-4 rounded-lg shadow hover:shadow-lg flex justify-between items-center"
                    >
                        <span className="text-pink-700">{file}</span>
                        <button className="bg-pink-500 hover:bg-pink-600 text-white px-2 py-1 rounded-lg text-sm shadow">
                        <Trash2Icon />
                        </button>
                    </div>
                    
                    ))}
                </div>
                </div>
            </div>
        </div>
    );
}