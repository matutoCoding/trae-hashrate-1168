import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import StatusTag from '@/components/StatusTag';
import { getStatusColor } from '@/utils';
import type { Machine } from '@/types';
import classnames from 'classnames';

interface MachineCardProps {
  machine: Machine;
  onClick?: () => void;
  selected?: boolean;
}

const MachineCard: React.FC<MachineCardProps> = ({ machine, onClick, selected }) => {
  const pendingTasks = machine.totalTasks - machine.completedTasks;
  const progress = machine.totalTasks > 0
    ? Math.round((machine.completedTasks / machine.totalTasks) * 100)
    : 0;
  const statusColor = getStatusColor(machine.status);

  return (
    <View
      className={classnames(styles.machineCard, selected && styles.selected)}
      onClick={onClick}
    >
      <View className={styles.cardHeader}>
        <View className={styles.machineInfo}>
          <Text className={styles.machineName}>{machine.name}</Text>
          <Text className={styles.windowNo}>窗口 {machine.windowNo}</Text>
        </View>
        <StatusTag status={machine.status} />
      </View>

      <View className={styles.currentTask}>
        {machine.currentQueueNo ? (
          <View className={styles.queueInfo}>
            <Text className={styles.queueLabel}>当前叫号</Text>
            <Text className={styles.queueNo} style={{ color: statusColor }}>
              {machine.currentQueueNo}
            </Text>
          </View>
        ) : (
          <Text className={styles.noTask}>暂无任务</Text>
        )}
      </View>

      <View className={styles.progressSection}>
        <View className={styles.progressHeader}>
          <Text className={styles.progressLabel}>任务进度</Text>
          <Text className={styles.progressText}>
            {machine.completedTasks}/{machine.totalTasks}
          </Text>
        </View>
        <View className={styles.progressBar}>
          <View
            className={styles.progressFill}
            style={{ width: `${progress}%`, backgroundColor: statusColor }}
          />
        </View>
      </View>

      <View className={styles.cardFooter}>
        <View className={styles.footerItem}>
          <Text className={styles.footerLabel}>排队</Text>
          <Text className={styles.footerValue}>{pendingTasks}</Text>
        </View>
        <View className={styles.footerItem}>
          <Text className={styles.footerLabel}>预计等待</Text>
          <Text className={styles.footerValue}>
            {machine.estimatedWaitTime > 0 ? `${machine.estimatedWaitTime}分钟` : '0分钟'}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default MachineCard;
