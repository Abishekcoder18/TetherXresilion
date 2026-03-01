import { Outlet, Link, useLocation } from 'react-router';
import { LayoutDashboard, Building2, Map, Wrench, BarChart3, Users, Settings, Search, Bell, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const navigationItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { name: 'Infrastructure Assets', icon: Building2, path: '/assets' },
  { name: 'Map View', icon: Map, path: '/map' },
  { name: 'Maintenance', icon: Wrench, path: '/maintenance' },
  { name: 'Reports & Analytics', icon: BarChart3, path: '/reports' },
  { name: 'Departments', icon: Users, path: '/departments' },
  { name: 'Settings', icon: Settings, path: '/settings' }
];

export function Layout() {
  const location = useLocation();
  const [selectedCity, setSelectedCity] = useState('Tiruchirappalli (Trichy)');

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h1 className="font-bold text-xl text-blue-600">Urban Infrastructure</h1>
          <p className="text-sm text-gray-500 mt-1">Data Portal</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-gray-200">
          <div className="text-xs text-gray-500">Smart City Platform v2.1</div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search assets, locations, departments..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex items-center gap-4 ml-6">
              {/* City Selector */}
              <div className="relative">
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Map className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium">{selectedCity}</span>
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </button>
              </div>
              {/* Notifications */}
              <button className="relative p-2 hover:bg-gray-100 rounded-lg">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              {/* User Profile */}
              <button className="flex items-center gap-3 pl-3 pr-4 py-2 hover:bg-gray-100 rounded-lg">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">AD</span>
                </div>
                <div className="text-left">
                  <div className="text-sm font-medium">Admin User</div>
                  <div className="text-xs text-gray-500">City Administrator</div>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}