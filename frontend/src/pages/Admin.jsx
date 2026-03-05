import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
export default function Admin() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [facilities, setFacilities] = useState([]);
  const [activeTab, setActiveTab] = useState("facilities");
  const [facilityForm, setFacilityForm] = useState({ name: "", description: "", location: "" });
  const [taskForm, setTaskForm] = useState({ name: "", facility: "", metricType: "MAX", unit: "" });
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  useEffect(() => {
    if (!user || user.role !== "admin") { navigate("/"); return; }
    api.get("/facilities").then(({ data }) => setFacilities(data));
  }, [user]);
  const showMessage = (msg, type = "success") => { setMessage(msg); setMessageType(type); setTimeout(() => setMessage(""), 3000); };
  const handleFacility = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/facilities", facilityForm);
      setFacilities([...facilities, data]);
      setFacilityForm({ name: "", description: "", location: "" });
      showMessage("Facility created successfully!");
    } catch (err) { showMessage(err.response?.data?.message || "Failed", "error"); }
  };
  const handleTask = async (e) => {
    e.preventDefault();
    try {
      await api.post("/tasks", taskForm);
      setTaskForm({ name: "", facility: "", metricType: "MAX", unit: "" });
      showMessage("Task created successfully!");
    } catch (err) { showMessage(err.response?.data?.message || "Failed", "error"); }
  };
  const inputClass = "w-full bg-gray-800 border-2 border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-yellow-400 transition-colors";
  const labelClass = "text-gray-400 text-sm block mb-2 font-medium uppercase tracking-wide";
  return (
    <div className="min-h-screen bg-gray-950 p-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-5xl font-black text-white mb-2">ADMIN PANEL</h1>
          <p className="text-gray-400">Manage facilities and tasks</p>
        </div>
        {message && <div className={`mb-6 px-4 py-3 rounded-xl text-sm font-medium ${messageType === "success" ? "bg-green-400/10 border border-green-400/30 text-green-400" : "bg-red-400/10 border border-red-400/30 text-red-400"}`}>{message}</div>}
        <div className="flex gap-2 mb-8">
          <button onClick={() => setActiveTab("facilities")} className={`px-6 py-3 rounded-xl font-bold transition-all ${activeTab === "facilities" ? "bg-yellow-400 text-gray-950" : "bg-gray-800 text-gray-400 hover:text-white"}`}>🏟 Add Facility</button>
          <button onClick={() => setActiveTab("tasks")} className={`px-6 py-3 rounded-xl font-bold transition-all ${activeTab === "tasks" ? "bg-yellow-400 text-gray-950" : "bg-gray-800 text-gray-400 hover:text-white"}`}>📋 Add Task</button>
          <button onClick={() => setActiveTab("list")} className={`px-6 py-3 rounded-xl font-bold transition-all ${activeTab === "list" ? "bg-yellow-400 text-gray-950" : "bg-gray-800 text-gray-400 hover:text-white"}`}>📊 View All</button>
        </div>
        {activeTab === "facilities" && (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
            <h2 className="text-white font-black text-2xl mb-6">Create New Facility</h2>
            <form onSubmit={handleFacility} className="space-y-5">
              <div><label className={labelClass}>Facility Name</label><input className={inputClass} value={facilityForm.name} onChange={(e) => setFacilityForm({...facilityForm, name: e.target.value})} placeholder="e.g. Iron Temple Gym" required /></div>
              <div><label className={labelClass}>Description</label><input className={inputClass} value={facilityForm.description} onChange={(e) => setFacilityForm({...facilityForm, description: e.target.value})} placeholder="e.g. Strength training facility" /></div>
              <div><label className={labelClass}>Location</label><input className={inputClass} value={facilityForm.location} onChange={(e) => setFacilityForm({...facilityForm, location: e.target.value})} placeholder="e.g. Mumbai" /></div>
              <button type="submit" className="w-full bg-yellow-400 text-gray-950 font-black py-4 rounded-xl hover:bg-yellow-300 transition-all text-lg">Create Facility</button>
            </form>
          </div>
        )}
        {activeTab === "tasks" && (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
            <h2 className="text-white font-black text-2xl mb-6">Create New Task</h2>
            <form onSubmit={handleTask} className="space-y-5">
              <div><label className={labelClass}>Task Name</label><input className={inputClass} value={taskForm.name} onChange={(e) => setTaskForm({...taskForm, name: e.target.value})} placeholder="e.g. Bench Press" required /></div>
              <div><label className={labelClass}>Facility</label>
                <select className={inputClass} value={taskForm.facility} onChange={(e) => setTaskForm({...taskForm, facility: e.target.value})} required>
                  <option value="">Select a facility</option>
                  {facilities.map((f) => <option key={f._id} value={f._id}>{f.name}</option>)}
                </select>
              </div>
              <div><label className={labelClass}>Metric Type</label>
                <div className="grid grid-cols-2 gap-3">
                  <button type="button" onClick={() => setTaskForm({...taskForm, metricType: "MAX"})} className={`py-3 rounded-xl font-bold transition-all ${taskForm.metricType === "MAX" ? "bg-yellow-400 text-gray-950" : "bg-gray-800 text-gray-400 hover:text-white"}`}>MAX — Higher wins</button>
                  <button type="button" onClick={() => setTaskForm({...taskForm, metricType: "MIN"})} className={`py-3 rounded-xl font-bold transition-all ${taskForm.metricType === "MIN" ? "bg-blue-400 text-gray-950" : "bg-gray-800 text-gray-400 hover:text-white"}`}>MIN — Lower wins</button>
                </div>
              </div>
              <div><label className={labelClass}>Unit</label><input className={inputClass} value={taskForm.unit} onChange={(e) => setTaskForm({...taskForm, unit: e.target.value})} placeholder="e.g. kg, seconds, meters" required /></div>
              <button type="submit" className="w-full bg-yellow-400 text-gray-950 font-black py-4 rounded-xl hover:bg-yellow-300 transition-all text-lg">Create Task</button>
            </form>
          </div>
        )}
        {activeTab === "list" && (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
            <h2 className="text-white font-black text-2xl mb-6">All Facilities ({facilities.length})</h2>
            <div className="space-y-3">
              {facilities.map((f) => (
                <div key={f._id} className="flex items-center justify-between bg-gray-800 rounded-xl px-4 py-3">
                  <div><p className="text-white font-semibold">{f.name}</p><p className="text-gray-500 text-sm">📍 {f.location}</p></div>
                  <span className="text-gray-500 font-mono text-xs">{f._id.slice(-6)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}