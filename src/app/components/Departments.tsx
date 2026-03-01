import { useEffect, useState } from 'react';
import { Users, Building2, DollarSign, TrendingUp } from 'lucide-react';
import { db } from '../../lib/firebase';
import { collection, getDocs } from 'firebase/firestore';

export function Departments() {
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

  // Get unique departments from assets
  const departmentNames = [...new Set(assets.map(a => a.department))];

  const departments = departmentNames.map((deptName, index) => {
    const deptAssets = assets.filter(a => a.department === deptName);

    const avgCondition = deptAssets.length > 0
      ? Math.round(deptAssets.reduce((acc, a) => acc + a.conditionScore, 0) / deptAssets.length)
      : 0;

    const criticalAssets = deptAssets.filter(a => a.status === 'Critical').length;

    return {
      id: index,
      name: deptName,
      assetCount: deptAssets.length,
      avgCondition,
      criticalAssets,
      // Dynamic budget based on asset count (for hackathon)
      budget: deptAssets.length * 2000000 // ₹2 Cr per asset
    };
  });

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Departments</h1>
        <p className="text-gray-600 mt-1">Overview of all Tiruchirappalli municipal departments managing infrastructure</p>
      </div>

      {/* Department Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map((dept) => {
          return (
            <div key={dept.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                {dept.criticalAssets > 0 && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                    {dept.criticalAssets} Critical
                  </span>
                )}
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2">{dept.name}</h3>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Building2 className="w-4 h-4" />
                    <span>Total Assets</span>
                  </div>
                  <span className="font-medium text-gray-900">{dept.assetCount}</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <DollarSign className="w-4 h-4" />
                    <span>Annual Budget</span>
                  </div>
                  <span className="font-medium text-gray-900">
                    ₹ {(dept.budget / 10000000).toFixed(1)} Cr
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <TrendingUp className="w-4 h-4" />
                    <span>Avg. Condition</span>
                  </div>
                  <span className={`font-medium ${
                    dept.avgCondition >= 7 ? 'text-green-600' :
                    dept.avgCondition >= 4 ? 'text-yellow-600' :
                    'text-red-600'
                  }`}>
                    {dept.avgCondition}/10
                  </span>
                </div>
              </div>

              {/* Health Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                  <span>Department Health</span>
                  <span>{dept.avgCondition * 10}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      dept.avgCondition >= 7 ? 'bg-green-500' :
                      dept.avgCondition >= 4 ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`}
                    style={{ width: `${dept.avgCondition * 10}%` }}
                  ></div>
                </div>
              </div>

              <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-700">
                View Details
              </button>
            </div>
          );
        })}
      </div>

      {/* Summary Statistics */}
      <div className="mt-8 bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Department Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600">{departments.length}</p>
            <p className="text-sm text-gray-600 mt-1">Total Departments</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-900">
              {departments.reduce((acc, d) => acc + d.assetCount, 0)}
            </p>
            <p className="text-sm text-gray-600 mt-1">Total Assets</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-green-600">
              ₹ {(departments.reduce((acc, d) => acc + d.budget, 0) / 10000000).toFixed(1)} Cr
            </p>
            <p className="text-sm text-gray-600 mt-1">Total Budget</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-purple-600">
              {departments.length > 0 
                ? Math.round(departments.reduce((acc, d) => acc + d.assetCount, 0) / departments.length)
                : 0}
            </p>
            <p className="text-sm text-gray-600 mt-1">Avg. Assets per Dept.</p>
          </div>
        </div>
      </div>
    </div>
  );
}