import { Globe, Book, Search } from "lucide-react";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";


export default function Courses () {
    return (
        <div
          className="flex min-h-screen"
          style={{
            background: "linear-gradient(135deg, #ffe4f1 0%, #ffb3d9 50%, #ffc0e0 100%)",
          }}
        >
              <Sidebar />
              {/* Main content */}
              <div className="p-6 flex flex-col flex-wrap">
                <h1 className="text-2xl font-bold text-pink-700">Enroll in Courses</h1>
                <br />
                <h1 className="font-semibold pb-3 text-pink-600">Available Time Management Courses</h1>
                {/* {Courses available cards}*/}
                <div className="flex gap-6">
                    <div className="flex flex-col p-2 bg-pink-100 items-end rounded-lg">
                        <StatCard icon={<Globe />} title="TM 101" value="Time Management Basics"/>
                        <button className="bg-white px-2 mx-4 mb-2 rounded-sm hover:bg-pink-50">Enroll</button>
                    </div>
                    <div className="flex flex-col p-2 bg-pink-100 items-end rounded-lg">
                        <StatCard icon={<Book />} title="TM 102" value="Priority Management"/>
                        <button className="bg-white px-2 mx-4 mb-2 rounded-sm hover:bg-pink-50">Enroll</button>
                    </div>
                    <div className="flex flex-col p-2 bg-pink-100 items-end rounded-lg">
                        <StatCard icon={<Search />} title="TM 103" value="Productivity Optimization"/>
                        <button className="bg-white px-2 mx-4 mb-2 rounded-sm hover:bg-pink-50">Enroll</button>
                    </div>
            </div>
            {/* Enrolled Courses List */}
            <div className="flex flex-col bg-white bg-opacity-90 mt-8 rounded-sm p-4">
                <p className="font-medium pb-4 text-pink-700">Your Courses</p>
                <p className="text-pink-600">You haven't enrolled in any courses. Click Enroll on any above courses to continue.</p>
            </div>   
            </div>
        </div>
    );
}