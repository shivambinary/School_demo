import { useState } from "react";
import {
  students,
  teachers,
  feeRecords,
  recentActivities,
} from "../data/mockData";
import { useNavigate } from "react-router-dom";

function AdminDashboard({
  attendance,
  setAttendance,
  notices,
  setNotices,
}) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [newNotice, setNewNotice] = useState("");

  const addNotice = () => {
    if (newNotice.trim()) {
      setNotices([...notices, newNotice]);
      setNewNotice("");
    }
  };

  const card = "bg-white p-6 rounded-2xl shadow-sm border";
  const statCard = "bg-white p-5 rounded-2xl shadow-sm border";

  const renderContent = () => {
    switch (activeTab) {
      case "students":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-4 gap-4">
              <div className={statCard}>
                <p className="text-slate-500">Total Students</p>
                <p className="text-3xl font-bold">{students.length}</p>
              </div>

              <div className={statCard}>
                <p className="text-slate-500">Active</p>
                <p className="text-3xl font-bold text-green-600">3</p>
              </div>

              <div className={statCard}>
                <p className="text-slate-500">Classes</p>
                <p className="text-3xl font-bold">12</p>
              </div>

              <div className={statCard}>
                <p className="text-slate-500">Emergency Cases</p>
                <p className="text-3xl font-bold text-red-500">2</p>
              </div>
            </div>

            <div className={card}>
              <h2 className="text-2xl font-bold mb-4">Student Directory</h2>

              <div className="space-y-3">
                {students.map((student) => (
                  <div
                    key={student.id}
                    className="bg-slate-50 p-4 rounded-xl flex justify-between items-center"
                  >
                    <div>
                      <p className="font-bold">{student.name}</p>
                      <p className="text-sm text-slate-500">
                        Class {student.class} | Roll {student.roll}
                      </p>
                    </div>

                    <div className="bg-green-100 px-3 py-1 rounded-full text-sm">
                      {student.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={card}>
              <h2 className="text-2xl font-bold mb-4">
                Emergency Profile Preview
              </h2>

              <div className="grid grid-cols-2 gap-4">
                <p><strong>Name:</strong> Rahul Sharma</p>
                <p><strong>Blood Group:</strong> B+</p>
                <p><strong>Allergy:</strong> Penicillin</p>
                <p><strong>Emergency Contact:</strong> +91 9876543210</p>
              </div>
            </div>
          </div>
        );

      case "fees":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-4 gap-4">
              <div className={statCard}>
                <p className="text-slate-500">Total Records</p>
                <p className="text-3xl font-bold">{feeRecords.length}</p>
              </div>

              <div className={statCard}>
                <p className="text-slate-500">Paid</p>
                <p className="text-3xl font-bold text-green-600">
                  {feeRecords.filter((f) => f.status === "Paid").length}
                </p>
              </div>

              <div className={statCard}>
                <p className="text-slate-500">Pending</p>
                <p className="text-3xl font-bold text-orange-500">
                  {feeRecords.filter((f) => f.status === "Pending").length}
                </p>
              </div>

              <div className={statCard}>
                <p className="text-slate-500">Collection Rate</p>
                <p className="text-3xl font-bold">87%</p>
              </div>
            </div>

            <div className={card}>
              <h2 className="text-2xl font-bold mb-4">Fee Records</h2>

              <div className="space-y-3">
                {feeRecords.map((record) => (
                  <div
                    key={record.id}
                    className="bg-slate-50 p-4 rounded-xl flex justify-between items-center"
                  >
                    <div>
                      <p className="font-bold">{record.student}</p>
                      <p className="text-sm text-slate-500">
                        ₹{record.amount}
                      </p>
                    </div>

                    <div
                      className={`px-3 py-1 rounded-full text-sm ${record.status === "Paid"
                          ? "bg-green-100"
                          : "bg-orange-100"
                        }`}
                    >
                      {record.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={card}>
              <h2 className="text-xl font-bold mb-4">Collection Summary</h2>
              <p>Total Collected: ₹10,00,000</p>
              <p>Pending Collection: ₹2,00,000</p>
            </div>
          </div>
        );
      case "staff":
        return (
          <div className={card}>
            <h2 className="text-2xl font-bold mb-4">Staff Management</h2>
            <div className="space-y-3">
              <div className="bg-slate-50 p-4 rounded-xl">Teachers: 72</div>
              <div className="bg-slate-50 p-4 rounded-xl">Support Staff: 13</div>
              <div className="bg-slate-50 p-4 rounded-xl">Leaves Today: 4</div>
            </div>
          </div>
        );

      case "analytics":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-4 gap-4">
              <div className={statCard}>
                <p className="text-slate-500">Attendance</p>
                <p className="text-3xl font-bold">{attendance}%</p>
              </div>

              <div className={statCard}>
                <p className="text-slate-500">Average Grade</p>
                <p className="text-3xl font-bold">A-</p>
              </div>

              <div className={statCard}>
                <p className="text-slate-500">Fee Collection</p>
                <p className="text-3xl font-bold">87%</p>
              </div>

              <div className={statCard}>
                <p className="text-slate-500">Teacher Efficiency</p>
                <p className="text-3xl font-bold">91%</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className={card}>
                <h2 className="text-xl font-bold mb-4">Attendance Insights</h2>
                <div className="space-y-3">
                  <div className="bg-slate-50 p-3 rounded-xl">Best Attendance Class: 9-A (96%)</div>
                  <div className="bg-slate-50 p-3 rounded-xl">Lowest Attendance Class: 10-B (84%)</div>
                  <div className="bg-slate-50 p-3 rounded-xl">Monthly Improvement: +3%</div>
                </div>
              </div>

              <div className={card}>
                <h2 className="text-xl font-bold mb-4">Academic Insights</h2>
                <div className="space-y-3">
                  <div className="bg-slate-50 p-3 rounded-xl">Top Subject: Mathematics</div>
                  <div className="bg-slate-50 p-3 rounded-xl">Lowest Subject: Science</div>
                  <div className="bg-slate-50 p-3 rounded-xl">Overall Pass Rate: 94%</div>
                </div>
              </div>
            </div>
          </div>
        );

      case "timetable":
        return (
          <div className={card}>
            <h2 className="text-2xl font-bold mb-4">Timetable Scheduler</h2>
            <div className="space-y-3">
              <div className="bg-slate-50 p-4 rounded-xl">Class 10A → Math → Room 101</div>
              <div className="bg-slate-50 p-4 rounded-xl">Class 9B → Science → Room 204</div>
              <div className="bg-slate-50 p-4 rounded-xl">Class 8A → English → Room 302</div>
            </div>
          </div>
        );

      case "leave":
        return (
          <div className="space-y-6">
            <div className={card}>
              <h2 className="text-2xl font-bold mb-4">Teacher Leave Requests</h2>

              <div className="bg-slate-50 p-4 rounded-xl">
                <p><strong>Teacher:</strong> Mr. Sharma</p>
                <p><strong>Reason:</strong> Medical Leave</p>
                <p><strong>Date:</strong> 10 July 2025</p>
              </div>
            </div>

            <div className={card}>
              <h2 className="text-xl font-bold mb-4">Substitute Suggestion</h2>
              <p>Available Teacher: Mrs. Gupta</p>

              <div className="flex gap-4 mt-4">
                <button className="bg-green-600 text-white px-6 py-3 rounded-xl">
                  Approve
                </button>

                <button className="-bg-teal-600 text-white px-6 py-3 rounded-xl">
                  Assign
                </button>
              </div>
            </div>
          </div>
        );

      case "notices":
        return (
          <div className={card}>
            <h2 className="text-2xl font-bold mb-4">Notice Management</h2>

            <div className="flex gap-3 mb-4">
              <input
                value={newNotice}
                onChange={(e) => setNewNotice(e.target.value)}
                placeholder="Enter new notice"
                className="border p-3 rounded-xl w-full"
              />

              <button
                onClick={addNotice}
                className="bg-teal-600 text-white px-6 py-3 rounded-xl"
              >
                Add
              </button>
            </div>

            <div className="space-y-3">
              {notices.map((notice, index) => (
                <div key={index} className="bg-slate-50 p-3 rounded-xl">
                  {notice}
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <>
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

            <div className="grid grid-cols-4 gap-6 mb-8">
              <div className={statCard}>
                <h2 className="text-slate-500">Students</h2>
                <p className="text-3xl font-bold">{students.length}</p>
              </div>

              <div className={statCard}>
                <h2 className="text-slate-500">Teachers</h2>
                <p className="text-3xl font-bold">{teachers.length}</p>
              </div>

              <div className={statCard}>
                <h2 className="text-slate-500">Attendance</h2>
                <p className="text-3xl font-bold">{attendance}%</p>
              </div>

              <div className={statCard}>
                <h2 className="text-slate-500">Pending Fees</h2>
                <p className="text-3xl font-bold">
                  {feeRecords.filter((fee) => fee.status === "Pending").length}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className={card}>
                <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
                <div className="space-y-3">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="bg-slate-50 p-3 rounded-xl">
                      {activity}
                    </div>
                  ))}
                </div>
              </div>

              <div className={card}>
                <h2 className="text-xl font-bold mb-4">Quick Actions</h2>

                <div className="space-y-4">
                  <button
                    onClick={() => setAttendance(attendance + 1)}
                    className="w-full bg-teal-600 text-white px-6 py-3 rounded-xl"
                  >
                    Increase Attendance
                  </button>

                  <button className="w-full bg-teal-600 text-white px-6 py-3 rounded-xl">
                    Generate Fee Report
                  </button>

                  <button className="w-full bg-teal-600 text-white px-6 py-3 rounded-xl">
                    Publish Notice
                  </button>
                </div>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <div className="w-72 bg-blue-900 text-white p-6">
        <h1 className="text-2xl font-bold mb-10">Admin Portal</h1>

        <div className="space-y-3">
          {[
            ["dashboard", "Dashboard"],
            ["students", "Students"],
            ["fees", "Fees"],
            ["staff", "Staff"],
            ["analytics", "Analytics"],
            ["timetable", "Timetable"],
            ["leave", "Leave Requests"],
            ["notices", "Notices"],
          ].map(([key, label]) => (
            <div
              key={key}
              onClick={() => setActiveTab(key)}
              className={`p-3 rounded-xl cursor-pointer transition ${activeTab === key
                  ? "bg-white text-purple-700 font-semibold"
                  : "hover:-bg-teal-600"
                }`}
            >
              {label}
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate("/")}
          className="mt-10 bg-white text-purple-700 py-3 rounded-xl w-full font-semibold"
        >
          Back
        </button>
      </div>

      <div className="flex-1 p-8">{renderContent()}</div>
    </div>
  );
}

export default AdminDashboard;