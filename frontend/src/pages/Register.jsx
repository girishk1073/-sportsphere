import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try { const { data } = await api.post("/auth/register", form); login(data); navigate("/facilities"); }
    catch (err) { setError(err.response?.data?.message || "Registration failed"); }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950">
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-white mb-6">Create Account</h1>
        {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="text-gray-400 text-sm block mb-1">Full Name</label>
            <input className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white outline-none focus:border-yellow-400" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
          <div><label className="text-gray-400 text-sm block mb-1">Email</label>
            <input type="email" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white outline-none focus:border-yellow-400" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
          <div><label className="text-gray-400 text-sm block mb-1">Password</label>
            <input type="password" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white outline-none focus:border-yellow-400" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /></div>
          <button type="submit" className="w-full bg-yellow-400 text-gray-950 font-bold py-2.5 rounded-lg hover:bg-yellow-300 transition">Create Account</button>
        </form>
        <p className="text-gray-500 text-sm text-center mt-4">Have account? <Link to="/login" className="text-yellow-400">Sign in</Link></p>
      </div>
    </div>
  );
}