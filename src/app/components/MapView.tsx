import { useEffect, useState } from 'react';
import { X, MapPin, Info } from 'lucide-react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../lib/firebase';

interface Asset {
  id: string;
  name: string;
  status: string;
  type: string;
  department: string;
  location: string;
  lat: number;
  lng: number;
  conditionScore: number;
  lastMaintenance: string;
  priority: string;
}

export function MapView() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    fetchAssets();
  }, []);

  const fetchAssets = async () => {
    const snapshot = await getDocs(collection(db, "infrastructure_assets"));
    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Asset[];

    setAssets(data);
  };

  const filteredAssets =
    filterStatus === "All"
      ? assets
      : assets.filter(a => a.status === filterStatus);

  const getMarkerColor = (status: string) => {
    switch (status) {
      case 'Healthy': return '#10b981';
      case 'Needs Maintenance': return '#f59e0b';
      case 'Critical': return '#ef4444';
      default: return '#3b82f6';
    }
  };

  return (
    <div className="h-full relative">
      {/* Filter Panel */}
      <div className="absolute top-6 left-6 z-10 bg-white rounded-lg border border-gray-200 shadow-lg p-4 w-64">
        <h3 className="font-semibold text-gray-900 mb-3">Map Filters</h3>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Status</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Statuses</option>
            <option value="Healthy">Healthy</option>
            <option value="Needs Maintenance">Needs Maintenance</option>
            <option value="Critical">Critical</option>
          </select>
        </div>

        {/* Legend */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Legend</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-sm text-gray-600">Healthy</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span className="text-sm text-gray-600">Needs Maintenance</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-sm text-gray-600">Critical</span>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200 text-sm text-gray-600">
          Showing {filteredAssets.length} assets
        </div>
      </div>

      {/* Map Container */}
      <div className="h-full">
        <LoadScript googleMapsApiKey={String(import.meta.env.VITE_GOOGLE_MAPS_API_KEY)}>
          <GoogleMap
            mapContainerStyle={{ width: "100%", height: "100%" }}
            center={{ lat: 10.7905, lng: 78.7047 }} // Trichy center
            zoom={12}
          >
            {filteredAssets.map(asset => (
              <Marker
                key={asset.id}
                position={{ lat: asset.lat, lng: asset.lng }}
                icon={
                  asset.status === "Healthy"
                    ? "http://maps.google.com/mapfiles/ms/icons/green-dot.png"
                    : asset.status === "Needs Maintenance"
                    ? "http://maps.google.com/mapfiles/ms/icons/orange-dot.png"
                    : "http://maps.google.com/mapfiles/ms/icons/red-dot.png"
                }
                onClick={() => setSelectedAsset(asset)}
              />
            ))}

            {selectedAsset && (
              <InfoWindow
                position={{ lat: selectedAsset.lat, lng: selectedAsset.lng }}
                onCloseClick={() => setSelectedAsset(null)}
              >
                <div className="p-2">
                  <h3 className="font-semibold text-gray-900">{selectedAsset.name}</h3>
                  <p className="text-sm text-gray-600">Status: {selectedAsset.status}</p>
                  <p className="text-sm text-gray-600">Type: {selectedAsset.type}</p>
                  <p className="text-sm text-gray-600">Location: {selectedAsset.location}</p>
                  <p className="text-sm text-gray-600">Condition: {selectedAsset.conditionScore}/10</p>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        </LoadScript>
      </div>

      {/* Asset Detail Drawer */}
      {selectedAsset && (
        <div className="absolute top-0 right-0 h-full w-96 bg-white border-l border-gray-200 shadow-xl z-20 overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Asset Details</h2>
              <button
                onClick={() => setSelectedAsset(null)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-lg">{selectedAsset.name}</h3>
                  <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${
                    selectedAsset.status === 'Healthy' ? 'bg-green-100 text-green-700' :
                    selectedAsset.status === 'Needs Maintenance' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {selectedAsset.status}
                  </span>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Asset ID</label>
                    <p className="text-gray-900">{selectedAsset.id}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Type</label>
                    <p className="text-gray-900">{selectedAsset.type}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Department</label>
                    <p className="text-gray-900">{selectedAsset.department}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Location</label>
                    <p className="text-gray-900">{selectedAsset.location}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">GPS Coordinates</label>
                    <p className="text-gray-900">
                      {selectedAsset.lat.toFixed(4)}, {selectedAsset.lng.toFixed(4)}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Condition Score</label>
                    <div className="flex items-center gap-3 mt-1">
                      <div className="flex-1 bg-gray-200 rounded-full h-3">
                        <div
                          className={`h-3 rounded-full ${
                            selectedAsset.conditionScore >= 7 ? 'bg-green-500' : 
                            selectedAsset.conditionScore >= 4 ? 'bg-yellow-500' : 
                            'bg-red-500'
                          }`}
                          style={{ width: `${selectedAsset.conditionScore * 10}%` }}
                        ></div>
                      </div>
                      <span className="text-gray-900 font-medium">{selectedAsset.conditionScore}/10</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Last Maintenance</label>
                    <p className="text-gray-900">
                      {new Date(selectedAsset.lastMaintenance).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Priority Level</label>
                    <p className="mt-1">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        selectedAsset.priority === 'High' ? 'bg-red-100 text-red-700' :
                        selectedAsset.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {selectedAsset.priority === 'High' ? '🔥' : selectedAsset.priority === 'Medium' ? '⚠️' : '✅'} {selectedAsset.priority}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  View Full Details
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}