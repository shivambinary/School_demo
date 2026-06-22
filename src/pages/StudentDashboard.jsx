import { useState } from "react";
import { useNavigate } from "react-router-dom";
import StatCard from "../components/common/StatCard";
import AttendanceChart from "../components/student/AttendanceChart";

function StudentDashboard({ attendance, notices }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");

  const navigationItems = [
    { id: "dashboard", label: "Dashboard Overview" },
    { id: "attendance", label: "Attendance History" },
    { id: "grades", label: "Academic Grades" },
    { id: "homework", label: "Homework Tasks" },
    { id: "timetable", label: "Class Timetable" },
    { id: "notices", label: "Official Notices" },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "attendance":
        return (
          <div className="bg-[#f1f3f5] border border-slate-200/90 p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Attendance Metrics</h2>
            <div className="grid sm:grid-cols-3 gap-6 mb-8">
              <div className="p-5 bg-[#eaecef] rounded-xl border border-slate-200/60">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Current Matrix</p>
                <p className="text-3xl font-bold text-indigo-600">{attendance}%</p>
              </div>
              <div className="p-5 bg-[#eaecef] rounded-xl border border-slate-200/60">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Present Log</p>
                <p className="text-3xl font-medium text-slate-700">142 Days</p>
              </div>
              <div className="p-5 bg-[#eaecef] rounded-xl border border-slate-200/60">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Excused Absences</p>
                <p className="text-3xl font-medium text-slate-700">8 Days</p>
              </div>
            </div>
            <div className="h-64 bg-[#eaecef] rounded-xl flex items-center justify-center text-slate-500 font-medium border border-slate-200/60">
              <AttendanceChart attendance={attendance} />
            </div>
          </div>
        );

      case "grades":
        return (
          <div className="bg-[#f1f3f5] border border-slate-200/90 p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Academic Transcript</h2>
            <div className="overflow-hidden border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-200/50 text-slate-600 border-b border-slate-200 text-sm font-semibold">
                    <th className="p-4 font-semibold">Course Subject</th>
                    <th className="p-4 text-right font-semibold">Earned Mark</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 text-base text-slate-700 bg-[#f1f3f5]">
                  <tr className="hover:bg-slate-200/20">
                    <td className="p-4">Mathematics (Advanced)</td>
                    <td className="p-4 text-right font-mono text-indigo-600 font-medium">A</td>
                  </tr>
                  <tr className="hover:bg-slate-200/20">
                    <td className="p-4">Natural Sciences</td>
                    <td className="p-4 text-right font-mono text-indigo-600 font-medium">A+</td>
                  </tr>
                  <tr className="hover:bg-slate-200/20">
                    <td className="p-4">English Literature</td>
                    <td className="p-4 text-right font-mono text-slate-600">B+</td>
                  </tr>
                  <tr className="hover:bg-slate-200/20">
                    <td className="p-4">Computer Science Architecture</td>
                    <td className="p-4 text-right font-mono text-indigo-600 font-medium">A+</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );

      case "homework":
        return (
          <div className="bg-[#f1f3f5] border border-slate-200/90 p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Homework Registry</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-[#eaecef] border-l-4 border-amber-500 p-5 rounded-r-xl border border-y-slate-200 border-r-slate-200">
                <div>
                  <h4 className="text-lg font-medium text-slate-800">Math Assignment</h4>
                  <p className="text-sm text-slate-500 mt-0.5">Calculus Review Exercises 4 through 9</p>
                </div>
                <span className="text-xs font-semibold bg-amber-100/70 text-amber-800 px-3 py-1 rounded border border-amber-200/50">Due Tomorrow</span>
              </div>
              <div className="flex justify-between items-center bg-[#eaecef] border-l-4 border-indigo-500 p-5 rounded-r-xl border border-y-slate-200 border-r-slate-200">
                <div>
                  <h4 className="text-lg font-medium text-slate-800">Science Project</h4>
                  <p className="text-sm text-slate-500 mt-0.5">Electromagnetic Induction Prototype Blueprint</p>
                </div>
                <span className="text-xs font-semibold bg-indigo-100/70 text-indigo-800 px-3 py-1 rounded border border-indigo-200/50">Due Friday</span>
              </div>
              <div className="flex justify-between items-center bg-slate-200/20 border-l-4 border-slate-300 p-5 rounded-r-xl border border-y-slate-200 border-r-slate-200 opacity-60">
                <div>
                  <h4 className="text-lg text-slate-500 line-through">English Essay</h4>
                  <p className="text-sm text-slate-400 mt-0.5">Comparative Analysis of Modernist Poetry</p>
                </div>
                <span className="text-xs font-semibold bg-slate-200 text-slate-500 px-3 py-1 rounded">Completed</span>
              </div>
            </div>
          </div>
        );

      case "timetable":
        return (
          <div className="bg-[#f1f3f5] border border-slate-200/90 p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Daily Operational Schedule</h2>
            <div className="grid gap-3">
              {[
                { time: "09:00 AM", subject: "Mathematics", room: "Room 402B" },
                { time: "10:00 AM", subject: "Natural Sciences", room: "Lab 3" },
                { time: "11:00 AM", subject: "English Literature", room: "Room 101" },
                { time: "12:00 PM", subject: "Computer Science", room: "Tech Hall" },
              ].map((slot, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-[#eaecef] rounded-xl border border-slate-200/60">
                  <div className="flex items-center gap-6">
                    <span className="font-mono text-indigo-600 font-medium text-base w-24">{slot.time}</span>
                    <span className="text-slate-800 text-lg">{slot.subject}</span>
                  </div>
                  <span className="text-xs bg-slate-200 text-slate-500 font-medium px-2.5 py-1 rounded border border-slate-300/30">{slot.room}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case "notices":
        return (
          <div className="bg-[#f1f3f5] border border-slate-200/90 p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Campus Notice Board</h2>
            <div className="space-y-4">
              {notices.map((notice, index) => (
                <div key={index} className="bg-[#eaecef] p-5 rounded-xl flex gap-4 items-start border border-slate-200/60">
                  <div className="h-2 w-2 rounded-full bg-slate-400 mt-2.5 shrink-0"></div>
                  <p className="text-base text-slate-600 leading-relaxed">{notice}</p>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <>
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-slate-800 tracking-tight">
                Welcome back, Rahul 👋
              </h1>
              <p className="text-base text-slate-500 mt-1">Here is a quick summary of your academic environment parameter logs.</p>
            </div>

            {/* Top Stats Array */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
              <StatCard title="Total Attendance" value={`${attendance}%`} color="text-indigo-600" />
              <StatCard title="Current Target Grade" value="A Class" color="text-slate-700" />
              <StatCard title="Pending Tasks" value="3 Assignments" color="text-amber-700" />
              <StatCard title="Cohort Standing" value="Rank #5" color="text-slate-700" />
            </div>

            {/* Middle Dashboard Hub Splitting */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-[#f1f3f5] border border-slate-200/90 p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <span className="w-1 h-3.5 bg-indigo-500 rounded-full"></span>
                  Quick Performance Preview
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center bg-[#eaecef] p-4 rounded-xl border border-slate-200/40">
                    <span className="text-slate-600 text-base">Advanced Math</span>
                    <span className="font-mono text-indigo-600 bg-slate-200/60 px-2 py-0.5 rounded text-sm font-medium">A+</span>
                  </div>
                  <div className="flex justify-between items-center bg-[#eaecef] p-4 rounded-xl border border-slate-200/40">
                    <span className="text-slate-600 text-base">Natural Sciences</span>
                    <span className="font-mono text-indigo-600 bg-slate-200/60 px-2 py-0.5 rounded text-sm font-medium">A</span>
                  </div>
                  <div className="flex justify-between items-center bg-[#eaecef] p-4 rounded-xl border border-slate-200/40">
                    <span className="text-slate-600 text-base">English Literature</span>
                    <span className="font-mono text-slate-500 bg-slate-200/60 px-2 py-0.5 rounded text-sm">B+</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#f1f3f5] border border-slate-200/90 p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <span className="w-1 h-3.5 bg-amber-500 rounded-full"></span>
                  Immediate Task Deadlines
                </h3>
                <div className="space-y-3">
                  <div className="bg-[#eaecef] p-4 rounded-xl border border-slate-200/40 flex justify-between items-center">
                    <span className="text-slate-600 text-base">Math Assignment</span>
                    <span className="text-xs font-semibold text-amber-700 bg-amber-100/60 px-2 py-0.5 rounded border border-amber-200/40">Tomorrow</span>
                  </div>
                  <div className="bg-[#eaecef] p-4 rounded-xl border border-slate-200/40 flex justify-between items-center">
                    <span className="text-slate-600 text-base">Science Laboratory Blueprint</span>
                    <span className="text-xs font-semibold text-indigo-600 bg-indigo-100/60 px-2 py-0.5 rounded border border-indigo-200/40">Friday</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Dashboard Registry Summary */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#f1f3f5] border border-slate-200/90 p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <span className="w-1 h-3.5 bg-slate-400 rounded-full"></span>
                  Weekly Matrix Overview
                </h3>
                <div className="space-y-2 text-base text-slate-600">
                  <div className="p-3 bg-[#eaecef] border border-slate-200/40 rounded-xl flex gap-3"><span className="text-indigo-600 font-medium w-24">Monday</span> <span>Advanced Mathematics</span></div>
                  <div className="p-3 bg-[#eaecef] border border-slate-200/40 rounded-xl flex gap-3"><span className="text-indigo-600 font-medium w-24">Tuesday</span> <span>Natural Sciences Lab</span></div>
                  <div className="p-3 bg-[#eaecef] border border-slate-200/40 rounded-xl flex gap-3"><span className="text-indigo-600 font-medium w-24">Wednesday</span> <span>English Linguistic Essay</span></div>
                </div>
              </div>

              <div className="bg-[#f1f3f5] border border-slate-200/90 p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <span className="w-1 h-3.5 bg-slate-400 rounded-full"></span>
                  Recent System Notices
                </h3>
                <div className="space-y-2.5">
                  {notices.slice(0, 2).map((notice, index) => (
                    <div key={index} className="bg-[#eaecef] p-3.5 rounded-xl border border-slate-200/40 text-sm text-slate-500 line-clamp-1">
                      {notice}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#eaecef] flex text-slate-700 font-sans antialiased selection:bg-indigo-100">

      {/* Structural Sidebar Environment */}
      <div className="w-72 bg-[#f1f3f5] border-r border-slate-300/80 flex flex-col justify-between p-6 shrink-0 sticky top-0 h-screen">
        <div>
          <div
            onClick={() => navigate("/")}
            className="flex items-center gap-2.5 mb-10 pb-4 border-b border-slate-300/40 cursor-pointer"
          >
            <div className="h-9 w-9 rounded-xl bg-slate-800 flex items-center justify-center font-bold text-white text-md">S</div>
            <span className="text-lg font-bold text-slate-800 tracking-tight">Student Subsystem</span>
          </div>

          <ul className="space-y-1.5">
            {navigationItems.map((item) => (
              <li
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`cursor-pointer px-4 py-2.5 rounded-xl text-base transition-all font-medium ${activeTab === item.id
                  ? "bg-slate-800 text-white"
                  : "text-slate-500 hover:bg-slate-200/50 hover:text-slate-800"
                  }`}
              >
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={() => navigate("/")}
          className="bg-slate-200 hover:bg-slate-200/80 active:scale-98 text-slate-700 border border-slate-300/60 text-base font-semibold px-4 py-2.5 rounded-xl transition-all"
        >
          ← Return to Hub
        </button>
      </div>

      {/* Main Workspace Frame */}
      <div className="flex-1 p-8 md:p-12 overflow-y-auto max-w-5xl mx-auto w-full">
        {renderContent()}
      </div>

    </div>
  );
}

export default StudentDashboard;