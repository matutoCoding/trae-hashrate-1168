import React from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useAppContext } from '@/store/AppContext';
import { formatRelativeTime } from '@/utils';
import styles from './index.module.scss';

const MinePage: React.FC = () => {
  const { prescriptions, deliveryNotices, herbBatches } = useAppContext();

  const todayCompleted = prescriptions.filter(p => p.status === 'completed' || p.status === 'done').length;
  const pendingDelivery = deliveryNotices.filter(n => n.status === 'pending' || n.status === 'delivering').length;
  const alertCount = herbBatches.filter(b => b.status === 'low' || b.status === 'expiring').length;

  const notices = deliveryNotices
    .filter(n => n.status !== 'confirmed')
    .slice(0, 3);

  const menuItems = [
    { icon: '📋', title: '配送通知', desc: `${pendingDelivery}条待处理`, path: '/pages/delivery-notice/index' },
    { icon: '📦', title: '出库记录', desc: '查看所有出库流水', path: '/pages/outbound-records/index' },
    { icon: '📊', title: '统计报表', desc: '煎药数据统计分析', path: '' },
    { icon: '⚙️', title: '系统设置', desc: '煎药机、参数配置', path: '' },
    { icon: '📖', title: '操作手册', desc: '使用帮助文档', path: '' },
    { icon: 'ℹ️', title: '关于系统', desc: '版本 v1.0.0', path: '' }
  ];

  const handleMenuClick = (path: string) => {
    if (path) {
      Taro.navigateTo({ url: path });
    } else {
      Taro.showToast({ title: '功能开发中', icon: 'none' });
    }
  };

  return (
    <View className={styles.pageContainer}>
      <View className={styles.profileSection}>
        <View className={styles.profileCard}>
          <View className={styles.avatar}>
            <Text className={styles.avatarText}>药</Text>
          </View>
          <View className={styles.profileInfo}>
            <Text className={styles.userName}>中药代煎管理员</Text>
            <Text className={styles.userRole}>主管药师 · 煎药配送中心</Text>
          </View>
        </View>
        <View className={styles.statsRow}>
          <View className={styles.statCol}>
            <Text className={styles.statNum}>{todayCompleted}</Text>
            <Text className={styles.statLabel}>今日完成</Text>
          </View>
          <View className={styles.statCol}>
            <Text className={styles.statNum}>{pendingDelivery}</Text>
            <Text className={styles.statLabel}>待配送</Text>
          </View>
          <View className={styles.statCol}>
            <Text className={styles.statNum}>{alertCount}</Text>
            <Text className={styles.statLabel}>库存预警</Text>
          </View>
        </View>
      </View>

      <View className={styles.noticeSection}>
        <View className={styles.noticeCard}>
          <View className={styles.noticeHeader}>
            <View className={styles.noticeTitle}>
              <Text>配送待办</Text>
              {pendingDelivery > 0 && (
                <Text className={styles.noticeBadge}>{pendingDelivery}</Text>
              )}
            </View>
            <Text
              style={{ fontSize: '24rpx', color: '#2D8B56' }}
              onClick={() => Taro.navigateTo({ url: '/pages/delivery-notice/index' })}
            >
              全部 →
            </Text>
          </View>
          {notices.length > 0 ? (
            notices.map(notice => (
              <View key={notice.id} className={styles.noticeItem}>
                <View className={styles.noticeContent}>
                  <Text className={styles.noticeText}>
                    {notice.queueNo} - {notice.patientName} 的药{' '}
                    {notice.status === 'pending' ? '待配送' : notice.status === 'delivering' ? '配送中' : '已送达'}
                  </Text>
                  <Text className={styles.noticeTime}>{formatRelativeTime(notice.createdAt)}</Text>
                </View>
                <Text
                  className={styles.noticeAction}
                  onClick={() => Taro.navigateTo({ url: `/pages/delivery-notice/index` })}
                >
                  处理
                </Text>
              </View>
            ))
          ) : (
            <Text style={{ fontSize: '26rpx', color: '#86909C', padding: '16rpx 0' }}>暂无待处理配送</Text>
          )}
        </View>
      </View>

      <View className={styles.menuSection}>
        <View className={styles.menuGroup}>
          {menuItems.slice(0, 3).map(item => (
            <View key={item.title} className={styles.menuItem} onClick={() => handleMenuClick(item.path)}>
              <View className={styles.menuIcon}>
                <Text className={styles.menuIconText}>{item.icon}</Text>
              </View>
              <View className={styles.menuContent}>
                <Text className={styles.menuTitle}>{item.title}</Text>
                <Text className={styles.menuDesc}>{item.desc}</Text>
              </View>
              <Text className={styles.menuArrow}>›</Text>
            </View>
          ))}
        </View>
        <View className={styles.menuGroup}>
          {menuItems.slice(3).map(item => (
            <View key={item.title} className={styles.menuItem} onClick={() => handleMenuClick(item.path)}>
              <View className={styles.menuIcon}>
                <Text className={styles.menuIconText}>{item.icon}</Text>
              </View>
              <View className={styles.menuContent}>
                <Text className={styles.menuTitle}>{item.title}</Text>
                <Text className={styles.menuDesc}>{item.desc}</Text>
              </View>
              <Text className={styles.menuArrow}>›</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default MinePage;
