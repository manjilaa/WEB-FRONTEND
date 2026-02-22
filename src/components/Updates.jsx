import Sidebar from "../components/Sidebar";
import { ExternalLink, Bell } from "lucide-react";


export default function Updates () {
    return(

        <div
          className="flex min-h-screen"
          style={{
            background: "linear-gradient(135deg, #ffe4f1 0%, #ffb3d9 50%, #ffc0e0 100%)",
          }}
        >
            <Sidebar />
            {/* Hero Header */}
            <div className="flex flex-col p-6">
                <p className="text-2xl font-bold text-pink-700">Updates and Notifications</p>
                {/* Notification Lists */}
                <div className="bg-white bg-opacity-90 rounded-sm mt-6 min-w-lvg p-4 space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                        <Bell className="size-4 text-pink-600" />
                        <span className="text-pink-700">5 learners completed the Time Management Basics course.</span>
                        </div>
                        <ExternalLink className="size-4 ml-6 text-pink-600" />
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                        <Bell className="size-4 text-pink-600" />
                        <span className="text-pink-700">3 learners need assistance with Priority Matrix module.</span>
                        </div>
                        <ExternalLink className="size-4 ml-6 text-pink-600" />
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                        <Bell className="size-4 text-pink-600" />
                        <span className="text-pink-700">
                            You have 2 new messages from Smarika about Goal Setting Strategies.
                        </span>
                        </div>
                        <ExternalLink className="size-4 ml-6 text-pink-600" />
                    </div>
                </div>

            </div>
        </div>
    );
}