import { Mail, Lock } from "lucide-react";
import Input from "../components/Input";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please fill all fields!");
      return;
    }

    const savedUserType = localStorage.getItem("userType");
    localStorage.setItem("userEmail", email);

    // Redirect based on role
    if (savedUserType === "teacher") navigate("/teacher-dashboard");
    else navigate("/student-dashboard");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        background: "linear-gradient(135deg, #a26080 0%, #ffb3d9 50%, #ffc0e0 100%)",
      }}
    >
      <div className="bg-white w-full max-w-md p-10 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-pink-700 text-center mb-2">Welcome Back</h1>
        <p className="text-center text-pink-500 mb-6">Login to your LMS account</p>

        <div className="space-y-4">
          <Input value={email} onChange={e => setEmail(e.target.value)} icon={<Mail />} placeholder="Email" />
          <Input value={password} onChange={e => setPassword(e.target.value)} type="password" icon={<Lock />} placeholder="Password" />
        </div>

        <button
          onClick={handleLogin}
          className="w-full mt-6 bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-xl shadow text-center font-medium"
        >
          Login
        </button>

        <p className="text-sm text-center mt-5 text-gray-600">
          Don't have an account?{" "}
          <a href="/signup" className="text-pink-600 hover:underline font-medium">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}