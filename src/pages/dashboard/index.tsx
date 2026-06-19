import React from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useAppContext } from '@/store/AppContext';
import StatCard from '@/components/StatCard';
import MachineCard from '@/components/MachineCard';
import QueueItem from '@/components/QueueItem';
import SectionHeader from '@/components/SectionHeader';
import { mockDashboardStats } from '@/data/mockData';
import styles from './index.module.scss';

const DashboardPage: React.FC = () => {
  const { machines, prescriptions, startDecoction, completeDecoction } = useAppContext();

  const activePrescriptions = prescriptions.filter(p =>
    p.status === 'queued' || p.status === 'decocting' || p.status === 'waiting'
  ).slice(0, 5);

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'takeNumber':
        Taro.switchTab({ url: '/pages/queue/index' });
        break;
      case 'callNumber':
        Taro.switchTab({ url: '/pages/queue/index' });
        break;
      case 'splitHerb':
        Taro.switchTab({ url: '/pages/herbs/index' });
        break;
      case 'delivery':
        Taro.navigateTo({ url: '/pages/delivery-notice/index' });
        break;
    }
  };

  const handlePrescriptionClick = (id: string) => {
    Taro.navigateTo({ url: `/pages/prescription-detail/index?id=${id}` });
  };

  return (
    <View className={styles.pageContainer}>
      <View className={styles.headerSection}>
        <Text className={styles.headerTitle}>中药代煎配送</Text>
        <Text className={styles.headerSubtitle}>智能叫号 · 负载均衡 · 批次追踪</Text>
      </View>

      <View className={styles.statsGrid}>
        {mockDashboardStats.map((stat, index) => (
          <StatCard key={index} data={stat} />
        ))}
      </View>

      <View className={styles.section}>
        <SectionHeader title="快捷操作" />
        <View className={styles.quickActions}>
          <View className={styles.quickActionItem} onClick={() => handleQuickAction('takeNumber')}>
            <View className={styles.quickActionIcon}>
              <Text className={styles.quickActionText}>📋</Text>
            </View>
            <Text className={styles.quickActionLabel}>取号</Text>
          </View>
          <View className={styles.quickActionItem} onClick={() => handleQuickAction('callNumber')}>
            <View className={styles.quickActionIcon}>
              <Text className={styles.quickActionText}>🔔</Text>
            </View>
            <Text className={styles.quickActionLabel}>叫号</Text>
          </View>
          <View className={styles.quickActionItem} onClick={() => handleQuickAction('splitHerb')}>
            <View className={styles.quickActionIcon}>
              <Text className={styles.quickActionText}>🌿</Text>
            </View>
            <Text className={styles.quickActionLabel}>拆分</Text>
          </View>
          <View className={styles.quickActionItem} onClick={() => handleQuickAction('delivery')}>
            <View className={styles.quickActionIcon}>
              <Text className={styles.quickActionText}>🚚</Text>
            </View>
            <Text className={styles.quickActionLabel}>配送</Text>
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <SectionHeader title="煎药机状态" extra="查看全部" onClickExtra={() => Taro.switchTab({ url: '/pages/queue/index' })} />
        <ScrollView scrollX className={styles.machineScroll}>
          {machines.map(machine => (
            <View key={machine.id} className={styles.machineCardWrapper}>
              <MachineCard machine={machine} />
            </View>
          ))}
        </ScrollView>
      </View>

      <View className={styles.section}>
        <SectionHeader title="实时队列" extra="更多" onClickExtra={() => Taro.switchTab({ url: '/pages/queue/index' })} />
        <View className={styles.queuePreviewList}>
          {activePrescriptions.length > 0 ? (
            activePrescriptions.map(prescription => (
              <QueueItem
                key={prescription.id}
                prescription={prescription}
                showActions={prescription.status === 'queued' || prescription.status === 'waiting'}
                onClick={() => handlePrescriptionClick(prescription.id)}
                onCall={() => startDecoction(prescription.id)}
              />
            ))
          ) : (
            <View className={styles.emptyState}>
              <Text className={styles.emptyText}>暂无排队中的处方</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

export default DashboardPage;
