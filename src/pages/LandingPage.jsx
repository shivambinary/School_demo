import React from "react";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  const portals = [
    {
      id: "student",
      title: "Student Subsystem",
      desc: "Access daily academic logs, active assignments, schedule charts, and notice boards.",
    },
    {
      id: "teacher",
      title: "Faculty Terminal",
      desc: "Input course markings, log daily classroom attendances, and coordinate lesson plans.",
    },
    {
      id: "parent",
      title: "Parent Portal",
      desc: "Observe real-time metric updates, process transaction fees, and request leave logs.",
    },
    {
      id: "admin",
      title: "Administrative Suite",
      desc: "Direct operational pipelines, organize student rosters, and publish official notices.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#eaecef] text-slate-700 font-sans antialiased selection:bg-indigo-100 flex flex-col">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 md:px-12 py-5 bg-[#f1f3f5] border-b border-slate-300 shadow-sm shadow-slate-300/20 sticky top-0 z-50">
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-2.5 cursor-pointer"
        >
          <div className="h-9 w-9 rounded-xl bg-slate-800 flex items-center justify-center font-bold text-white text-base">
            E
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800">
            EduSphere<span className="text-slate-500 font-normal">Portal</span>
          </h1>
        </div>


      </nav>

      {/* Main Content */}
      <div className="flex-1 max-w-6xl mx-auto w-full px-6 flex flex-col justify-center items-center py-16 md:py-24">
        {/* Hero */}
        <div className="text-center max-w-4xl mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full text-xs font-semibold bg-slate-200 text-slate-700 border border-slate-300/80">
            ⚡ Unified Institutional Ecosystem
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 tracking-tight leading-[1.12]">
            One smart platform for complete school management
          </h1>

          <p className="text-base md:text-lg text-slate-500 font-normal max-w-2xl mx-auto leading-relaxed">
            Connect students, parents, faculty, and administrative staff inside
            a single, beautifully balanced functional workspace interface.
          </p>
        </div>

        {/* Portal Grid */}
        <div className="w-full grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {portals.map((portal) => (
            <button
              key={portal.id}
              onClick={() => navigate(`/${portal.id}`)}
              className="group text-left p-6 bg-[#f1f3f5] border border-slate-300/70 rounded-2xl shadow-sm hover:border-slate-400 hover:bg-slate-50/50 transition-all flex flex-col justify-between"
            >
              <div>
                <h2 className="text-lg font-bold text-slate-800 mb-2 flex items-center gap-1 group-hover:text-slate-900">
                  {portal.title}

                  <svg
                    className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 text-slate-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </h2>

                <p className="text-sm text-slate-500 font-normal leading-relaxed">
                  {portal.desc}
                </p>
              </div>

              <span className="text-xs font-semibold text-slate-500 mt-6 block group-hover:text-slate-800 transition-colors">
                Initialize Module →
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LandingPage;