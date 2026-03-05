import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isActive = (path) => location.pathname === path;
  return (
    <nav className="bg-gray-950/90 backdrop-blur border-b border-gray-800 px-8 py-4 flex items-center justify-between sticky top-0 z-50">
      <Link to="/" className="text-yellow-400 font-black text-2xl tracking-widest">SPORT<span className="text-blue-400">SPHERE</span></Link>
      <div className="flex gap-2 items-center">
        <Link to="/facilities" className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${isActive("/facilities") ? "bg-gray-800 text-white" : "text-gray-400 hover:text-white"}`}>Facilities</Link>
        {user ? (
          <>
            <Link to="/profile" className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${isActive("/profile") ? "bg-gray-800 text-white" : "text-gray-400 hover:text-white"}`}>Profile</Link>
            {user.role === "admin" && <Link to="/admin" className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${isActive("/admin") ? "bg-yellow-400 text-gray-950" : "text-yellow-400 hover:bg-yellow-400/10"}`}>Admin</Link>}
            <div className="w-8 h-8 rounded-full bg-yellow-400/10 border border-yellow-400 flex items-center justify-center text-yellow-400 font-black text-sm ml-2">{user.name?.[0]?.toUpperCase()}</div>
            <button onClick={() => { logout(); navigate("/"); }} className="text-gray-500 hover:text-red-400 text-sm transition-all ml-1">Logout</button>
          </>
        ) : (
          <Link to="/login" className="bg-yellow-400 text-gray-950 font-black px-5 py-2 rounded-xl text-sm hover:bg-yellow-300 transition-all">Login</Link>
        )}
      </div>
    </nav>
  );
}