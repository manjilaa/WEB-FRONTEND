import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import { BookOpen, FileText, Download, Bell, Clock } from "lucide-react";
import {materials, courses} from "../components/Uploads"

export default function TeacherDashboard() {
  return (
    <div
      className="flex min-h-screen"
      style={{
        background: "linear-gradient(135deg, #ffe4f1 0%, #ffb3d9 50%, #ffc0e0 100%)",
      }}
    >
      <Sidebar />

      <div className="flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-pink-700">
              Teacher Dashboard
            </h1>
            <p className="text-sm text-pink-500">
              Manage courses, attendance, and teaching materials
            </p>
          </div>

          <button
            onClick={() => {
              localStorage.clear();         // remove all saved user data
              window.location.href = "/login"; // redirect to login page
            }}
            className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg shadow"
          >
            Logout
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <StatCard title="My Courses" value="4" icon={<BookOpen />} color="bg-pink-400" />
          <StatCard title="Notes Uploaded" value="18" icon={<FileText />} color="bg-pink-500" />
          <StatCard title="Downloads" value="9" icon={<Download />} color="bg-pink-600" />
          <StatCard title="Updates" value="3" icon={<Bell />} color="bg-pink-300" />
        </div>

        {/* Attendance Section */}
        <div className="bg-white bg-opacity-90 p-6 rounded-xl shadow-md mb-10">
          <h2 className="text-xl font-bold text-pink-700 mb-4">Mark Attendance</h2>
          <div className="flex flex-wrap gap-4">
            {courses.map((course, idx) => (
              <button
                key={idx}
                className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-lg shadow transition-all"
              >
                {course}
              </button>
            ))}
          </div>
        </div>

        {/* Teaching Materials */}
        <div className="bg-white bg-opacity-90 p-6 rounded-xl shadow-md">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold text-pink-700">Teaching Materials</h2>
            <button className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg text-sm shadow">
              + Upload
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {materials.map((file, index) => (
              <div
                key={index}
                className="bg-pink-50 p-4 rounded-lg shadow hover:shadow-lg flex justify-between items-center"
              >
                <span className="text-pink-700">{file}</span>
                <button className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-1 rounded-lg text-sm shadow">
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}