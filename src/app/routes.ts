import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { InfrastructureAssets } from './components/InfrastructureAssets';
import { MapView } from './components/MapView';
import { AssetDetail } from './components/AssetDetail';
import { Maintenance } from './components/Maintenance';
import { Reports } from './components/Reports';
import { Departments } from './components/Departments';
import { Settings } from './components/Settings';
import { AddEditAsset } from './components/AddEditAsset';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: 'assets', Component: InfrastructureAssets },
      { path: 'assets/new', Component: AddEditAsset },
      { path: 'assets/:id', Component: AssetDetail },
      { path: 'assets/:id/edit', Component: AddEditAsset },
      { path: 'map', Component: MapView },
      { path: 'maintenance', Component: Maintenance },
      { path: 'reports', Component: Reports },
      { path: 'departments', Component: Departments },
      { path: 'settings', Component: Settings }
    ]
  }
]);
