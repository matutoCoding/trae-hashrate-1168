import React, { useState } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useAppContext } from '@/store/AppContext';
import MachineCard from '@/components/MachineCard';
import QueueItem from '@/components/QueueItem';
import SectionHeader from '@/components/SectionHeader';
import { findLeastLoadedMachine } from '@/utils/loadBalancer';
import styles from './index.module.scss';
import classnames from 'classnames';

type TabType = 'machines' | 'waiting' | 'decocting';

const QueuePage: React.FC = () => {
  const {
    machines,
    prescriptions,
    assignPrescriptionToMachine,
    startDecoction,
    completeDecoction,
    transferPrescription,
    takeQueueNumber
  } = useAppContext();

  const [activeTab, setActiveTab] = useState<TabType>('machines');
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [selectedPrescriptionId, setSelectedPrescriptionId] = useState<string | null>(null);

  const waitingList = prescriptions.filter(p => p.status === 'queued' || p.status === 'waiting');
  const decoctingList = prescriptions.filter(p => p.status === 'decocting');

  const leastLoadedMachine = findLeastLoadedMachine(machines);

  const handleCallNumber = (prescriptionId: string) => {
    const assigned = assignPrescriptionToMachine(prescriptionId);
    if (assigned) {
      startDecoction(prescriptionId);
      Taro.showToast({ title: '叫号成功', icon: 'success' });
    } else {
      Taro.showToast({ title: '暂无可用机器', icon: 'none' });
    }
  };

  const handleTransfer = (prescriptionId: string) => {
    setSelectedPrescriptionId(prescriptionId);
    setShowTransferModal(true);
  };

  const handleConfirmTransfer = (machineId: string) => {
    if (selectedPrescriptionId) {
      const success = transferPrescription(selectedPrescriptionId, machineId);
      if (success) {
        Taro.showToast({ title: '调剂成功', icon: 'success' });
      } else {
        Taro.showToast({ title: '调剂失败', icon: 'none' });
      }
    }
    setShowTransferModal(false);
    setSelectedPrescriptionId(null);
  };

  const handleAutoBalance = () => {
    if (leastLoadedMachine) {
      const unassigned = prescriptions.find(p => !p.machineId && (p.status === 'queued' || p.status === 'waiting'));
      if (unassigned) {
        handleCallNumber(unassigned.id);
      } else {
        Taro.showToast({ title: '所有处方已分配', icon: 'none' });
      }
    } else {
      Taro.showToast({ title: '暂无可用机器', icon: 'none' });
    }
  };

  const handleQuickTakeNumber = () => {
    takeQueueNumber({
      patientName: '新患者',
      herbs: [{ herbId: 'demo', herbName: '示例药材', batchId: 'demo', batchNo: 'DEMO001', dosage: 10, unit: 'g' }],
      totalDecoctions: 2,
      estimatedTime: 80,
      phone: '138****0000',
      address: '默认地址',
      remark: ''
    });
    Taro.showToast({ title: '取号成功', icon: 'success' });
  };

  const handlePrescriptionClick = (id: string) => {
    Taro.navigateTo({ url: `/pages/prescription-detail/index?id=${id}` });
  };

  const availableMachines = machines.filter(m => m.status !== 'maintenance');

  return (
    <View className={styles.pageContainer}>
      <View className={styles.headerSection}>
        <Text className={styles.headerTitle}>叫号中心</Text>
        <View className={styles.headerStats}>
          <View className={styles.statItem}>
            <Text className={styles.statLabel}>等待中</Text>
            <Text className={styles.statValue}>{waitingList.length}</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statLabel}>煎煮中</Text>
            <Text className={styles.statValue}>{decoctingList.length}</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statLabel}>空闲机器</Text>
            <Text className={styles.statValue}>{machines.filter(m => m.status === 'idle').length}</Text>
          </View>
        </View>
      </View>

      <View className={styles.tabs}>
        <View
          className={classnames(styles.tabItem, activeTab === 'machines' && styles.tabItemActive)}
          onClick={() => setActiveTab('machines')}
        >
          <Text className={classnames(styles.tabText, activeTab === 'machines' && styles.tabTextActive)}>
            煎药机
          </Text>
        </View>
        <View
          className={classnames(styles.tabItem, activeTab === 'waiting' && styles.tabItemActive)}
          onClick={() => setActiveTab('waiting')}
        >
          <Text className={classnames(styles.tabText, activeTab === 'waiting' && styles.tabTextActive)}>
            等待队列 ({waitingList.length})
          </Text>
        </View>
        <View
          className={classnames(styles.tabItem, activeTab === 'decocting' && styles.tabItemActive)}
          onClick={() => setActiveTab('decocting')}
        >
          <Text className={classnames(styles.tabText, activeTab === 'decocting' && styles.tabTextActive)}>
            煎煮中 ({decoctingList.length})
          </Text>
        </View>
      </View>

      <ScrollView scrollY className={styles.listPadding}>
        {activeTab === 'machines' && (
          <View className={styles.section}>
            <SectionHeader
              title="煎药机列表"
              extra={leastLoadedMachine ? `推荐：${leastLoadedMachine.name}` : '全部忙碌'}
            />
            <View className={styles.machinesGrid}>
              {machines.map(machine => (
                <MachineCard key={machine.id} machine={machine} />
              ))}
            </View>
          </View>
        )}

        {activeTab === 'waiting' && (
          <View className={styles.section}>
            <SectionHeader title="等待队列" />
            {waitingList.length > 0 ? (
              waitingList.map(prescription => (
                <QueueItem
                  key={prescription.id}
                  prescription={prescription}
                  showActions
                  onClick={() => handlePrescriptionClick(prescription.id)}
                  onCall={() => handleCallNumber(prescription.id)}
                  onTransfer={() => handleTransfer(prescription.id)}
                />
              ))
            ) : (
              <View style={{ padding: '48rpx 0', textAlign: 'center' }}>
                <Text style={{ fontSize: '28rpx', color: '#86909C' }}>暂无等待中的处方</Text>
              </View>
            )}
          </View>
        )}

        {activeTab === 'decocting' && (
          <View className={styles.section}>
            <SectionHeader title="煎煮中" />
            {decoctingList.length > 0 ? (
              decoctingList.map(prescription => (
                <QueueItem
                  key={prescription.id}
                  prescription={prescription}
                  onClick={() => handlePrescriptionClick(prescription.id)}
                />
              ))
            ) : (
              <View style={{ padding: '48rpx 0', textAlign: 'center' }}>
                <Text style={{ fontSize: '28rpx', color: '#86909C' }}>暂无煎煮中的处方</Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>

      <View className={styles.actionBar}>
        <View
          className={classnames(styles.actionBtn, styles.actionBtnSecondary)}
          onClick={handleAutoBalance}
        >
          <Text className={classnames(styles.actionBtnText, styles.actionBtnTextSecondary)}>
            智能分配
          </Text>
        </View>
        <View className={styles.actionBtn} onClick={handleQuickTakeNumber}>
          <Text className={styles.actionBtnText}>快速取号</Text>
        </View>
      </View>

      {showTransferModal && (
        <View className={styles.modalOverlay} onClick={() => setShowTransferModal(false)}>
          <View className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <Text className={styles.modalTitle}>选择调剂目标机器</Text>
            <ScrollView scrollY style={{ maxHeight: '500rpx' }}>
              {availableMachines.map(machine => (
                <View key={machine.id} style={{ marginBottom: '16rpx' }}>
                  <MachineCard machine={machine} onClick={() => handleConfirmTransfer(machine.id)} />
                </View>
              ))}
            </ScrollView>
            <View className={styles.modalActions}>
              <View
                className={classnames(styles.modalBtn, styles.modalBtnCancel)}
                onClick={() => setShowTransferModal(false)}
              >
                <Text className={styles.modalBtnText}>取消</Text>
              </View>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default QueuePage;
