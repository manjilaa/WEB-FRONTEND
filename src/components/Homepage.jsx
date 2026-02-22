import { Link } from "react-router-dom";
import { BookOpen, Users, FileText } from "lucide-react";
import Nav from "../components/Nav";

export default function Home() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: "linear-gradient(135deg, #ffe4f1 0%, #ffb3d9 50%, #ffc0e0 100%)",
      }}
    >

      {/* Navbar */}
        <Nav />
      <br />
      <br />
      {/* Hero */}
      <div className="flex-1 flex flex-col justify-center items-center text-center px-6">
        <h2 className="text-4xl font-bold mb-4 text-pink-700">
          Master Your Time - Time Management Learning Platform
        </h2>

        <p className="text-pink-600 max-w-xl mb-8">
          Learn proven time management techniques, download resources, manage your schedule effectively and track your progress.
        </p>

        <Link
          to="/login"
          className="bg-pink-500 text-white px-6 py-3 rounded-lg shadow hover:bg-pink-600"
        >
          Get Started
        </Link>
      </div>
      <br />

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10 pb-16">
        <Feature icon={<BookOpen size={28} />} title="Courses" desc="Learn time management strategies and productivity techniques" />
        <Feature icon={<FileText size={28} />} title="Resources" desc="Access planning templates and productivity guides" />
        <Feature icon={<Users size={28} />} title="Expert Guidance" desc="Connect with time management coaches and mentors" />
      </div>
    </div>
  );
}


function Feature({ icon, title, desc }) {
  return (
    <div className="bg-white bg-opacity-90 p-6 rounded-xl shadow text-center">
      <div className="flex justify-center text-pink-600 mb-3">{icon}</div>
      <h3 className="font-semibold text-pink-700 mb-2">{title}</h3>
      <p className="text-sm text-pink-500">{desc}</p>
    </div>
  );
}