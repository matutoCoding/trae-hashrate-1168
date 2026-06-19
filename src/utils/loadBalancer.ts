import type { Machine, Prescription } from '@/types';

export const calculateLoadFactor = (machine: Machine): number => {
  if (machine.status === 'maintenance' || machine.status === 'cleaning') {
    return Infinity;
  }
  const pendingRatio = (machine.totalTasks - machine.completedTasks) / Math.max(machine.totalTasks, 1);
  const statusWeight = machine.status === 'decocting' ? 0.5 : 0;
  const waitWeight = machine.estimatedWaitTime / 60;
  return pendingRatio + statusWeight + waitWeight * 0.1;
};

export const findLeastLoadedMachine = (machines: Machine[]): Machine | null => {
  const availableMachines = machines.filter(
    m => m.status !== 'maintenance'
  );
  if (availableMachines.length === 0) return null;

  return availableMachines.reduce((least, current) => {
    const leastLoad = calculateLoadFactor(least);
    const currentLoad = calculateLoadFactor(current);
    return currentLoad < leastLoad ? current : least;
  });
};

export const rebalancePrescription = (
  prescription: Prescription,
  machines: Machine[],
  targetMachineId?: string
): Machine | null => {
  if (targetMachineId) {
    const target = machines.find(m => m.id === targetMachineId && m.status !== 'maintenance');
    return target || null;
  }
  return findLeastLoadedMachine(machines);
};

export const getMachineWorkloadLevel = (loadFactor: number): 'low' | 'medium' | 'high' => {
  if (loadFactor < 0.5) return 'low';
  if (loadFactor < 1.0) return 'medium';
  return 'high';
};

export const formatWaitTime = (minutes: number): string => {
  if (minutes < 60) return `${minutes}分钟`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}小时${mins}分钟` : `${hours}小时`;
};
