import { useEffect, useState } from "react";
import axiosInstance from "../services/axiosInstance";
import SummaryCard from "../components/SummaryCard";
import DashboardCharts from "../components/DashboardCharts";

const Dashboard = () => {
  const [stats, setStats] = useState({});

  useEffect(() => {
    axiosInstance.get("/dashboard/stats").then(res => {
      setStats(res.data.data);
    });
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>

      <div style={{ display: "flex", gap: 20 }}>
        <SummaryCard title="Total Persons" value={stats.totalPersons} />
        <SummaryCard title="Total Leads" value={stats.totalLeads} />
        <SummaryCard title="Converted Leads" value={stats.convertedLeads} />
        <SummaryCard title="Revenue" value={stats.totalExpectedRevenue} />
      </div>
      <DashboardCharts/>
    </div>
  );
};

export default Dashboard;
