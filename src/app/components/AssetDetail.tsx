import { useParams, Link } from 'react-router';
import { ArrowLeft, Building2, MapPin, Calendar, FileText, Activity } from 'lucide-react';
import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { db } from '../../lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

const costHistoryData = [
  { month: 'Aug 2025', cost: 25000 },
  { month: 'Sep 2025', cost: 0 },
  { month: 'Oct 2025', cost: 0 },
  { month: 'Nov 2025', cost: 3000 },
  { month: 'Dec 2025', cost: 0 },
  { month: 'Jan 2026', cost: 0 },
  { month: 'Feb 2026', cost: 5000 }
];

export function AssetDetail() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  const [asset, setAsset] = useState<any>(null);
  const maintenanceHistory: any[] = []; // temporary

  useEffect(() => {
    if (!id) return;

    const fetchAsset = async () => {
      const docRef = doc(db, "infrastructure_assets", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const d = docSnap.data();

        setAsset({
          id: docSnap.id,
          name: d.name,
          type: d.type,
          department: d.department,
          location: d.location,
          coordinates: {
            lat: d.lat,
            lng: d.lng
          },
          status: d.status,
          conditionScore: d.conditionScore,
          lastMaintenance: new Date().toISOString(),
          priority:
            d.conditionScore <= 4 ? "High" :
            d.conditionScore <= 6 ? "Medium" :
            "Low"
        });
      }
    };

    fetchAsset();
  }, [id]);

  if (asset === null) {
    return (
      <div className="p-6">
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <p className="text-lg text-gray-600">Asset not found</p>
          <Link to="/assets" className="text-blue-600 hover:underline mt-2 inline-block">
            Back to Assets
          </Link>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Building2 },
    { id: 'maintenance', label: 'Maintenance History', icon: Calendar },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'activity', label: 'Activity Log', icon: Activity }
  ];

  return (
    <div className="p-6">
      {/* Back Button */}
      <Link
        to="/assets"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Assets
      </Link>

      {/* Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{asset.name}</h1>
            <p className="text-gray-600 mt-1">{asset.id}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className={`inline-flex px-4 py-2 text-sm font-medium rounded-lg ${
              asset.status === 'Healthy' ? 'bg-green-100 text-green-700' :
              asset.status === 'Needs Maintenance' ? 'bg-yellow-100 text-yellow-700' :
              'bg-red-100 text-red-700'
            }`}>
              {asset.status}
            </span>
            <Link
              to={`/assets/${asset.id}/edit`}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Edit Asset
            </Link>
          </div>
        </div>

        {/* Condition Score Meter */}
        <div className="mt-6">
          <label className="text-sm font-medium text-gray-700">Condition Score</label>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex-1 bg-gray-200 rounded-full h-4">
              <div
                className={`h-4 rounded-full transition-all ${
                  asset.conditionScore >= 7 ? 'bg-green-500' : 
                  asset.conditionScore >= 4 ? 'bg-yellow-500' : 
                  'bg-red-500'
                }`}
                style={{ width: `${asset.conditionScore * 10}%` }}
              ></div>
            </div>
            <span className="text-2xl font-bold text-gray-900 min-w-[80px]">{asset.conditionScore}/10</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="border-b border-gray-200">
          <div className="flex">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'border-b-2 border-blue-600 text-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Basic Information</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Asset Type</label>
                      <p className="text-gray-900">{asset.type}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Department</label>
                      <p className="text-gray-900">{asset.department}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Location</label>
                      <div className="flex items-center gap-2 text-gray-900">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        {asset.location}
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">GPS Coordinates</label>
                      <p className="text-gray-900">
                        {asset.coordinates.lat.toFixed(6)}, {asset.coordinates.lng.toFixed(6)}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Status Information</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Current Status</label>
                      <p className="text-gray-900">{asset.status}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Priority Level</label>
                      <p className="mt-1">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          asset.priority === 'High' ? 'bg-red-100 text-red-700' :
                          asset.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {asset.priority === 'High' ? '🔥' : asset.priority === 'Medium' ? '⚠️' : '✅'} {asset.priority}
                        </span>
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Last Maintenance</label>
                      <p className="text-gray-900">
                        {new Date(asset.lastMaintenance).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Condition Score</label>
                      <p className="text-gray-900">{asset.conditionScore} out of 10</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Maintenance History Tab */}
          {activeTab === 'maintenance' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">Maintenance Timeline</h3>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
                  Schedule Maintenance
                </button>
              </div>

              {/* Timeline */}
              {maintenanceHistory.length > 0 ? (
                <div className="space-y-4">
                  {maintenanceHistory.map((record, index) => (
                    <div key={record.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                        {index < maintenanceHistory.length - 1 && (
                          <div className="w-0.5 h-full bg-gray-300 mt-1"></div>
                        )}
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-medium text-gray-900">{record.type}</p>
                              <p className="text-sm text-gray-600 mt-1">{record.notes}</p>
                            </div>
                            <span className="text-sm text-gray-500">
                              ${record.cost.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
                            <span>{new Date(record.date).toLocaleDateString()}</span>
                            <span>•</span>
                            <span>Engineer: {record.engineer}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-gray-50 rounded-lg">
                  <p className="text-gray-600">No maintenance history available</p>
                </div>
              )}

              {/* Cost History Chart */}
              {maintenanceHistory.length > 0 && (
                <div className="mt-8">
                  <h3 className="font-semibold text-gray-900 mb-4">Cost History</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={costHistoryData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="cost" stroke="#3b82f6" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          )}

          {/* Documents Tab */}
          {activeTab === 'documents' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">Documents</h3>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
                  Upload Document
                </button>
              </div>
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">No documents uploaded yet</p>
                <p className="text-sm text-gray-500 mt-1">Upload inspection reports, blueprints, or other documents</p>
              </div>
            </div>
          )}

          {/* Activity Log Tab */}
          {activeTab === 'activity' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">Recent Activity</h3>
              <div className="space-y-3">
                {[
                  { action: 'Asset condition updated', user: 'John Smith', time: '2 hours ago' },
                  { action: 'Maintenance scheduled', user: 'System', time: '1 day ago' },
                  { action: 'Inspection report uploaded', user: 'Maria Garcia', time: '3 days ago' },
                  { action: 'Asset details modified', user: 'Admin User', time: '1 week ago' }
                ].map((log, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <Activity className="w-4 h-4 text-gray-400 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{log.action}</p>
                      <p className="text-xs text-gray-600 mt-1">
                        {log.user} • {log.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}