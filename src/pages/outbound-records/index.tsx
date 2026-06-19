import React, { useState, useMemo } from 'react';
import { View, Text } from '@tarojs/components';
import { useAppContext } from '@/store/AppContext';
import { formatDate } from '@/utils';
import styles from './index.module.scss';
import classnames from 'classnames';

type FilterType = 'all' | 'split' | 'adjust' | 'return';

const OutboundRecordsPage: React.FC = () => {
  const { outboundRecords } = useAppContext();
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filteredRecords = useMemo(() => {
    if (activeFilter === 'all') return outboundRecords;
    return outboundRecords.filter(r => r.type === activeFilter);
  }, [outboundRecords, activeFilter]);

  const totalRecords = outboundRecords.length;
  const totalQuantity = outboundRecords.reduce((sum, r) => sum + r.quantity, 0);
  const todayRecords = outboundRecords.filter(r => {
    const today = new Date().toDateString();
    return new Date(r.createdAt).toDateString() === today;
  }).length;

  const filterOptions: { key: FilterType; label: string }[] = [
    { key: 'all', label: '全部' },
    { key: 'split', label: '拆分出库' },
    { key: 'adjust', label: '调剂出库' },
    { key: 'return', label: '退库' }
  ];

  const getTypeTagClass = (type: string) => {
    switch (type) {
      case 'split': return styles.typeTagSplit;
      case 'adjust': return styles.typeTagAdjust;
      case 'return': return styles.typeTagReturn;
      default: return styles.typeTagSplit;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'split': return '拆分出库';
      case 'adjust': return '调剂出库';
      case 'return': return '退库';
      default: return '出库';
    }
  };

  return (
    <View className={styles.pageContainer}>
      <View className={styles.headerStats}>
        <View className={styles.statCard}>
          <Text className={styles.statValue}>{totalRecords}</Text>
          <Text className={styles.statLabel}>总记录</Text>
        </View>
        <View className={styles.statCard}>
          <Text className={styles.statValue}>{totalQuantity}g</Text>
          <Text className={styles.statLabel}>出库总量</Text>
        </View>
        <View className={styles.statCard}>
          <Text className={styles.statValue}>{todayRecords}</Text>
          <Text className={styles.statLabel}>今日出库</Text>
        </View>
      </View>

      <View className={styles.filterBar}>
        {filterOptions.map(option => (
          <View
            key={option.key}
            className={classnames(
              styles.filterItem,
              activeFilter === option.key && styles.filterItemActive
            )}
            onClick={() => setActiveFilter(option.key)}
          >
            {option.label}
          </View>
        ))}
      </View>

      {filteredRecords.length > 0 ? (
        filteredRecords.map(record => (
          <View key={record.id} className={styles.recordItem}>
            <View className={styles.recordHeader}>
              <Text className={styles.recordTitle}>
                {record.herbName}
                <Text className={classnames(styles.typeTag, getTypeTagClass(record.type))} style={{ marginLeft: '16rpx' }}>
                  {getTypeLabel(record.type)}
                </Text>
              </Text>
              <Text className={styles.recordQuantity}>-{record.quantity}{record.unit}</Text>
            </View>
            <View className={styles.recordMeta}>
              <View className={styles.metaItem}>
                <Text className={styles.metaLabel}>批次号</Text>
                <Text className={styles.metaValue}>{record.batchNo}</Text>
              </View>
              <View className={styles.metaItem}>
                <Text className={styles.metaLabel}>处方</Text>
                <Text className={styles.metaValue}>{record.prescriptionQueueNo}</Text>
              </View>
              <View className={styles.metaItem}>
                <Text className={styles.metaLabel}>操作人</Text>
                <Text className={styles.metaValue}>{record.operator}</Text>
              </View>
              <View className={styles.metaItem}>
                <Text className={styles.metaLabel}>操作时间</Text>
                <Text className={styles.metaValue}>{formatDate(record.createdAt)}</Text>
              </View>
            </View>
          </View>
        ))
      ) : (
        <View className={styles.emptyState}>
          <Text className={styles.emptyIcon}>📦</Text>
          <Text className={styles.emptyText}>暂无出库记录</Text>
        </View>
      )}
    </View>
  );
};

export default OutboundRecordsPage;
