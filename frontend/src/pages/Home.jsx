import { useNavigate } from "react-router-dom";
export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 via-transparent to-blue-400/5 pointer-events-none" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-400/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-400/5 rounded-full blur-3xl" />
      <div className="relative z-10">
        <div className="inline-block bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs font-mono tracking-widest px-4 py-2 rounded-full mb-8 uppercase">Multi-Facility Competitive Fitness</div>
        <h1 className="text-6xl md:text-8xl font-black text-white tracking-tight mb-6 leading-none">SPORT<span className="text-yellow-400">SPHERE</span></h1>
        <p className="text-gray-400 text-lg max-w-lg mb-10 leading-relaxed">Track performance across gyms, pools, and sports grounds. Compete globally. Rise through the leaderboards.</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button onClick={() => navigate("/facilities")} className="bg-yellow-400 text-gray-950 font-black px-8 py-4 rounded-xl hover:bg-yellow-300 transition-all hover:scale-105 text-lg">🏟 Explore Facilities</button>
          <button onClick={() => navigate("/register")} className="border-2 border-gray-700 text-white font-bold px-8 py-4 rounded-xl hover:border-yellow-400 hover:text-yellow-400 transition-all text-lg">Create Account →</button>
        </div>
        <div className="flex gap-8 justify-center mt-16 flex-wrap">
          <div className="text-center"><div className="text-3xl font-black text-yellow-400">3</div><div className="text-gray-500 text-sm mt-1">Facilities</div></div>
          <div className="text-center"><div className="text-3xl font-black text-yellow-400">5+</div><div className="text-gray-500 text-sm mt-1">Tasks</div></div>
          <div className="text-center"><div className="text-3xl font-black text-yellow-400">MAX</div><div className="text-gray-500 text-sm mt-1">& MIN Metrics</div></div>
        </div>
      </div>
    </div>
  );
}