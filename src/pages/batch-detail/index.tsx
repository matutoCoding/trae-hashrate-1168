import React, { useMemo, useState } from 'react';
import { View, Text, Input } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import { useAppContext } from '@/store/AppContext';
import { calculateProgress, formatDate } from '@/utils';
import StatusTag from '@/components/StatusTag';
import styles from './index.module.scss';
import classnames from 'classnames';

const BatchDetailPage: React.FC = () => {
  const router = useRouter();
  const { herbBatches, prescriptions, splitHerbBatch } = useAppContext();
  const id = router.params.id;

  const [showSplitModal, setShowSplitModal] = useState(false);
  const [splitQuantity, setSplitQuantity] = useState('');
  const [splitPrescriptionId, setSplitPrescriptionId] = useState('');
  const [decoctionIndex, setDecoctionIndex] = useState('1');

  const batch = useMemo(() => herbBatches.find(b => b.id === id), [herbBatches, id]);

  if (!batch) {
    return (
      <View className={styles.pageContainer}>
        <Text>批次不存在</Text>
      </View>
    );
  }

  const progress = calculateProgress(batch.remainingQuantity, batch.totalQuantity);

  const handleConfirmSplit = () => {
    if (!splitQuantity || !splitPrescriptionId) {
      Taro.showToast({ title: '请填写完整信息', icon: 'none' });
      return;
    }
    const prescription = prescriptions.find(p => p.queueNo === splitPrescriptionId || p.id === splitPrescriptionId);
    if (!prescription) {
      Taro.showToast({ title: '处方不存在', icon: 'none' });
      return;
    }
    const success = splitHerbBatch(
      batch.id,
      prescription.id,
      Number(splitQuantity),
      Number(decoctionIndex) || 1,
      '当前用户'
    );
    if (success) {
      Taro.showToast({ title: '拆分出库成功', icon: 'success' });
      setShowSplitModal(false);
      setSplitQuantity('');
      setSplitPrescriptionId('');
    } else {
      Taro.showToast({ title: '库存不足', icon: 'none' });
    }
  };

  return (
    <View className={styles.pageContainer}>
      <View className={styles.heroCard}>
        <Text className={styles.herbName}>{batch.herbName}</Text>
        <Text className={styles.batchNo}>批次号：{batch.batchNo}</Text>
        <View className={styles.stockRow}>
          <View>
            <Text className={styles.stockValue}>{batch.remainingQuantity}</Text>
            <Text className={styles.stockUnit}>{batch.unit}</Text>
          </View>
          <View style={{ display: 'flex', alignItems: 'center', gap: '16rpx' }}>
            <StatusTag status={batch.status} size="sm" />
          </View>
        </View>
        <Text className={styles.stockTotal}>总库存 {batch.totalQuantity}{batch.unit}</Text>
        <View className={styles.progressBar}>
          <View className={styles.progressFill} style={{ width: `${progress}%` }} />
        </View>
      </View>

      <View className={styles.card}>
        <View className={styles.cardTitle}>
          <View className={styles.cardTitleBar} />
          <Text>批次信息</Text>
        </View>
        <View className={styles.infoGrid}>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>供应商</Text>
            <Text className={styles.infoValue}>{batch.supplier}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>已拆分次数</Text>
            <Text className={styles.infoValue}>{batch.splitRecords.length}次</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>生产日期</Text>
            <Text className={styles.infoValue}>{batch.productionDate}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>有效期至</Text>
            <Text className={styles.infoValue}>{batch.expiryDate}</Text>
          </View>
        </View>
      </View>

      <View className={styles.card}>
        <View className={styles.cardTitle}>
          <View className={styles.cardTitleBar} />
          <Text>拆分记录 ({batch.splitRecords.length})</Text>
        </View>
        {batch.splitRecords.length > 0 ? (
          batch.splitRecords.map((record, index) => (
            <View key={index} className={styles.splitItem}>
              <View className={styles.splitHeader}>
                <Text className={styles.splitPrescription}>
                  {record.prescriptionQueueNo} - {record.remark}
                </Text>
                <Text className={styles.splitQuantity}>-{record.quantity}{batch.unit}</Text>
              </View>
              <View className={styles.splitMeta}>
                <Text className={styles.splitMetaText}>操作人：{record.operator}</Text>
                <Text className={styles.splitMetaText}>{formatDate(record.createdAt)}</Text>
              </View>
            </View>
          ))
        ) : (
          <Text style={{ fontSize: '26rpx', color: '#86909C', padding: '16rpx 0' }}>
            暂无拆分记录
          </Text>
        )}
      </View>

      {batch.status !== 'empty' && (
        <View className={styles.actionBar}>
          <View className={styles.actionBtn} onClick={() => setShowSplitModal(true)}>
            <Text className={styles.actionBtnText}>拆分出库</Text>
          </View>
        </View>
      )}

      {showSplitModal && (
        <View
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.5)', display: 'flex',
            alignItems: 'center', justifyContent: 'center', zIndex: 1000
          }}
          onClick={() => setShowSplitModal(false)}
        >
          <View
            style={{
              width: '620rpx', background: '#fff', borderRadius: '24rpx',
              padding: '48rpx'
            }}
            onClick={e => e.stopPropagation()}
          >
            <Text style={{ fontSize: '32rpx', fontWeight: 600, textAlign: 'center', marginBottom: '32rpx' }}>
              拆分出库
            </Text>
            <View style={{ marginBottom: '24rpx' }}>
              <Text style={{ fontSize: '26rpx', color: '#4E5969', marginBottom: '12rpx' }}>
                处方编号(如 J0026)
              </Text>
              <Input
                style={{
                  background: '#F2F3F5', borderRadius: '12rpx',
                  padding: '20rpx 24rpx', fontSize: '28rpx'
                }}
                placeholder="请输入排队号"
                value={splitPrescriptionId}
                onInput={e => setSplitPrescriptionId(e.detail.value)}
              />
            </View>
            <View style={{ marginBottom: '24rpx' }}>
              <Text style={{ fontSize: '26rpx', color: '#4E5969', marginBottom: '12rpx' }}>
                出库数量(g)
              </Text>
              <Input
                style={{
                  background: '#F2F3F5', borderRadius: '12rpx',
                  padding: '20rpx 24rpx', fontSize: '28rpx'
                }}
                type="digit"
                placeholder={`最大 ${batch.remainingQuantity}g`}
                value={splitQuantity}
                onInput={e => setSplitQuantity(e.detail.value)}
              />
            </View>
            <View style={{ marginBottom: '32rpx' }}>
              <Text style={{ fontSize: '26rpx', color: '#4E5969', marginBottom: '12rpx' }}>
                第几次煎煮
              </Text>
              <Input
                style={{
                  background: '#F2F3F5', borderRadius: '12rpx',
                  padding: '20rpx 24rpx', fontSize: '28rpx'
                }}
                type="number"
                placeholder="默认为第1次"
                value={decoctionIndex}
                onInput={e => setDecoctionIndex(e.detail.value)}
              />
            </View>
            <View style={{ display: 'flex', gap: '24rpx' }}>
              <View
                style={{
                  flex: 1, height: '80rpx', borderRadius: '48rpx',
                  background: '#F2F3F5', display: 'flex',
                  alignItems: 'center', justifyContent: 'center'
                }}
                onClick={() => setShowSplitModal(false)}
              >
                <Text style={{ fontSize: '28rpx', color: '#4E5969' }}>取消</Text>
              </View>
              <View
                style={{
                  flex: 1, height: '80rpx', borderRadius: '48rpx',
                  background: '#2D8B56', display: 'flex',
                  alignItems: 'center', justifyContent: 'center'
                }}
                onClick={handleConfirmSplit}
              >
                <Text style={{ fontSize: '28rpx', color: '#fff', fontWeight: 500 }}>确认出库</Text>
              </View>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default BatchDetailPage;
