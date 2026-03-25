// src/pages/AdminDashboard.jsx
import Card from "../components/Card";

export default function AdminDashboard() {
  return (
    <div className="p-8 space-y-6">
      <h1 className="text-4xl font-bold text-[#0C3C01]">Admin Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <Card>Approve Alerts</Card>
        <Card>View Sensitive Data</Card>
        <Card>Generate Reports</Card>
      </div>
    </div>
  );
}