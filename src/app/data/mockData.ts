export interface Asset {
  id: string;
  name: string;
  type: 'Road' | 'Water Supply' | 'Electricity' | 'Drainage' | 'Public Facility';
  department: string;
  location: string;
  coordinates: { lat: number; lng: number };
  status: 'Healthy' | 'Needs Maintenance' | 'Critical';
  conditionScore: number;
  lastMaintenance: string;
  priority: 'High' | 'Medium' | 'Low';
}

export interface MaintenanceTask {
  id: string;
  assetId: string;
  assetName: string;
  type: 'Scheduled' | 'Urgent' | 'Preventive';
  assignedTo: string;
  dueDate: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Overdue';
  description: string;
}

export interface MaintenanceHistory {
  id: string;
  date: string;
  type: string;
  engineer: string;
  cost: number;
  notes: string;
}

export const mockAssets: Asset[] = [
  {
    id: 'AST-001',
    name: 'Cauvery River Bridge',
    type: 'Road',
    department: 'Transportation',
    location: 'Srirangam',
    coordinates: { lat: 10.8633, lng: 78.6910 },
    status: 'Critical',
    conditionScore: 3,
    lastMaintenance: '2025-08-15',
    priority: 'High'
  },
  {
    id: 'AST-002',
    name: 'Water Treatment Plant Srirangam',
    type: 'Water Supply',
    department: 'Water Management',
    location: 'Srirangam',
    coordinates: { lat: 10.8696, lng: 78.6869 },
    status: 'Healthy',
    conditionScore: 9,
    lastMaintenance: '2026-01-20',
    priority: 'Low'
  },
  {
    id: 'AST-003',
    name: 'TANGEDCO Substation K.K. Nagar',
    type: 'Electricity',
    department: 'Power Distribution',
    location: 'K.K. Nagar',
    coordinates: { lat: 10.8052, lng: 78.6856 },
    status: 'Needs Maintenance',
    conditionScore: 6,
    lastMaintenance: '2025-11-10',
    priority: 'Medium'
  },
  {
    id: 'AST-004',
    name: 'Anna Stadium',
    type: 'Public Facility',
    department: 'Parks & Recreation',
    location: 'Tennur',
    coordinates: { lat: 10.8233, lng: 78.6927 },
    status: 'Healthy',
    conditionScore: 8,
    lastMaintenance: '2026-02-01',
    priority: 'Low'
  },
  {
    id: 'AST-005',
    name: 'Storm Water Drain Network',
    type: 'Drainage',
    department: 'Sanitation',
    location: 'Thillai Nagar',
    coordinates: { lat: 10.8117, lng: 78.6831 },
    status: 'Critical',
    conditionScore: 2,
    lastMaintenance: '2025-05-12',
    priority: 'High'
  },
  {
    id: 'AST-006',
    name: 'Trichy-Madurai NH 38 Flyover',
    type: 'Road',
    department: 'Transportation',
    location: 'Chatram Bus Stand',
    coordinates: { lat: 10.7933, lng: 78.7023 },
    status: 'Needs Maintenance',
    conditionScore: 5,
    lastMaintenance: '2025-09-20',
    priority: 'High'
  },
  {
    id: 'AST-007',
    name: 'Cauvery Water Pipeline',
    type: 'Water Supply',
    department: 'Water Management',
    location: 'Golden Rock',
    coordinates: { lat: 10.7657, lng: 78.6908 },
    status: 'Healthy',
    conditionScore: 7,
    lastMaintenance: '2025-12-15',
    priority: 'Low'
  },
  {
    id: 'AST-008',
    name: 'Mahatma Gandhi Memorial Government Hospital',
    type: 'Public Facility',
    department: 'Healthcare',
    location: 'Cantonment',
    coordinates: { lat: 10.8160, lng: 78.6950 },
    status: 'Healthy',
    conditionScore: 9,
    lastMaintenance: '2026-01-05',
    priority: 'Low'
  },
  {
    id: 'AST-009',
    name: 'Power Line Corridor Trichy West',
    type: 'Electricity',
    department: 'Power Distribution',
    location: 'Ariyamangalam',
    coordinates: { lat: 10.8341, lng: 78.6548 },
    status: 'Critical',
    conditionScore: 4,
    lastMaintenance: '2025-07-08',
    priority: 'High'
  },
  {
    id: 'AST-010',
    name: 'Sewage Treatment Plant',
    type: 'Drainage',
    department: 'Sanitation',
    location: 'Navalpattu',
    coordinates: { lat: 10.7698, lng: 78.7185 },
    status: 'Needs Maintenance',
    conditionScore: 6,
    lastMaintenance: '2025-10-22',
    priority: 'Medium'
  },
  {
    id: 'AST-011',
    name: 'Government Higher Secondary School',
    type: 'Public Facility',
    department: 'Education',
    location: 'Woraiyur',
    coordinates: { lat: 10.8259, lng: 78.7098 },
    status: 'Healthy',
    conditionScore: 8,
    lastMaintenance: '2025-12-30',
    priority: 'Low'
  },
  {
    id: 'AST-012',
    name: 'Salai Road Main Junction',
    type: 'Road',
    department: 'Transportation',
    location: 'Crawford',
    coordinates: { lat: 10.8047, lng: 78.6960 },
    status: 'Needs Maintenance',
    conditionScore: 5,
    lastMaintenance: '2025-08-30',
    priority: 'Medium'
  },
  {
    id: 'AST-013',
    name: 'Rock Fort Temple Road',
    type: 'Road',
    department: 'Transportation',
    location: 'Rock Fort',
    coordinates: { lat: 10.8056, lng: 78.6925 },
    status: 'Healthy',
    conditionScore: 7,
    lastMaintenance: '2025-11-18',
    priority: 'Low'
  },
  {
    id: 'AST-014',
    name: 'Thiruvanaikoil Water Tank',
    type: 'Water Supply',
    department: 'Water Management',
    location: 'Thiruvanaikoil',
    coordinates: { lat: 10.8493, lng: 78.7160 },
    status: 'Healthy',
    conditionScore: 8,
    lastMaintenance: '2026-01-10',
    priority: 'Low'
  },
  {
    id: 'AST-015',
    name: 'Anna Nagar Underground Drainage',
    type: 'Drainage',
    department: 'Sanitation',
    location: 'Anna Nagar',
    coordinates: { lat: 10.7812, lng: 78.6991 },
    status: 'Needs Maintenance',
    conditionScore: 5,
    lastMaintenance: '2025-09-05',
    priority: 'Medium'
  },
  {
    id: 'AST-016',
    name: 'Palpannai Ring Road',
    type: 'Road',
    department: 'Transportation',
    location: 'Palpannai',
    coordinates: { lat: 10.8409, lng: 78.6818 },
    status: 'Healthy',
    conditionScore: 8,
    lastMaintenance: '2025-12-20',
    priority: 'Low'
  },
  {
    id: 'AST-017',
    name: 'Bharathidasan University Power Grid',
    type: 'Electricity',
    department: 'Power Distribution',
    location: 'Khajamalai',
    coordinates: { lat: 10.8281, lng: 78.6463 },
    status: 'Healthy',
    conditionScore: 9,
    lastMaintenance: '2026-01-25',
    priority: 'Low'
  },
  {
    id: 'AST-018',
    name: 'Central Bus Stand Complex',
    type: 'Public Facility',
    department: 'Transportation',
    location: 'Chathiram Bus Stand',
    coordinates: { lat: 10.7948, lng: 78.7044 },
    status: 'Needs Maintenance',
    conditionScore: 6,
    lastMaintenance: '2025-10-15',
    priority: 'Medium'
  }
];

export const mockMaintenanceTasks: MaintenanceTask[] = [
  {
    id: 'MNT-001',
    assetId: 'AST-001',
    assetName: 'Cauvery River Bridge',
    type: 'Urgent',
    assignedTo: 'Rajesh Kumar',
    dueDate: '2026-03-05',
    status: 'In Progress',
    description: 'Structural integrity inspection and repair'
  },
  {
    id: 'MNT-002',
    assetId: 'AST-005',
    assetName: 'Storm Water Drain Network',
    type: 'Urgent',
    assignedTo: 'Priya Devi',
    dueDate: '2026-03-01',
    status: 'Overdue',
    description: 'Clear blockage and repair damaged sections'
  },
  {
    id: 'MNT-003',
    assetId: 'AST-003',
    assetName: 'TANGEDCO Substation K.K. Nagar',
    type: 'Scheduled',
    assignedTo: 'Senthil Murugan',
    dueDate: '2026-03-15',
    status: 'Pending',
    description: 'Routine maintenance and equipment testing'
  },
  {
    id: 'MNT-004',
    assetId: 'AST-009',
    assetName: 'Power Line Corridor Trichy West',
    type: 'Urgent',
    assignedTo: 'Lakshmi Narayanan',
    dueDate: '2026-03-10',
    status: 'Pending',
    description: 'Replace aging power lines'
  },
  {
    id: 'MNT-005',
    assetId: 'AST-002',
    assetName: 'Water Treatment Plant Srirangam',
    type: 'Preventive',
    assignedTo: 'Anand Subramanian',
    dueDate: '2026-04-01',
    status: 'Pending',
    description: 'Quarterly inspection and filter replacement'
  }
];

export const mockMaintenanceHistory: Record<string, MaintenanceHistory[]> = {
  'AST-001': [
    { id: 'H-001', date: '2025-08-15', type: 'Inspection', engineer: 'Rajesh Kumar', cost: 350000, notes: 'Found structural cracks in bridge foundation' },
    { id: 'H-002', date: '2025-03-20', type: 'Repair', engineer: 'Muthu Selvam', cost: 1850000, notes: 'Bridge deck resurfacing completed' },
    { id: 'H-003', date: '2024-11-10', type: 'Inspection', engineer: 'Rajesh Kumar', cost: 220000, notes: 'Routine inspection' }
  ],
  'AST-002': [
    { id: 'H-004', date: '2026-01-20', type: 'Preventive', engineer: 'Anand Subramanian', cost: 580000, notes: 'Filter replacement completed' },
    { id: 'H-005', date: '2025-10-15', type: 'Preventive', engineer: 'Anand Subramanian', cost: 540000, notes: 'Quarterly maintenance' }
  ]
};

export const departments = [
  { id: 'dept-1', name: 'Transportation', assetCount: 45, budget: 2500000 },
  { id: 'dept-2', name: 'Water Management', assetCount: 38, budget: 1800000 },
  { id: 'dept-3', name: 'Power Distribution', assetCount: 52, budget: 3200000 },
  { id: 'dept-4', name: 'Sanitation', assetCount: 29, budget: 1500000 },
  { id: 'dept-5', name: 'Parks & Recreation', assetCount: 67, budget: 900000 },
  { id: 'dept-6', name: 'Healthcare', assetCount: 15, budget: 5000000 },
  { id: 'dept-7', name: 'Education', assetCount: 43, budget: 2200000 }
];

export const maintenanceOverTimeData = [
  { month: 'Aug', tasks: 12, cost: 85000 },
  { month: 'Sep', tasks: 15, cost: 92000 },
  { month: 'Oct', tasks: 11, cost: 78000 },
  { month: 'Nov', tasks: 18, cost: 105000 },
  { month: 'Dec', tasks: 14, cost: 88000 },
  { month: 'Jan', tasks: 16, cost: 95000 },
  { month: 'Feb', tasks: 13, cost: 82000 }
];