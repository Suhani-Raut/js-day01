// src/pages/UserDashboard.jsx
import Card from "../components/Card";

export default function UserDashboard() {
  return (
    <div className="p-8 space-y-6">
      <h1 className="text-4xl font-bold text-[#0C3C01]">User Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <Card>View Home</Card>
        <Card>View Live Map</Card>
        <Card>View Alerts</Card>
      </div>
    </div>
  );
}