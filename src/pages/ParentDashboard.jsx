import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ParentDashboard({ attendance, fees, setFees, notices }) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const navigate = useNavigate();

  const menuItems = [
    { id: "dashboard", label: "Dashboard" },
    { id: "progress", label: "Progress" },
    { id: "fees", label: "Fees" },
    { id: "attendance", label: "Attendance" },
    { id: "communication", label: "Communication" },
    { id: "notices", label: "Notices" },
    { id: "bus", label: "Bus Tracking" },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "progress":
        return (
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-bold mb-6">Child Progress</h2>
            <div className="space-y-3">
              <p>Academic Performance: Excellent</p>
              <p>Behavior: Very Good</p>
              <p>Class Rank: 5</p>
            </div>
          </div>
        );

      case "fees":
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h2 className="text-2xl font-bold mb-4">Fee Management</h2>
              <div className="space-y-3">
                <p><strong>Student:</strong> Rahul Sharma</p>
                <p><strong>Class:</strong> 10-A</p>
                <p><strong>Invoice ID:</strong> INV-2025-001</p>
                <p><strong>Due Date:</strong> 10 July 2025</p>
                <p><strong>Pending Amount:</strong> ₹{fees}</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <button
                onClick={() => setFees(0)}
                className="bg-emerald-600 text-white px-6 py-3 rounded-xl hover:bg-emerald-700"
              >
                Pay Fees Now
              </button>
            </div>

            {fees === 0 && (
              <div className="bg-emerald-50 p-6 rounded-2xl shadow-sm">
                <h2 className="text-xl font-bold mb-3 text-emerald-700">
                  Payment Successful
                </h2>
                <p>Transaction ID: TXN2025001</p>
                <p>Receipt Generated Successfully</p>
                <p>Status: Paid</p>
              </div>
            )}
          </div>
        );

      case "attendance":
        return (
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-bold mb-4">Attendance Tracking</h2>
            <p>Current Attendance: {attendance}%</p>
            <p>Present Days: 142</p>
            <p>Absent Days: 8</p>
          </div>
        );

      case "communication":
        return (
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-bold mb-4">Teacher Communication</h2>
            <div className="space-y-3">
              <div className="bg-slate-50 p-4 rounded-xl">
                Teacher: Rahul is performing very well in Math.
              </div>
              <div className="bg-slate-50 p-4 rounded-xl">
                Parent: Thank you for the update.
              </div>
            </div>
          </div>
        );

      case "notices":
        return (
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-bold mb-4">Notices</h2>
            <div className="space-y-3">
              {notices.map((notice, index) => (
                <div key={index} className="bg-slate-50 p-4 rounded-xl">
                  {notice}
                </div>
              ))}
            </div>
          </div>
        );

      case "bus":
        return (
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-bold mb-4">Bus Tracking</h2>
            <p>Bus Route: Route A12</p>
            <p>Driver: Rajesh Kumar</p>
            <p>Status: 10 mins away</p>
          </div>
        );

      default:
        return (
          <>
            <h1 className="text-3xl font-bold mb-6">Parent Dashboard</h1>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-blue-50 p-6 rounded-2xl shadow-sm">
                <h2 className="text-slate-600">Attendance</h2>
                <p className="text-3xl font-bold">{attendance}%</p>
              </div>

              <div className="bg-emerald-50 p-6 rounded-2xl shadow-sm">
                <h2 className="text-slate-600">Current Grade</h2>
                <p className="text-3xl font-bold">A</p>
              </div>

              <div className="bg-orange-50 p-6 rounded-2xl shadow-sm">
                <h2 className="text-slate-600">Pending Fees</h2>
                <p className="text-3xl font-bold">₹{fees}</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h2 className="text-xl font-bold mb-4">Latest Notices</h2>
              <div className="space-y-3">
                {notices.map((notice, index) => (
                  <div key={index} className="bg-slate-50 p-4 rounded-xl">
                    {notice}
                  </div>
                ))}
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <div className="w-72 bg-emerald-700 text-white p-6">
        <h1 className="text-2xl font-bold mb-10">Parent Portal</h1>

        <div className="space-y-3">
          {menuItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`p-3 rounded-xl cursor-pointer transition ${activeTab === item.id
                  ? "bg-white text-emerald-700 font-semibold"
                  : "hover:bg-emerald-500"
                }`}
            >
              {item.label}
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate("/")}
          className="mt-10 bg-white text-emerald-700 py-3 rounded-xl w-full font-semibold"
        >
          Back
        </button>
      </div>

      <div className="flex-1 p-8">{renderContent()}</div>
    </div>
  );
}

export default ParentDashboard;