import Sidebar from "../components/Sidebar";
import Input from "../components/Input";

export default function CreateCourse() {
  return (
    <div
      className="flex min-h-screen"
      style={{
        background: "linear-gradient(135deg, #ffe4f1 0%, #ffb3d9 50%, #ffc0e0 100%)",
      }}
    >
      <Sidebar />
      {/* Main content */}
      <div className="flex-1 p-10 flex">
        <div className="w-full max-w-full bg-white bg-opacity-90 p-8 rounded-xl shadow-md">
            
          {/* Title */}
          <h2 className="text-2xl font-bold text-pink-700 mb-6">
            Create New Time Management Course
          </h2>

          {/* Form */}
          <div className="space-y-5">
            <Input placeholder="Course Name" />
            <Input placeholder="Course Code" />

            <textarea
              placeholder="Course Description"
              rows="4"
              className="w-full border rounded-lg p-3 outline-none"
            />

            <button className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-lg shadow">
              Create Course
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}