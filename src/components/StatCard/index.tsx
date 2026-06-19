import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import type { StatCardData } from '@/types';

interface StatCardProps {
  data: StatCardData;
}

const StatCard: React.FC<StatCardProps> = ({ data }) => {
  return (
    <View className={styles.statCard}>
      <View className={styles.statValue} style={{ color: data.color }}>
        <Text className={styles.valueNumber}>{data.value}</Text>
        {data.unit && <Text className={styles.valueUnit}>{data.unit}</Text>}
      </View>
      <Text className={styles.statLabel}>{data.label}</Text>
      {data.trend !== undefined && (
        <View className={styles.statTrend}>
          <Text className={data.trend > 0 ? styles.trendUp : styles.trendDown}>
            {data.trend > 0 ? '↑' : '↓'} {Math.abs(data.trend)}%
          </Text>
        </View>
      )}
    </View>
  );
};

export default StatCard;
