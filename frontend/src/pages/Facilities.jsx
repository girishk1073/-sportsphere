import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
const icons = { Gym: "🏋️", Swimming: "🏊", Sports: "🏃", default: "🏟" };
const getIcon = (name) => { if (name.includes("Gym")) return icons.Gym; if (name.includes("Swimming")) return icons.Swimming; if (name.includes("Sports")) return icons.Sports; return icons.default; };
export default function Facilities() {
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => { api.get("/facilities").then(({ data }) => { setFacilities(data); setLoading(false); }); }, []);
  if (loading) return <div className="min-h-screen bg-gray-950 flex items-center justify-center"><div className="text-yellow-400 text-xl font-mono">Loading...</div></div>;
  return (
    <div className="min-h-screen bg-gray-950 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <h1 className="text-5xl font-black text-white mb-2">ALL FACILITIES</h1>
          <p className="text-gray-400">Choose a facility to view tasks and compete</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {facilities.map((f) => (
            <div key={f._id} onClick={() => navigate(`/facilities/${f._id}/tasks`)}
              className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden cursor-pointer hover:border-yellow-400 hover:shadow-lg hover:shadow-yellow-400/10 transition-all group">
              <div className="h-32 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform">{getIcon(f.name)}</div>
              <div className="p-6">
                <h2 className="text-white font-bold text-xl mb-1">{f.name}</h2>
                <p className="text-gray-500 text-sm mb-3">{f.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 text-xs">📍 {f.location}</span>
                  <span className="text-yellow-400 text-xs font-mono">View Tasks →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}