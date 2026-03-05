import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
export default function Leaderboard() {
  const { taskId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useAuth();
  useEffect(() => { api.get(`/performances/leaderboard/${taskId}`).then(({ data }) => { setData(data); setLoading(false); }); }, [taskId]);
  if (loading) return <div className="min-h-screen bg-gray-950 flex items-center justify-center"><div className="text-yellow-400 text-xl font-mono">Loading...</div></div>;
  const medals = ["🥇","🥈","🥉"];
  const rankColors = ["text-yellow-400","text-gray-300","text-orange-400"];
  return (
    <div className="min-h-screen bg-gray-950 p-8">
      <div className="max-w-3xl mx-auto">
        <button onClick={() => navigate(-1)} className="text-gray-500 hover:text-yellow-400 text-sm mb-6 flex items-center gap-2 transition-colors">← Back</button>
        <div className="flex items-start justify-between flex-wrap gap-4 mb-8">
          <div>
            <h1 className="text-5xl font-black text-white mb-2">{data.task.name.toUpperCase()}</h1>
            <div className="flex items-center gap-3">
              <span className={`text-sm font-black px-3 py-1 rounded-lg font-mono ${data.task.metricType === "MAX" ? "bg-yellow-400/10 text-yellow-400 border border-yellow-400/30" : "bg-blue-400/10 text-blue-400 border border-blue-400/30"}`}>{data.task.metricType}</span>
              <span className="text-gray-500 text-sm">{data.task.metricType === "MAX" ? "Higher score wins" : "Lower score wins"} · Unit: {data.task.unit}</span>
            </div>
          </div>
          <button onClick={() => navigate(`/tasks/${taskId}/submit`)} className="bg-yellow-400 text-gray-950 font-black px-6 py-3 rounded-xl hover:bg-yellow-300 transition-all">+ Submit Score</button>
        </div>
        {data.leaderboard.length === 0 ? (
          <div className="text-center py-20 text-gray-600"><div className="text-5xl mb-4">🏆</div><p>No scores yet. Be the first!</p></div>
        ) : (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
            <div className="grid grid-cols-4 bg-gray-800 px-6 py-3 text-gray-500 text-xs uppercase tracking-widest font-mono">
              <span>Rank</span><span>Athlete</span><span>Best Score</span><span>Date</span>
            </div>
            {data.leaderboard.map((entry, i) => (
              <div key={entry._id} className={`grid grid-cols-4 px-6 py-4 border-t border-gray-800 hover:bg-gray-800/50 transition-all ${entry.name === user?.name ? "bg-yellow-400/5 border-l-2 border-l-yellow-400" : ""}`}>
                <div className="flex items-center">
                  {i < 3 ? <span className="text-2xl">{medals[i]}</span> : <span className={`font-black text-lg ${rankColors[i] || "text-gray-600"}`}>#{entry.rank}</span>}
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold text-white">{entry.name[0]}</div>
                  <span className="text-white font-medium">{entry.name}</span>
                  {entry.name === user?.name && <span className="text-xs bg-yellow-400 text-gray-950 px-2 py-0.5 rounded-full font-bold">YOU</span>}
                </div>
                <div className={`font-mono font-black text-lg ${i === 0 ? "text-yellow-400" : i === 1 ? "text-gray-300" : i === 2 ? "text-orange-400" : "text-white"}`}>{entry.bestScore} <span className="text-gray-500 text-sm font-normal">{data.task.unit}</span></div>
                <div className="text-gray-500 text-sm flex items-center">{new Date(entry.date).toLocaleDateString()}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}