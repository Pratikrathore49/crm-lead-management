import { useEffect, useState } from "react";
import axiosInstance from "../services/axiosInstance";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#3b82f6", "#f97316", "#16a34a", "#facc15", "#8b5cf6"];

const DashboardCharts = () => {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    const fetchLeads = async () => {
      const res = await axiosInstance.get("/leads");
      setLeads(res.data.data);
    };
    fetchLeads();
  }, []);

  // Lead Status Distribution
  const statusData = Object.entries(
    leads.reduce((acc, lead) => {
      acc[lead.leadStatus] = (acc[lead.leadStatus] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  // Leads by Source
  const sourceData = Object.entries(
    leads.reduce((acc, lead) => {
      acc[lead.leadSource] = (acc[lead.leadSource] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  // Revenue Overview
  const revenueData = Object.entries(
    leads.reduce((acc, lead) => {
      const name = lead.person?.name || "Unknown";
      acc[name] = (acc[name] || 0) + (lead.expectedValue || 0);
      return acc;
    }, {})
  ).map(([name, revenue]) => ({ name, revenue }));

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Dashboard Charts (Recharts)</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Lead Status Pie Chart */}
        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-medium mb-4">Lead Status Distribution</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                outerRadius={80}
                fill="#8884d8"
                label
              >
                {statusData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Leads by Source Bar Chart */}
        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-medium mb-4">Leads by Source</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={sourceData} margin={{ top: 10, right: 10, bottom: 10, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Overview */}
        <div className="bg-white border rounded-lg p-6 shadow-sm md:col-span-2">
          <h2 className="text-lg font-medium mb-4">Revenue Overview</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData} margin={{ top: 10, right: 10, bottom: 10, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" fill="#16a34a" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashboardCharts;


















