import { Download, TrendingUp, DollarSign, Activity } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { mockAssets, departments } from '../data/mockData';

export function Reports() {
  // Budget allocation by department
  const budgetData = departments.map(d => ({
    name: d.name,
    budget: d.budget / 1000000 // Convert to millions
  }));

  // Department efficiency (mock data)
  const efficiencyData = departments.slice(0, 5).map(d => ({
    name: d.name,
    efficiency: Math.floor(Math.random() * 30) + 70,
    completion: Math.floor(Math.random() * 20) + 80
  }));

  // Infrastructure health trend
  const healthTrendData = [
    { month: 'Aug', score: 68 },
    { month: 'Sep', score: 70 },
    { month: 'Oct', score: 69 },
    { month: 'Nov', score: 71 },
    { month: 'Dec', score: 73 },
    { month: 'Jan', score: 72 },
    { month: 'Feb', score: 74 }
  ];

  // Asset performance by type
  const performanceData = [
    { type: 'Roads', avgScore: 5.5 },
    { type: 'Water Supply', avgScore: 8.0 },
    { type: 'Electricity', avgScore: 6.5 },
    { type: 'Drainage', avgScore: 4.0 },
    { type: 'Public Facilities', avgScore: 8.5 }
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899'];

  // Calculate statistics
  const totalBudget = departments.reduce((acc, d) => acc + d.budget, 0);
  const avgCondition = Math.round(mockAssets.reduce((acc, a) => acc + a.conditionScore, 0) / mockAssets.length);
  const totalAssets = mockAssets.length;

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600 mt-1">Comprehensive insights into Tiruchirappalli infrastructure performance</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <Download className="w-4 h-4" />
          Export PDF Report
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Budget Allocation</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                ${(totalBudget / 1000000).toFixed(1)}M
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Average Asset Condition</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{avgCondition}/10</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Assets Monitored</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{totalAssets}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Budget Allocation */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Budget Allocation by Department</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={budgetData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name.split(' ')[0]}: $${value.toFixed(1)}M`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="budget"
              >
                {budgetData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `$${value.toFixed(2)}M`} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Asset Performance */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Asset Performance Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="type" />
              <YAxis domain={[0, 10]} />
              <Tooltip />
              <Bar dataKey="avgScore" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Avg. Condition Score" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Department Efficiency */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Department Efficiency</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={efficiencyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="efficiency" fill="#10b981" radius={[8, 8, 0, 0]} name="Efficiency %" />
              <Bar dataKey="completion" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Task Completion %" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Infrastructure Health Over Time */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Infrastructure Health Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={healthTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#3b82f6" 
                strokeWidth={3}
                name="Health Score %"
                dot={{ fill: '#3b82f6', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Department Details Table */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Department Overview</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Department</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Total Assets</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Budget</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Cost per Asset</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Performance</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((dept, index) => (
                <tr key={dept.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{dept.name}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{dept.assetCount}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    ${(dept.budget / 1000000).toFixed(2)}M
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    ${(dept.budget / dept.assetCount / 1000).toFixed(1)}K
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div
                          className="h-2 rounded-full bg-blue-600"
                          style={{ width: `${70 + index * 5}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-700">{70 + index * 5}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}