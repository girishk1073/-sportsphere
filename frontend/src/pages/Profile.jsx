import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
export default function Profile() {
  const { user } = useAuth();
  const [bests, setBests] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { api.get("/performances/mypersonal").then(({ data }) => { setBests(data); setLoading(false); }); }, []);
  return (
    <div className="min-h-screen bg-gray-950 p-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-8 flex items-center gap-6 mb-8">
          <div className="w-20 h-20 rounded-2xl bg-yellow-400/10 border-2 border-yellow-400 flex items-center justify-center text-yellow-400 font-black text-3xl">{user?.name?.[0]?.toUpperCase()}</div>
          <div>
            <h1 className="text-white font-black text-2xl">{user?.name}</h1>
            <p className="text-gray-400 text-sm mt-1">{user?.email}</p>
            <div className="flex gap-2 mt-3">
              <span className="bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs px-3 py-1 rounded-full font-mono">{user?.role?.toUpperCase()}</span>
              <span className="bg-gray-700 text-gray-300 text-xs px-3 py-1 rounded-full">{bests.length} Personal Bests</span>
            </div>
          </div>
        </div>
        <h2 className="text-white font-black text-2xl mb-4">PERSONAL BESTS</h2>
        {loading ? <div className="text-yellow-400 font-mono">Loading...</div> : bests.length === 0 ? (
          <div className="text-center py-16 text-gray-600"><div className="text-5xl mb-4">🎯</div><p>No scores yet. Start competing!</p></div>
        ) : (
          <div className="space-y-3">
            {bests.map((b) => (
              <div key={b._id} className="bg-gray-900 border border-gray-800 rounded-2xl px-6 py-5 flex items-center justify-between hover:border-gray-700 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center text-2xl">{b.metricType === "MAX" ? "💪" : "⚡"}</div>
                  <div>
                    <p className="text-white font-bold text-lg">{b.taskName}</p>
                    <p className="text-gray-500 text-sm">🏟 {b.facilityName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-yellow-400 font-mono font-black text-2xl">{b.bestScore} <span className="text-gray-500 text-sm font-normal">{b.unit}</span></p>
                  <span className={`text-xs font-mono font-bold ${b.metricType === "MAX" ? "text-yellow-400/60" : "text-blue-400/60"}`}>{b.metricType}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}