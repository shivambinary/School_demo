import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", attendance: 88 },
  { month: "Feb", attendance: 90 },
  { month: "Mar", attendance: 92 },
  { month: "Apr", attendance: 91 },
  { month: "May", attendance: 94 },
];

function AttendanceChart() {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">Attendance Trend</h2>

      <LineChart width={500} height={250} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="attendance" stroke="#2563eb" />
      </LineChart>
    </div>
  );
}

export default AttendanceChart;