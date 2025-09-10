
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const usageData = [
  { name: 'Jan', queries: 400, documents: 24 },
  { name: 'Feb', queries: 300, documents: 13 },
  { name: 'Mar', queries: 600, documents: 98 },
  { name: 'Apr', queries: 780, documents: 39 },
  { name: 'May', queries: 580, documents: 48 },
  { name: 'Jun', queries: 890, documents: 38 },
];

const trendsData = [
  { name: 'Week 1', 'Contract Law': 20, 'Criminal Law': 30 },
  { name: 'Week 2', 'Contract Law': 25, 'Criminal Law': 35 },
  { name: 'Week 3', 'Contract Law': 40, 'Criminal Law': 20 },
  { name: 'Week 4', 'Contract Law': 35, 'Criminal Law': 45 },
];

const AnalyticsDashboardTab: React.FC = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-light">Analytics Dashboard</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-secondary p-6 rounded-lg shadow-lg">
          <h3 className="text-lg font-semibold mb-4 text-dark-text">Monthly Usage</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={usageData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="name" stroke="#94A3B8" />
              <YAxis stroke="#94A3B8" />
              <Tooltip contentStyle={{ backgroundColor: '#1E293B', border: '1px solid #334155' }} />
              <Legend />
              <Bar dataKey="queries" fill="#38BDF8" />
              <Bar dataKey="documents" fill="#818CF8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-secondary p-6 rounded-lg shadow-lg">
          <h3 className="text-lg font-semibold mb-4 text-dark-text">Popular Topic Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="name" stroke="#94A3B8" />
              <YAxis stroke="#94A3B8" />
              <Tooltip contentStyle={{ backgroundColor: '#1E293B', border: '1px solid #334155' }} />
              <Legend />
              <Line type="monotone" dataKey="Contract Law" stroke="#38BDF8" strokeWidth={2} />
              <Line type="monotone" dataKey="Criminal Law" stroke="#F472B6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboardTab;
