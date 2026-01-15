export type AssetStatus = 'available' | 'issued' | 'maintenance' | 'damaged';

export type AssetCategory = 
  | 'classroom' 
  | 'lab_equipment' 
  | 'computer' 
  | 'projector' 
  | 'furniture' 
  | 'software_license';

export type UserRole = 'admin' | 'staff' | 'student';

export interface Asset {
  id: string;
  assetId: string;
  name: string;
  category: AssetCategory;
  status: AssetStatus;
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  location: string;
  purchaseDate: string;
  warrantyExpiry?: string;
  assignedTo?: string;
  assignedDate?: string;
  lastMaintenanceDate?: string;
  notes?: string;
  value: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  avatar?: string;
}

export interface MaintenanceRequest {
  id: string;
  assetId: string;
  assetName: string;
  requestedBy: string;
  requestDate: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  description: string;
  completedDate?: string;
}

export interface AssetHistory {
  id: string;
  assetId: string;
  action: 'issued' | 'returned' | 'maintenance' | 'status_change';
  performedBy: string;
  performedAt: string;
  details: string;
  previousStatus?: AssetStatus;
  newStatus?: AssetStatus;
}

export interface DashboardStats {
  totalAssets: number;
  availableAssets: number;
  issuedAssets: number;
  maintenanceAssets: number;
  damagedAssets: number;
  totalValue: number;
  pendingRequests: number;
  expiringWarranties: number;
}
