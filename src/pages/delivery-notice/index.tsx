import React, { useState, useMemo } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useAppContext } from '@/store/AppContext';
import StatusTag from '@/components/StatusTag';
import { formatDate, formatRelativeTime } from '@/utils';
import styles from './index.module.scss';
import classnames from 'classnames';

type FilterType = 'all' | 'pending' | 'delivering' | 'delivered' | 'confirmed';

const DeliveryNoticePage: React.FC = () => {
  const { deliveryNotices, completeDelivery, confirmDelivery } = useAppContext();
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filteredNotices = useMemo(() => {
    if (activeFilter === 'all') return deliveryNotices;
    return deliveryNotices.filter(n => n.status === activeFilter);
  }, [deliveryNotices, activeFilter]);

  const filterOptions: { key: FilterType; label: string }[] = [
    { key: 'all', label: '全部' },
    { key: 'pending', label: '待配送' },
    { key: 'delivering', label: '配送中' },
    { key: 'delivered', label: '已送达' },
    { key: 'confirmed', label: '已签收' }
  ];

  const handleStartDelivery = (id: string) => {
    completeDelivery(id);
    Taro.showToast({ title: '已开始配送', icon: 'success' });
  };

  const handleConfirmArrived = (id: string) => {
    completeDelivery(id);
    Taro.showToast({ title: '已标记送达', icon: 'success' });
  };

  const handleConfirmReceive = (id: string) => {
    confirmDelivery(id);
    Taro.showToast({ title: '签收成功', icon: 'success' });
  };

  return (
    <View className={styles.pageContainer}>
      <View className={styles.filterTabs}>
        {filterOptions.map(option => (
          <View
            key={option.key}
            className={classnames(
              styles.tabItem,
              activeFilter === option.key && styles.tabItemActive
            )}
            onClick={() => setActiveFilter(option.key)}
          >
            <Text
              className={classnames(
                styles.tabText,
                activeFilter === option.key && styles.tabTextActive
              )}
            >
              {option.label}
            </Text>
          </View>
        ))}
      </View>

      {filteredNotices.length > 0 ? (
        filteredNotices.map(notice => (
          <View key={notice.id} className={styles.noticeCard}>
            <View className={styles.noticeHeader}>
              <View>
                <Text className={styles.noticeQueueNo}>{notice.queueNo}</Text>
                <Text className={styles.noticePatient}>{notice.patientName}</Text>
              </View>
              <StatusTag status={notice.status} size="sm" />
            </View>

            <View className={styles.noticeInfo}>
              <View className={styles.infoRow}>
                <Text className={styles.infoLabel}>联系电话</Text>
                <Text className={styles.infoValue}>{notice.phone}</Text>
              </View>
              <View className={styles.infoRow}>
                <Text className={styles.infoLabel}>配送地址</Text>
                <Text className={styles.infoValue}>{notice.address}</Text>
              </View>
              <View className={styles.infoRow}>
                <Text className={styles.infoLabel}>创建时间</Text>
                <Text className={styles.infoValue}>{formatRelativeTime(notice.createdAt)}</Text>
              </View>
            </View>

            {(notice.status === 'delivering' || notice.status === 'delivered' || notice.status === 'confirmed') && notice.courier && (
              <View className={styles.courierInfo}>
                <View className={styles.courierRow}>
                  <Text className={styles.courierLabel}>配送员</Text>
                  <Text className={styles.courierValue}>{notice.courier}</Text>
                </View>
                <View className={styles.courierRow}>
                  <Text className={styles.courierLabel}>联系电话</Text>
                  <Text className={styles.courierValue}>{notice.courierPhone}</Text>
                </View>
                {notice.estimatedArrival && (
                  <View className={styles.courierRow}>
                    <Text className={styles.courierLabel}>预计送达</Text>
                    <Text className={styles.courierValue}>{formatDate(notice.estimatedArrival)}</Text>
                  </View>
                )}
                {notice.deliveredAt && (
                  <View className={styles.courierRow}>
                    <Text className={styles.courierLabel}>送达时间</Text>
                    <Text className={styles.courierValue}>{formatDate(notice.deliveredAt)}</Text>
                  </View>
                )}
              </View>
            )}

            {notice.status === 'pending' && (
              <View className={styles.actionRow}>
                <View className={styles.actionBtn} onClick={() => handleStartDelivery(notice.id)}>
                  <Text className={styles.actionBtnText}>开始配送</Text>
                </View>
              </View>
            )}

            {notice.status === 'delivering' && (
              <View className={styles.actionRow}>
                <View className={styles.actionBtn} onClick={() => handleConfirmArrived(notice.id)}>
                  <Text className={styles.actionBtnText}>确认送达</Text>
                </View>
              </View>
            )}

            {notice.status === 'delivered' && (
              <View className={styles.actionRow}>
                <View className={styles.actionBtn} onClick={() => handleConfirmReceive(notice.id)}>
                  <Text className={styles.actionBtnText}>客户签收</Text>
                </View>
              </View>
            )}
          </View>
        ))
      ) : (
        <View className={styles.emptyState}>
          <Text className={styles.emptyIcon}>🚚</Text>
          <Text className={styles.emptyText}>暂无配送通知</Text>
        </View>
      )}
    </View>
  );
};

export default DeliveryNoticePage;
