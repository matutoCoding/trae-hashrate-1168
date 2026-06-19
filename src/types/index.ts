export type MachineStatus = 'idle' | 'decocting' | 'cleaning' | 'maintenance';

export type PrescriptionStatus = 'waiting' | 'queued' | 'decocting' | 'done' | 'delivering' | 'completed' | 'error';

export type HerbBatchStatus = 'normal' | 'low' | 'expiring' | 'empty';

export interface Machine {
  id: string;
  name: string;
  windowNo: string;
  status: MachineStatus;
  currentQueueNo: string | null;
  currentPrescriptionId: string | null;
  totalTasks: number;
  completedTasks: number;
  loadFactor: number;
  estimatedWaitTime: number;
  lastUpdateTime: string;
}

export interface Prescription {
  id: string;
  queueNo: string;
  patientName: string;
  machineId: string | null;
  machineName: string | null;
  status: PrescriptionStatus;
  herbs: HerbItem[];
  totalDecoctions: number;
  completedDecoctions: number;
  createdAt: string;
  startedAt: string | null;
  estimatedTime: number;
  phone: string;
  address: string;
  remark: string;
}

export interface HerbItem {
  herbId: string;
  herbName: string;
  batchId: string;
  batchNo: string;
  dosage: number;
  unit: string;
}

export interface HerbBatch {
  id: string;
  herbId: string;
  herbName: string;
  batchNo: string;
  totalQuantity: number;
  remainingQuantity: number;
  unit: string;
  supplier: string;
  productionDate: string;
  expiryDate: string;
  status: HerbBatchStatus;
  splitRecords: SplitRecord[];
}

export interface SplitRecord {
  id: string;
  batchId: string;
  prescriptionId: string;
  prescriptionQueueNo: string;
  quantity: number;
  decoctionIndex: number;
  operator: string;
  createdAt: string;
  remark: string;
}

export interface OutboundRecord {
  id: string;
  batchId: string;
  batchNo: string;
  herbName: string;
  prescriptionId: string;
  prescriptionQueueNo: string;
  quantity: number;
  unit: string;
  operator: string;
  createdAt: string;
  type: 'split' | 'adjust' | 'return';
}

export interface DeliveryNotice {
  id: string;
  prescriptionId: string;
  queueNo: string;
  patientName: string;
  phone: string;
  address: string;
  status: 'pending' | 'delivering' | 'delivered' | 'confirmed';
  courier: string;
  courierPhone: string;
  estimatedArrival: string;
  createdAt: string;
  deliveredAt: string | null;
}

export interface StatCardData {
  label: string;
  value: string | number;
  trend?: number;
  unit?: string;
  color: string;
}
