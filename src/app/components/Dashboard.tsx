import { useEffect, useState } from 'react';
import { Building2, CheckCircle, AlertTriangle, AlertCircle, TrendingUp } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { db } from '../../lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { maintenanceOverTimeData } from '../data/mockData';

export function Dashboard() {
  const [assets, setAssets] = useState<any[]>([]);

  useEffect(() => {
    fetchAssets();
  }, []);

  const fetchAssets = async () => {
    const snapshot = await getDocs(collection(db, "infrastructure_assets"));

    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    setAssets(data);
  };

  // Calculate statistics
  const totalAssets = assets.length;
  const activeAssets = assets.filter(a => a.status === 'Healthy').length;
  const maintenanceAssets = assets.filter(a => a.status === 'Needs Maintenance').length;
  const criticalAssets = assets.filter(a => a.status === 'Critical').length;
  const avgCondition = totalAssets > 0
    ? Math.round(assets.reduce((acc, a) => acc + a.conditionScore, 0) / totalAssets)
    : 0;
  const cityHealthScore = Math.round((avgCondition / 10) * 100);

  // Assets by Type
  const assetsByType = [
    { name: 'Roads', value: assets.filter(a => a.type === 'Road').length },
    { name: 'Water Supply', value: assets.filter(a => a.type === 'Water Supply').length },
    { name: 'Electricity', value: assets.filter(a => a.type === 'Electricity').length },
    { name: 'Drainage', value: assets.filter(a => a.type === 'Drainage').length },
    { name: 'Public Facilities', value: assets.filter(a => a.type === 'Public Facility').length }
  ];

  // Assets by Status
  const assetsByStatus = [
    { name: 'Healthy', value: activeAssets },
    { name: 'Needs Maintenance', value: maintenanceAssets },
    { name: 'Critical', value: criticalAssets }
  ];

  // Top 5 priority assets (condition score <= 4)
  const priorityAssets = assets
    .filter(a => a.conditionScore <= 4)
    .slice(0, 5)
    .map(asset => ({
      ...asset,
      priority: 'High'
    }));

  const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6'];
  const STATUS_COLORS = ['#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Infrastructure Dashboard</h1>
        <p className="text-gray-600 mt-1">Real-time overview of Tiruchirappalli city infrastructure health</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Assets</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{totalAssets}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Assets</p>
              <p className="text-3xl font-bold text-green-600 mt-2">{activeAssets}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Under Maintenance</p>
              <p className="text-3xl font-bold text-yellow-600 mt-2">{maintenanceAssets}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Critical Assets</p>
              <p className="text-3xl font-bold text-red-600 mt-2">{criticalAssets}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-100">City Health Score</p>
              <p className="text-3xl font-bold mt-2">{cityHealthScore}%</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Assets by Type - Pie Chart */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Assets by Type</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={assetsByType}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {assetsByType.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Assets by Status - Bar Chart */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Assets by Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={assetsByStatus}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {assetsByStatus.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={STATUS_COLORS[index]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Maintenance Over Time - Line Chart */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Maintenance Over Time</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={maintenanceOverTimeData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Line yAxisId="left" type="monotone" dataKey="tasks" stroke="#3b82f6" strokeWidth={2} name="Tasks" />
            <Line yAxisId="right" type="monotone" dataKey="cost" stroke="#10b981" strokeWidth={2} name="Cost ($)" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Top Priority Assets */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <h3 className="text-lg font-semibold text-gray-900">Top 5 Assets Requiring Immediate Attention</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Asset ID</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Name</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Location</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Type</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Condition Score</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Priority</th>
              </tr>
            </thead>
            <tbody>
              {priorityAssets.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-gray-500">
                    No critical assets found
                  </td>
                </tr>
              ) : (
                priorityAssets.map((asset) => (
                  <tr key={asset.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm font-medium text-gray-900">{asset.id}</td>
                    <td className="py-3 px-4 text-sm text-gray-900">{asset.name}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{asset.location}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{asset.type}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              asset.conditionScore >= 7 ? 'bg-green-500' : asset.conditionScore >= 4 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${asset.conditionScore * 10}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-700">{asset.conditionScore}/10</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                        🔥 High
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}