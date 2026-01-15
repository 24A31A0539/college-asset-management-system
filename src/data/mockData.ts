import { Asset, User, MaintenanceRequest, AssetHistory, DashboardStats } from '@/types/asset';

export const mockUsers: User[] = [
  { id: '1', name: 'Dr. Sarah Johnson', email: 'admin@college.edu', role: 'admin', department: 'IT Department' },
  { id: '2', name: 'Prof. Michael Chen', email: 'staff@college.edu', role: 'staff', department: 'Computer Science' },
  { id: '3', name: 'Alex Thompson', email: 'student@college.edu', role: 'student', department: 'Engineering' },
];

export const mockAssets: Asset[] = [
  {
    id: '1',
    assetId: 'AST-001',
    name: 'Dell OptiPlex 7090',
    category: 'computer',
    status: 'available',
    condition: 'excellent',
    location: 'Computer Lab A',
    purchaseDate: '2023-01-15',
    warrantyExpiry: '2026-01-15',
    value: 1200,
    notes: 'High-performance workstation'
  },
  {
    id: '2',
    assetId: 'AST-002',
    name: 'Epson EB-X51 Projector',
    category: 'projector',
    status: 'issued',
    condition: 'good',
    location: 'Lecture Hall 1',
    purchaseDate: '2022-08-20',
    warrantyExpiry: '2025-08-20',
    assignedTo: 'Prof. Michael Chen',
    assignedDate: '2024-01-10',
    value: 800,
  },
  {
    id: '3',
    assetId: 'AST-003',
    name: 'Oscilloscope Tektronix TBS1052B',
    category: 'lab_equipment',
    status: 'maintenance',
    condition: 'fair',
    location: 'Electronics Lab',
    purchaseDate: '2021-03-10',
    warrantyExpiry: '2024-03-10',
    lastMaintenanceDate: '2024-02-15',
    value: 2500,
    notes: 'Calibration needed'
  },
  {
    id: '4',
    assetId: 'AST-004',
    name: 'Conference Room Table (12-seater)',
    category: 'furniture',
    status: 'available',
    condition: 'excellent',
    location: 'Conference Room B',
    purchaseDate: '2023-06-01',
    value: 1500,
  },
  {
    id: '5',
    assetId: 'AST-005',
    name: 'Microsoft Office 365 License',
    category: 'software_license',
    status: 'issued',
    condition: 'excellent',
    location: 'IT Department',
    purchaseDate: '2024-01-01',
    warrantyExpiry: '2025-01-01',
    assignedTo: 'Computer Science Dept',
    assignedDate: '2024-01-01',
    value: 500,
    notes: '50 seats'
  },
  {
    id: '6',
    assetId: 'AST-006',
    name: 'HP LaserJet Pro M404dn',
    category: 'computer',
    status: 'damaged',
    condition: 'poor',
    location: 'Library',
    purchaseDate: '2020-11-20',
    warrantyExpiry: '2023-11-20',
    value: 400,
    notes: 'Paper jam issue, needs repair'
  },
  {
    id: '7',
    assetId: 'AST-007',
    name: 'Chemistry Lab Fume Hood',
    category: 'lab_equipment',
    status: 'available',
    condition: 'good',
    location: 'Chemistry Lab',
    purchaseDate: '2022-02-14',
    warrantyExpiry: '2027-02-14',
    value: 5000,
  },
  {
    id: '8',
    assetId: 'AST-008',
    name: 'Classroom 101',
    category: 'classroom',
    status: 'available',
    condition: 'excellent',
    location: 'Building A, Floor 1',
    purchaseDate: '2015-08-01',
    value: 0,
    notes: 'Capacity: 40 students'
  },
  {
    id: '9',
    assetId: 'AST-009',
    name: 'MacBook Pro 16"',
    category: 'computer',
    status: 'issued',
    condition: 'excellent',
    location: 'Design Studio',
    purchaseDate: '2023-09-01',
    warrantyExpiry: '2026-09-01',
    assignedTo: 'Alex Thompson',
    assignedDate: '2024-02-01',
    value: 2400,
  },
  {
    id: '10',
    assetId: 'AST-010',
    name: 'Student Desk Set (50 units)',
    category: 'furniture',
    status: 'available',
    condition: 'good',
    location: 'Lecture Hall 2',
    purchaseDate: '2021-07-15',
    value: 7500,
  },
];

export const mockMaintenanceRequests: MaintenanceRequest[] = [
  {
    id: '1',
    assetId: 'AST-003',
    assetName: 'Oscilloscope Tektronix TBS1052B',
    requestedBy: 'Prof. Michael Chen',
    requestDate: '2024-02-10',
    priority: 'high',
    status: 'in_progress',
    description: 'Calibration required for accurate readings'
  },
  {
    id: '2',
    assetId: 'AST-006',
    assetName: 'HP LaserJet Pro M404dn',
    requestedBy: 'Library Staff',
    requestDate: '2024-02-08',
    priority: 'medium',
    status: 'pending',
    description: 'Frequent paper jams, needs mechanical inspection'
  },
  {
    id: '3',
    assetId: 'AST-002',
    assetName: 'Epson EB-X51 Projector',
    requestedBy: 'Dr. Sarah Johnson',
    requestDate: '2024-01-20',
    priority: 'low',
    status: 'completed',
    description: 'Lamp replacement',
    completedDate: '2024-01-25'
  },
];

export const mockAssetHistory: AssetHistory[] = [
  {
    id: '1',
    assetId: 'AST-009',
    action: 'issued',
    performedBy: 'Dr. Sarah Johnson',
    performedAt: '2024-02-01T10:30:00',
    details: 'Issued to Alex Thompson for Design Project',
    previousStatus: 'available',
    newStatus: 'issued'
  },
  {
    id: '2',
    assetId: 'AST-003',
    action: 'maintenance',
    performedBy: 'IT Support',
    performedAt: '2024-02-15T14:00:00',
    details: 'Sent for calibration',
    previousStatus: 'available',
    newStatus: 'maintenance'
  },
  {
    id: '3',
    assetId: 'AST-002',
    action: 'issued',
    performedBy: 'Dr. Sarah Johnson',
    performedAt: '2024-01-10T09:00:00',
    details: 'Assigned to Lecture Hall 1 for semester',
    previousStatus: 'available',
    newStatus: 'issued'
  },
];

export const getDashboardStats = (): DashboardStats => {
  const totalAssets = mockAssets.length;
  const availableAssets = mockAssets.filter(a => a.status === 'available').length;
  const issuedAssets = mockAssets.filter(a => a.status === 'issued').length;
  const maintenanceAssets = mockAssets.filter(a => a.status === 'maintenance').length;
  const damagedAssets = mockAssets.filter(a => a.status === 'damaged').length;
  const totalValue = mockAssets.reduce((sum, a) => sum + a.value, 0);
  const pendingRequests = mockMaintenanceRequests.filter(r => r.status === 'pending').length;
  
  const today = new Date();
  const thirtyDaysFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
  const expiringWarranties = mockAssets.filter(a => {
    if (!a.warrantyExpiry) return false;
    const expiry = new Date(a.warrantyExpiry);
    return expiry >= today && expiry <= thirtyDaysFromNow;
  }).length;

  return {
    totalAssets,
    availableAssets,
    issuedAssets,
    maintenanceAssets,
    damagedAssets,
    totalValue,
    pendingRequests,
    expiringWarranties
  };
};
