import { useState } from "react";
import { useNavigate } from "react-router-dom";

function TeacherDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");

  const menuItems = [
    { id: "dashboard", label: "Dashboard" },
    { id: "attendance", label: "Attendance" },
    { id: "grades", label: "Gradebook" },
    { id: "homework", label: "Homework" },
    { id: "timetable", label: "Timetable" },
    { id: "messages", label: "Messages" },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "attendance":
        return (
          <div className="bg- p-6 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-bold mb-6">Attendance Marker</h2>
            <div className="space-y-3">
              {[
                ["Rahul Sharma", "Present", "text-green-600"],
                ["Aman Verma", "Absent", "text-red-600"],
                ["Priya Singh", "Present", "text-green-600"],
              ].map(([name, status, color], index) => (
                <div
                  key={index}
                  className="bg-slate-50 p-4 rounded-xl flex justify-between"
                >
                  <span>{name}</span>
                  <span className={`font-bold ${color}`}>{status}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case "grades":
        return (
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-bold mb-6">Gradebook</h2>
            <div className="space-y-3">
              <div className="bg-slate-50 p-4 rounded-xl">Rahul - Math: 92</div>
              <div className="bg-slate-50 p-4 rounded-xl">Aman - Math: 84</div>
              <div className="bg-slate-50 p-4 rounded-xl">Priya - Math: 96</div>
            </div>
          </div>
        );

      case "homework":
        return (
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-bold mb-6">Homework Manager</h2>
            <div className="space-y-3">
              <div className="bg-slate-50 p-4 rounded-xl">
                Math Assignment - Due Tomorrow
              </div>
              <div className="bg-slate-50 p-4 rounded-xl">
                Science Project - Due Friday
              </div>
            </div>
          </div>
        );

      case "timetable":
        return (
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-bold mb-6">Teaching Schedule</h2>
            <div className="space-y-3">
              <p>9:00 AM → Class 10A (Math)</p>
              <p>10:00 AM → Class 10B (Math)</p>
              <p>11:00 AM → Free Period</p>
              <p>12:00 PM → Class 9A (Math)</p>
            </div>
          </div>
        );

      case "messages":
        return (
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-bold mb-6">Messages</h2>
            <div className="space-y-3">
              <div className="bg-slate-50 p-4 rounded-xl">
                Parent: Rahul needs help with Algebra.
              </div>
              <div className="bg-slate-50 p-4 rounded-xl">
                Principal: Staff meeting at 4 PM.
              </div>
            </div>
          </div>
        );

      default:
        return (
          <>
            <h1 className="text-3xl font-bold mb-6 text-slate-800">
              Teacher Dashboard
            </h1>

            <div className="grid md:grid-cols-4 gap-5 mb-8">
              {[
                ["Classes Today", "5", "bg-blue-50"],
                ["Students", "124", "bg-emerald-50"],
                ["Assignments", "8", "bg-orange-50"],
                ["Messages", "2", "bg-purple-50"],
              ].map(([title, value, color], index) => (
                <div key={index} className={`${color} p-5 rounded-2xl shadow-sm`}>
                  <p className="text-slate-600">{title}</p>
                  <p className="text-3xl font-bold mt-2">{value}</p>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h2 className="text-xl font-bold mb-4">Today's Schedule</h2>
                <div className="space-y-3">
                  <div className="bg-slate-50 p-3 rounded-xl">9:00 AM → Class 10A</div>
                  <div className="bg-slate-50 p-3 rounded-xl">10:00 AM → Class 10B</div>
                  <div className="bg-slate-50 p-3 rounded-xl">12:00 PM → Class 9A</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h2 className="text-xl font-bold mb-4">Pending Tasks</h2>
                <div className="space-y-3">
                  <div className="bg-slate-50 p-3 rounded-xl">Grade assignments</div>
                  <div className="bg-slate-50 p-3 rounded-xl">Review homework</div>
                  <div className="bg-slate-50 p-3 rounded-xl">Reply messages</div>
                </div>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <div className="w-72 bg-blue-500 text-white p-6">
        <h1 className="text-2xl font-bold mb-10">Teacher Portal</h1>

        <div className="space-y-3">
          {menuItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`p-3 rounded-xl cursor-pointer transition ${activeTab === item.id
                  ? "bg-white text-blue-700 font-semibold"
                  : "hover:bg-blue-600"
                }`}
            >
              {item.label}
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate("/")}
          className="mt-10 w-full bg-white text-blue-700 py-3 rounded-xl font-semibold"
        >
          Back
        </button>
      </div>

      <div className="flex-1 p-8">{renderContent()}</div>
    </div>
  );
}

export default TeacherDashboard;