import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import type { Machine, Prescription, HerbBatch, OutboundRecord, DeliveryNotice } from '@/types';
import { mockMachines, mockPrescriptions, mockHerbBatches, mockOutboundRecords, mockDeliveryNotices } from '@/data/mockData';
import { findLeastLoadedMachine } from '@/utils/loadBalancer';
import { generateQueueNo, generateId } from '@/utils';

interface AppState {
  machines: Machine[];
  prescriptions: Prescription[];
  herbBatches: HerbBatch[];
  outboundRecords: OutboundRecord[];
  deliveryNotices: DeliveryNotice[];
  queueSequence: number;
}

interface AppContextType extends AppState {
  takeQueueNumber: (prescription: Omit<Prescription, 'id' | 'queueNo' | 'status' | 'machineId' | 'machineName' | 'createdAt' | 'startedAt' | 'completedDecoctions'>) => Prescription;
  assignPrescriptionToMachine: (prescriptionId: string, machineId?: string) => Machine | null;
  startDecoction: (prescriptionId: string) => void;
  completeDecoction: (prescriptionId: string) => void;
  transferPrescription: (prescriptionId: string, targetMachineId: string) => boolean;
  splitHerbBatch: (batchId: string, prescriptionId: string, quantity: number, decoctionIndex: number, operator: string) => boolean;
  updateMachineStatus: (machineId: string, status: Machine['status']) => void;
  completeDelivery: (noticeId: string) => void;
  confirmDelivery: (noticeId: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [machines, setMachines] = useState<Machine[]>(mockMachines);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(mockPrescriptions);
  const [herbBatches, setHerbBatches] = useState<HerbBatch[]>(mockHerbBatches);
  const [outboundRecords, setOutboundRecords] = useState<OutboundRecord[]>(mockOutboundRecords);
  const [deliveryNotices, setDeliveryNotices] = useState<DeliveryNotice[]>(mockDeliveryNotices);
  const [queueSequence, setQueueSequence] = useState(29);

  const takeQueueNumber = useCallback((prescriptionData) => {
    const newQueueNo = generateQueueNo('J', queueSequence);
    setQueueSequence(prev => prev + 1);

    const newPrescription: Prescription = {
      ...prescriptionData,
      id: generateId(),
      queueNo: newQueueNo,
      status: 'queued',
      machineId: null,
      machineName: null,
      createdAt: new Date().toISOString(),
      startedAt: null,
      completedDecoctions: 0
    };

    setPrescriptions(prev => [newPrescription, ...prev]);
    console.log('[Queue] 取号成功:', newQueueNo);
    return newPrescription;
  }, [queueSequence]);

  const assignPrescriptionToMachine = useCallback((prescriptionId: string, machineId?: string) => {
    const targetMachine = machineId
      ? machines.find(m => m.id === machineId && m.status !== 'maintenance') || null
      : findLeastLoadedMachine(machines);

    if (!targetMachine) return null;

    setPrescriptions(prev => prev.map(p => {
      if (p.id === prescriptionId) {
        return { ...p, machineId: targetMachine.id, machineName: targetMachine.name };
      }
      return p;
    }));

    setMachines(prev => prev.map(m => {
      if (m.id === targetMachine.id) {
        return { ...m, totalTasks: m.totalTasks + 1 };
      }
      return m;
    }));

    console.log('[LoadBalance] 分配处方', prescriptionId, '到', targetMachine.name);
    return targetMachine;
  }, [machines]);

  const startDecoction = useCallback((prescriptionId: string) => {
    const prescription = prescriptions.find(p => p.id === prescriptionId);
    if (!prescription || !prescription.machineId) return;

    setPrescriptions(prev => prev.map(p => {
      if (p.id === prescriptionId) {
        return { ...p, status: 'decocting', startedAt: new Date().toISOString() };
      }
      return p;
    }));

    setMachines(prev => prev.map(m => {
      if (m.id === prescription.machineId) {
        return {
          ...m,
          status: 'decocting',
          currentQueueNo: prescription.queueNo,
          currentPrescriptionId: prescriptionId,
          lastUpdateTime: new Date().toISOString()
        };
      }
      return m;
    }));

    console.log('[Decoction] 开始煎煮:', prescription.queueNo);
  }, [prescriptions]);

  const completeDecoction = useCallback((prescriptionId: string) => {
    const prescription = prescriptions.find(p => p.id === prescriptionId);
    if (!prescription || !prescription.machineId) return;

    setPrescriptions(prev => prev.map(p => {
      if (p.id === prescriptionId) {
        const nextCompleted = p.completedDecoctions + 1;
        const isAllDone = nextCompleted >= p.totalDecoctions;
        return {
          ...p,
          completedDecoctions: nextCompleted,
          status: isAllDone ? 'done' : 'decocting'
        };
      }
      return p;
    }));

    const nextCompleted = prescription.completedDecoctions + 1;
    const isAllDone = nextCompleted >= prescription.totalDecoctions;

    if (isAllDone) {
      setMachines(prev => prev.map(m => {
        if (m.id === prescription.machineId) {
          return {
            ...m,
            status: 'idle',
            currentQueueNo: null,
            currentPrescriptionId: null,
            completedTasks: m.completedTasks + 1,
            lastUpdateTime: new Date().toISOString()
          };
        }
        return m;
      }));

      const notice: DeliveryNotice = {
        id: generateId(),
        prescriptionId: prescription.id,
        queueNo: prescription.queueNo,
        patientName: prescription.patientName,
        phone: prescription.phone,
        address: prescription.address,
        status: 'pending',
        courier: '',
        courierPhone: '',
        estimatedArrival: '',
        createdAt: new Date().toISOString(),
        deliveredAt: null
      };
      setDeliveryNotices(prev => [notice, ...prev]);
      console.log('[Delivery] 已生成配送通知:', prescription.queueNo);
    }

    console.log('[Decoction] 完成第', nextCompleted, '次煎煮:', prescription.queueNo);
  }, [prescriptions]);

  const transferPrescription = useCallback((prescriptionId: string, targetMachineId: string) => {
    const prescription = prescriptions.find(p => p.id === prescriptionId);
    const targetMachine = machines.find(m => m.id === targetMachineId);

    if (!prescription || !targetMachine || targetMachine.status === 'maintenance') {
      return false;
    }

    const sourceMachineId = prescription.machineId;

    setPrescriptions(prev => prev.map(p => {
      if (p.id === prescriptionId) {
        return { ...p, machineId: targetMachineId, machineName: targetMachine.name };
      }
      return p;
    }));

    setMachines(prev => prev.map(m => {
      if (m.id === sourceMachineId) {
        const wasCurrent = m.currentPrescriptionId === prescriptionId;
        return {
          ...m,
          totalTasks: Math.max(0, m.totalTasks - 1),
          currentQueueNo: wasCurrent ? null : m.currentQueueNo,
          currentPrescriptionId: wasCurrent ? null : m.currentPrescriptionId,
          status: wasCurrent ? 'idle' : m.status
        };
      }
      if (m.id === targetMachineId) {
        return { ...m, totalTasks: m.totalTasks + 1 };
      }
      return m;
    }));

    console.log('[Transfer] 调剂处方', prescription.queueNo, '从', prescription.machineName, '到', targetMachine.name);
    return true;
  }, [prescriptions, machines]);

  const splitHerbBatch = useCallback((batchId: string, prescriptionId: string, quantity: number, decoctionIndex: number, operator: string) => {
    const batch = herbBatches.find(b => b.id === batchId);
    const prescription = prescriptions.find(p => p.id === prescriptionId);

    if (!batch || !prescription || batch.remainingQuantity < quantity) {
      console.error('[Split] 拆分失败：库存不足或批次不存在');
      return false;
    }

    const splitRecord = {
      id: generateId(),
      batchId,
      prescriptionId,
      prescriptionQueueNo: prescription.queueNo,
      quantity,
      decoctionIndex,
      operator,
      createdAt: new Date().toISOString(),
      remark: `第${decoctionIndex}次煎煮`
    };

    const remaining = batch.remainingQuantity - quantity;
    const newStatus: HerbBatch['status'] = remaining <= 0
      ? 'empty'
      : remaining < batch.totalQuantity * 0.1
        ? 'low'
        : batch.status;

    setHerbBatches(prev => prev.map(b => {
      if (b.id === batchId) {
        return {
          ...b,
          remainingQuantity: remaining,
          status: newStatus,
          splitRecords: [...b.splitRecords, splitRecord]
        };
      }
      return b;
    }));

    setOutboundRecords(prev => [{
      id: generateId(),
      batchId,
      batchNo: batch.batchNo,
      herbName: batch.herbName,
      prescriptionId,
      prescriptionQueueNo: prescription.queueNo,
      quantity,
      unit: batch.unit,
      operator,
      createdAt: new Date().toISOString(),
      type: 'split'
    }, ...prev]);

    console.log('[Split] 批次拆分出库:', batch.herbName, quantity + batch.unit, '→ 处方', prescription.queueNo);
    return true;
  }, [herbBatches, prescriptions]);

  const updateMachineStatus = useCallback((machineId: string, status: Machine['status']) => {
    setMachines(prev => prev.map(m => {
      if (m.id === machineId) {
        return {
          ...m,
          status,
          currentQueueNo: status === 'decocting' ? m.currentQueueNo : null,
          currentPrescriptionId: status === 'decocting' ? m.currentPrescriptionId : null,
          lastUpdateTime: new Date().toISOString()
        };
      }
      return m;
    }));
    console.log('[Machine] 状态更新:', machineId, '→', status);
  }, []);

  const completeDelivery = useCallback((noticeId: string) => {
    setDeliveryNotices(prev => prev.map(n => {
      if (n.id === noticeId && n.status === 'pending') {
        return {
          ...n,
          status: 'delivering',
          courier: '系统分配骑手',
          courierPhone: '130****9999',
          estimatedArrival: new Date(Date.now() + 60 * 60 * 1000).toISOString()
        };
      }
      if (n.id === noticeId && n.status === 'delivering') {
        return {
          ...n,
          status: 'delivered',
          deliveredAt: new Date().toISOString()
        };
      }
      return n;
    }));

    const notice = deliveryNotices.find(n => n.id === noticeId);
    if (notice) {
      setPrescriptions(prev => prev.map(p => {
        if (p.id === notice.prescriptionId) {
          return { ...p, status: 'delivering' };
        }
        return p;
      }));
    }
  }, [deliveryNotices]);

  const confirmDelivery = useCallback((noticeId: string) => {
    setDeliveryNotices(prev => prev.map(n => {
      if (n.id === noticeId) {
        return { ...n, status: 'confirmed' };
      }
      return n;
    }));

    const notice = deliveryNotices.find(n => n.id === noticeId);
    if (notice) {
      setPrescriptions(prev => prev.map(p => {
        if (p.id === notice.prescriptionId) {
          return { ...p, status: 'completed' };
        }
        return p;
      }));
    }
    console.log('[Delivery] 客户确认签收:', noticeId);
  }, [deliveryNotices]);

  return (
    <AppContext.Provider value={{
      machines,
      prescriptions,
      herbBatches,
      outboundRecords,
      deliveryNotices,
      queueSequence,
      takeQueueNumber,
      assignPrescriptionToMachine,
      startDecoction,
      completeDecoction,
      transferPrescription,
      splitHerbBatch,
      updateMachineStatus,
      completeDelivery,
      confirmDelivery
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
