import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
export default function Submit() {
  const { taskId } = useParams();
  const [score, setScore] = useState("");
  const [message, setMessage] = useState("");
  const [task, setTask] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  useEffect(() => { api.get(`/performances/leaderboard/${taskId}`).then(({ data }) => setTask(data.task)); }, [taskId]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/performances", { taskId, score: Number(score) });
      setSuccess(true);
      setMessage("Score submitted successfully!");
      setTimeout(() => navigate(`/tasks/${taskId}/leaderboard`), 1500);
    } catch (err) { setMessage(err.response?.data?.message || "Submission failed"); }
  };
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        <button onClick={() => navigate(-1)} className="text-gray-500 hover:text-yellow-400 text-sm mb-6 flex items-center gap-2 transition-colors">← Back</button>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
          <div className="mb-6">
            <h1 className="text-3xl font-black text-white mb-1">Submit Score</h1>
            {task && <p className="text-gray-400 text-sm">{task.name} · <span className={`font-mono font-bold ${task.metricType === "MAX" ? "text-yellow-400" : "text-blue-400"}`}>{task.metricType}</span> · {task.metricType === "MAX" ? "Higher wins" : "Lower wins"}</p>}
          </div>
          {success ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">🎉</div>
              <p className="text-yellow-400 font-bold text-lg">{message}</p>
              <p className="text-gray-500 text-sm mt-2">Redirecting to leaderboard...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {message && <div className="bg-red-400/10 border border-red-400/30 text-red-400 px-4 py-3 rounded-xl text-sm">{message}</div>}
              <div>
                <label className="text-gray-400 text-sm block mb-2 font-medium">YOUR SCORE {task && <span className="text-gray-600">({task.unit})</span>}</label>
                <input type="number" step="0.01"
                  className="w-full bg-gray-800 border-2 border-gray-700 rounded-xl px-4 py-3 text-white text-xl font-mono outline-none focus:border-yellow-400 transition-colors"
                  value={score} onChange={(e) => setScore(e.target.value)}
                  placeholder={task?.metricType === "MAX" ? "Enter max score" : "Enter best time"}
                  required />
              </div>
              <button type="submit" className="w-full bg-yellow-400 text-gray-950 font-black py-4 rounded-xl hover:bg-yellow-300 transition-all text-lg hover:scale-105">Submit Performance 🏆</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}