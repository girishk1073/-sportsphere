import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
export default function Tasks() {
  const { id } = useParams();
  const [tasks, setTasks] = useState([]);
  const [facility, setFacility] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    api.get(`/tasks/facility/${id}`).then(({ data }) => {
      setTasks(data);
      if (data.length > 0) setFacility(data[0].facility);
      setLoading(false);
    });
  }, [id]);
  if (loading) return <div className="min-h-screen bg-gray-950 flex items-center justify-center"><div className="text-yellow-400 text-xl font-mono">Loading...</div></div>;
  return (
    <div className="min-h-screen bg-gray-950 p-8">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => navigate("/facilities")} className="text-gray-500 hover:text-yellow-400 text-sm mb-6 flex items-center gap-2 transition-colors">← Back to Facilities</button>
        <div className="mb-10">
          <h1 className="text-5xl font-black text-white mb-2">{facility?.name?.toUpperCase() || "TASKS"}</h1>
          <p className="text-gray-400">Select a task to compete or view rankings</p>
        </div>
        <div className="space-y-4">
          {tasks.map((t) => (
            <div key={t._id} className="bg-gray-900 border border-gray-800 rounded-2xl px-6 py-5 flex items-center justify-between hover:border-gray-600 transition-all group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center text-2xl">{t.metricType === "MAX" ? "💪" : "⚡"}</div>
                <div>
                  <h2 className="text-white font-bold text-lg">{t.name}</h2>
                  <p className="text-gray-500 text-sm">Unit: {t.unit} · {t.metricType === "MAX" ? "Higher score wins" : "Lower score wins"}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs font-black px-3 py-1.5 rounded-lg font-mono ${t.metricType === "MAX" ? "bg-yellow-400/10 text-yellow-400 border border-yellow-400/30" : "bg-blue-400/10 text-blue-400 border border-blue-400/30"}`}>{t.metricType}</span>
                <button onClick={() => navigate(`/tasks/${t._id}/leaderboard`)} className="text-sm text-gray-400 hover:text-white border border-gray-700 hover:border-gray-500 px-4 py-2 rounded-xl transition-all">🏆 Board</button>
                <button onClick={() => navigate(`/tasks/${t._id}/submit`)} className="text-sm bg-yellow-400 text-gray-950 font-black px-4 py-2 rounded-xl hover:bg-yellow-300 transition-all">Submit</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}