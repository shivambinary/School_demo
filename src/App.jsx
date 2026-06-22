import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import StudentDashboard from "./pages/StudentDashboard";
import ParentDashboard from "./pages/ParentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import { useState } from "react";

function App() {
  const [attendance, setAttendance] = useState(92);
  const [fees, setFees] = useState(5000);

  const [notices, setNotices] = useState([
    "PTM on Friday at 10 AM",
    "Math exam next Monday",
  ]);

  return (
    <div className="min-h-screen bg-slate-100">
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route
          path="/student"
          element={
            <StudentDashboard
              attendance={attendance}
              notices={notices}
            />
          }
        />

        <Route
          path="/parent"
          element={
            <ParentDashboard
              attendance={attendance}
              fees={fees}
              setFees={setFees}
              notices={notices}
            />
          }
        />

        <Route
          path="/teacher"
          element={<TeacherDashboard />}
        />

        <Route
          path="/admin"
          element={
            <AdminDashboard
              attendance={attendance}
              setAttendance={setAttendance}
              notices={notices}
              setNotices={setNotices}
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;