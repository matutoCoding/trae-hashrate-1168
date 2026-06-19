import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import StatusTag from '@/components/StatusTag';
import type { Prescription } from '@/types';
import { formatTime, calculateProgress } from '@/utils';

interface QueueItemProps {
  prescription: Prescription;
  onClick?: () => void;
  showActions?: boolean;
  onCall?: () => void;
  onTransfer?: () => void;
}

const QueueItem: React.FC<QueueItemProps> = ({
  prescription,
  onClick,
  showActions = false,
  onCall,
  onTransfer
}) => {
  const progress = calculateProgress(prescription.completedDecoctions, prescription.totalDecoctions);

  return (
    <View className={styles.queueItem} onClick={onClick}>
      <View className={styles.queueHeader}>
        <View className={styles.queueNoSection}>
          <Text className={styles.queueNo}>{prescription.queueNo}</Text>
          <Text className={styles.patientName}>{prescription.patientName}</Text>
        </View>
        <StatusTag status={prescription.status} />
      </View>

      <View className={styles.queueInfo}>
        {prescription.machineName && (
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>煎药机</Text>
            <Text className={styles.infoValue}>{prescription.machineName}</Text>
          </View>
        )}
        <View className={styles.infoItem}>
          <Text className={styles.infoLabel}>药材</Text>
          <Text className={styles.infoValue}>{prescription.herbs.length}味</Text>
        </View>
        <View className={styles.infoItem}>
          <Text className={styles.infoLabel}>取号</Text>
          <Text className={styles.infoValue}>{formatTime(prescription.createdAt)}</Text>
        </View>
      </View>

      {prescription.status === 'decocting' && (
        <View className={styles.progressSection}>
          <View className={styles.progressHeader}>
            <Text className={styles.progressLabel}>
              煎煮进度 {prescription.completedDecoctions}/{prescription.totalDecoctions} 次
            </Text>
            <Text className={styles.progressPercent}>{progress}%</Text>
          </View>
          <View className={styles.progressBar}>
            <View
              className={styles.progressFill} style={{ width: `${progress}%` }} />
          </View>
        </View>
      )}

      {showActions && (prescription.status === 'queued' || prescription.status === 'waiting') && (
        <View className={styles.actionSection}>
          <View className={styles.actionBtn} onClick={(e) => { e.stopPropagation(); onCall?.(); }}>
            <Text className={styles.actionBtnText}>叫号</Text>
          </View>
          <View
            className={[styles.actionBtn, styles.actionBtnSecondary].join(' ')}
            onClick={(e) => { e.stopPropagation(); onTransfer?.(); }}
          >
            <Text className={[styles.actionBtnText, styles.actionBtnTextSecondary].join(' ')}>调剂</Text>
          </View>
        </View>
      )}

      {prescription.remark && (
        <View className={styles.remarkSection}>
          <Text className={styles.remarkText}>备注：{prescription.remark}</Text>
        </View>
      )}
    </View>
  );
};

export default QueueItem;
