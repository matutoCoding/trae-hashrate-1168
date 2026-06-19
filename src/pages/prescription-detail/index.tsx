import React, { useMemo } from 'react';
import { View, Text } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import { useAppContext } from '@/store/AppContext';
import StatusTag from '@/components/StatusTag';
import { getStatusText, calculateProgress, formatDate } from '@/utils';
import styles from './index.module.scss';
import classnames from 'classnames';

const PrescriptionDetailPage: React.FC = () => {
  const router = useRouter();
  const { prescriptions, startDecoction, completeDecoction } = useAppContext();
  const id = router.params.id;

  const prescription = useMemo(() => prescriptions.find(p => p.id === id), [prescriptions, id]);

  if (!prescription) {
    return (
      <View className={styles.pageContainer}>
        <Text>处方不存在</Text>
      </View>
    );
  }

  const progress = calculateProgress(prescription.completedDecoctions, prescription.totalDecoctions);

  const timeline = [
    { title: '取号成功', time: prescription.createdAt, active: true },
    { title: prescription.startedAt ? '开始煎煮' : '等待叫号', time: prescription.startedAt || '待开始', active: !!prescription.startedAt },
    { title: '煎煮完成', time: prescription.status === 'done' || prescription.status === 'delivering' || prescription.status === 'completed' ? '已完成' : '进行中', active: prescription.status === 'done' || prescription.status === 'delivering' || prescription.status === 'completed' },
    { title: '配送签收', time: prescription.status === 'completed' ? '已签收' : '待配送', active: prescription.status === 'completed' }
  ];

  return (
    <View className={styles.pageContainer}>
      <View className={styles.heroCard}>
        <Text className={styles.queueNo}>{prescription.queueNo}</Text>
        <View className={styles.patientRow}>
          <Text className={styles.patientName}>{prescription.patientName}</Text>
          <View className={styles.statusBadge}>
            <StatusTag status={prescription.status} size="sm" />
          </View>
        </View>
        <View className={styles.infoGrid}>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>煎药机</Text>
            <Text className={styles.infoValue}>{prescription.machineName || '待分配'}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>药材</Text>
            <Text className={styles.infoValue}>{prescription.herbs.length}味</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>预计时长</Text>
            <Text className={styles.infoValue}>{prescription.estimatedTime}分钟</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>联系电话</Text>
            <Text className={styles.infoValue}>{prescription.phone}</Text>
          </View>
        </View>
      </View>

      <View className={styles.card}>
        <View className={styles.cardTitle}>
          <View className={styles.cardTitleBar} />
          <Text>煎煮进度</Text>
        </View>
        <View className={styles.progressSection}>
          <View className={styles.progressHeader}>
            <Text className={styles.progressLabel}>
              第 {prescription.completedDecoctions} / {prescription.totalDecoctions} 次煎煮
            </Text>
            <Text className={styles.progressPercent}>{progress}%</Text>
          </View>
          <View className={styles.progressBar}>
            <View className={styles.progressFill} style={{ width: `${progress}%` }} />
          </View>
        </View>
      </View>

      <View className={styles.card}>
        <View className={styles.cardTitle}>
          <View className={styles.cardTitleBar} />
          <Text>药材明细 ({prescription.herbs.length}味)</Text>
        </View>
        {prescription.herbs.map((herb, index) => (
          <View key={index} className={styles.herbItem}>
            <View className={styles.herbInfo}>
              <Text className={styles.herbName}>{herb.herbName}</Text>
              <Text className={styles.herbBatch}>批次：{herb.batchNo}</Text>
            </View>
            <Text className={styles.herbDosage}>{herb.dosage}{herb.unit}</Text>
          </View>
        ))}
      </View>

      <View className={styles.card}>
        <View className={styles.cardTitle}>
          <View className={styles.cardTitleBar} />
          <Text>状态流转</Text>
        </View>
        <View className={styles.timeline}>
          {timeline.map((item, index) => (
            <View key={index} className={styles.timelineItem}>
              <View
                className={classnames(
                  styles.timelineDot,
                  !item.active && styles.timelineDotInactive
                )}
              />
              <View className={styles.timelineContent}>
                <Text className={styles.timelineTitle}>{item.title}</Text>
                <Text className={styles.timelineTime}>{item.time}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {prescription.address && (
        <View className={styles.card}>
          <View className={styles.cardTitle}>
            <View className={styles.cardTitleBar} />
            <Text>配送信息</Text>
          </View>
          <View style={{ display: 'flex', flexDirection: 'column', gap: '8rpx' }}>
            <Text style={{ fontSize: '28rpx', color: '#1D2129' }}>配送地址：{prescription.address}</Text>
            {prescription.remark && (
              <Text style={{ fontSize: '24rpx', color: '#FF7D00' }}>备注：{prescription.remark}</Text>
            )}
          </View>
        </View>
      )}

      <View className={styles.actionBar}>
        {(prescription.status === 'queued' || prescription.status === 'waiting') && (
          <View
            className={styles.actionBtn}
            onClick={() => { startDecoction(prescription.id); Taro.showToast({ title: '开始煎煮', icon: 'success' }); }}
          >
            <Text className={styles.actionBtnText}>开始煎煮</Text>
          </View>
        )}
        {prescription.status === 'decocting' && (
          <View
            className={styles.actionBtn}
            onClick={() => { completeDecoction(prescription.id); Taro.showToast({ title: '完成本次煎煮', icon: 'success' }); }}
          >
            <Text className={styles.actionBtnText}>完成本次煎煮</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default PrescriptionDetailPage;
