import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import StatusTag from '@/components/StatusTag';
import type { HerbBatch } from '@/types';
import { calculateProgress, calculateRemainingDays } from '@/utils';

interface HerbBatchCardProps {
  batch: HerbBatch;
  onClick?: () => void;
}

const HerbBatchCard: React.FC<HerbBatchCardProps> = ({ batch, onClick }) => {
  const remainingPercent = calculateProgress(batch.remainingQuantity, batch.totalQuantity);
  const remainingDays = calculateRemainingDays(batch.expiryDate);

  return (
    <View className={styles.batchCard} onClick={onClick}>
      <View className={styles.cardHeader}>
        <View className={styles.herbInfo}>
          <Text className={styles.herbName}>{batch.herbName}</Text>
          <Text className={styles.batchNo}>{batch.batchNo}</Text>
        </View>
        <StatusTag status={batch.status} />
      </View>

      <View className={styles.stockSection}>
        <View className={styles.stockInfo}>
          <Text className={styles.stockLabel}>剩余库存</Text>
          <Text className={styles.stockValue}>
            {batch.remainingQuantity}
            <Text className={styles.stockUnit}>{batch.unit}</Text>
          </Text>
        </View>
        <View className={styles.stockTotal}>
          <Text className={styles.totalText}>
            / {batch.totalQuantity}{batch.unit}
          </Text>
        </View>
      </View>

      <View className={styles.progressBar}>
        <View
          className={styles.progressFill} style={{ width: `${remainingPercent}%` }} />
      </View>

      <View className={styles.cardFooter}>
        <View className={styles.footerItem}>
          <Text className={styles.footerLabel}>供应商</Text>
          <Text className={styles.footerValue}>{batch.supplier}</Text>
        </View>
        <View className={styles.footerItem}>
          <Text className={styles.footerLabel}>有效期</Text>
          <Text
            className={[styles.footerValue, remainingDays < 180 ? styles.warningText : ''].join(' ')}
          >
            {remainingDays > 0 ? `剩${remainingDays}天` : '已过期'}
          </Text>
        </View>
      </View>

      {batch.splitRecords.length > 0 && (
        <View className={styles.splitInfo}>
          <Text className={styles.splitText}>
            已拆分 {batch.splitRecords.length} 次
          </Text>
        </View>
      )}
    </View>
  );
};

export default HerbBatchCard;
