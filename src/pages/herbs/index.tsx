import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, Input } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useAppContext } from '@/store/AppContext';
import HerbBatchCard from '@/components/HerbBatchCard';
import SectionHeader from '@/components/SectionHeader';
import StatusTag from '@/components/StatusTag';
import { calculateProgress } from '@/utils';
import styles from './index.module.scss';
import classnames from 'classnames';

type FilterType = 'all' | 'normal' | 'low' | 'expiring' | 'empty';

const HerbsPage: React.FC = () => {
  const { herbBatches, prescriptions, splitHerbBatch } = useAppContext();
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [searchText, setSearchText] = useState('');
  const [showSplitModal, setShowSplitModal] = useState(false);
  const [selectedBatchId, setSelectedBatchId] = useState<string | null>(null);
  const [splitQuantity, setSplitQuantity] = useState('');
  const [splitPrescriptionId, setSplitPrescriptionId] = useState('');
  const [decoctionIndex, setDecoctionIndex] = useState('1');

  const filteredBatches = useMemo(() => {
    let result = herbBatches;
    if (activeFilter !== 'all') {
      result = result.filter(b => b.status === activeFilter);
    }
    if (searchText) {
      const search = searchText.toLowerCase();
      result = result.filter(b =>
        b.herbName.toLowerCase().includes(search) ||
        b.batchNo.toLowerCase().includes(search)
      );
    }
    return result;
  }, [herbBatches, activeFilter, searchText]);

  const lowStockCount = herbBatches.filter(b => b.status === 'low').length;
  const expiringCount = herbBatches.filter(b => b.status === 'expiring').length;
  const totalStock = herbBatches.reduce((sum, b) => sum + b.remainingQuantity, 0);

  const distributionData = useMemo(() => {
    const herbMap = new Map<string, number>();
    herbBatches.forEach(batch => {
      const current = herbMap.get(batch.herbName) || 0;
      herbMap.set(batch.herbName, current + batch.remainingQuantity);
    });
    return Array.from(herbMap.entries())
      .map(([name, quantity]) => ({ name, quantity }))
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);
  }, [herbBatches]);

  const maxQuantity = Math.max(...distributionData.map(d => d.quantity), 1);

  const filterOptions: { key: FilterType; label: string }[] = [
    { key: 'all', label: '全部' },
    { key: 'normal', label: '正常' },
    { key: 'low', label: `库存低(${lowStockCount})` },
    { key: 'expiring', label: `临期(${expiringCount})` },
    { key: 'empty', label: '已用完' }
  ];

  const handleBatchClick = (id: string) => {
    Taro.navigateTo({ url: `/pages/batch-detail/index?id=${id}` });
  };

  const handleSplit = (batchId: string) => {
    setSelectedBatchId(batchId);
    setSplitQuantity('');
    setSplitPrescriptionId('');
    setDecoctionIndex('1');
    setShowSplitModal(true);
  };

  const handleConfirmSplit = () => {
    if (!selectedBatchId || !splitQuantity || !splitPrescriptionId) {
      Taro.showToast({ title: '请填写完整信息', icon: 'none' });
      return;
    }
    const prescription = prescriptions.find(p => p.queueNo === splitPrescriptionId || p.id === splitPrescriptionId);
    if (!prescription) {
      Taro.showToast({ title: '处方不存在', icon: 'none' });
      return;
    }
    const success = splitHerbBatch(
      selectedBatchId,
      prescription.id,
      Number(splitQuantity),
      Number(decoctionIndex) || 1,
      '当前用户'
    );
    if (success) {
      Taro.showToast({ title: '拆分出库成功', icon: 'success' });
      setShowSplitModal(false);
    } else {
      Taro.showToast({ title: '库存不足', icon: 'none' });
    }
  };

  const handleQuickSplit = () => {
    const available = herbBatches.find(b => b.status === 'normal' && b.remainingQuantity > 0);
    if (available) {
      handleSplit(available.id);
    } else {
      Taro.showToast({ title: '暂无可拆分批次', icon: 'none' });
    }
  };

  const selectedBatch = herbBatches.find(b => b.id === selectedBatchId);

  return (
    <View className={styles.pageContainer}>
      <View className={styles.headerSection}>
        <Text className={styles.headerTitle}>药材管理</Text>
        <View className={styles.headerStats}>
          <View className={styles.statItem}>
            <Text className={styles.statLabel}>批次总数</Text>
            <Text className={styles.statValue}>{herbBatches.length}</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statLabel}>总库存</Text>
            <Text className={styles.statValue}>{totalStock}g</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statLabel}>需关注</Text>
            <Text className={styles.statValue}>{lowStockCount + expiringCount}</Text>
          </View>
        </View>
      </View>

      <View className={styles.searchBar}>
        <Text className={styles.searchPlaceholder}>🔍</Text>
        <Input
          className={styles.searchInput}
          placeholder="搜索药材名称或批次号"
          value={searchText}
          onInput={e => setSearchText(e.detail.value)}
        />
      </View>

      <ScrollView scrollX className={styles.filterTabs}>
        {filterOptions.map(option => (
          <View
            key={option.key}
            className={classnames(styles.filterTab, activeFilter === option.key && styles.filterTabActive)}
            onClick={() => setActiveFilter(option.key)}
          >
            <Text
              className={classnames(
                styles.filterTabText,
                activeFilter === option.key && styles.filterTabTextActive
              )}
            >
              {option.label}
            </Text>
          </View>
        ))}
      </ScrollView>

      <ScrollView scrollY className={styles.listPadding}>
        <View className={styles.section}>
          <SectionHeader title="库存分布(Top5)" />
          <View className={styles.distributionChart}>
            {distributionData.map(item => (
              <View key={item.name} className={styles.chartBar}>
                <Text className={styles.chartBarLabel}>{item.name}</Text>
                <View className={styles.chartBarTrack}>
                  <View
                    className={styles.chartBarFill}
                    style={{ width: `${calculateProgress(item.quantity, maxQuantity)}%` }}
                  />
                </View>
                <Text className={styles.chartBarValue}>{item.quantity}g</Text>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.section}>
          <SectionHeader title={`批次列表(${filteredBatches.length})`} />
          <View className={styles.batchList}>
            {filteredBatches.length > 0 ? (
              filteredBatches.map(batch => (
                <View key={batch.id}>
                  <HerbBatchCard batch={batch} onClick={() => handleBatchClick(batch.id)} />
                  {batch.status === 'normal' && (
                    <View
                      style={{
                        position: 'absolute',
                        right: '64rpx',
                        marginTop: '-140rpx',
                        background: '#2D8B56',
                        padding: '8rpx 24rpx',
                        borderRadius: '32rpx',
                        zIndex: 10
                      }}
                      onClick={(e) => { e.stopPropagation(); handleSplit(batch.id); }}
                    >
                      <Text style={{ fontSize: '24rpx', color: '#fff', fontWeight: 500 }}>拆分出库</Text>
                    </View>
                  )}
                </View>
              ))
            ) : (
              <View style={{ padding: '48rpx 0', textAlign: 'center' }}>
                <Text style={{ fontSize: '28rpx', color: '#86909C' }}>暂无匹配的药材批次</Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      <View className={styles.actionBar}>
        <View
          className={classnames(styles.actionBtn, styles.actionBtnSecondary)}
          onClick={() => Taro.navigateTo({ url: '/pages/outbound-records/index' })}
        >
          <Text className={classnames(styles.actionBtnText, styles.actionBtnTextSecondary)}>
            出库记录
          </Text>
        </View>
        <View className={styles.actionBtn} onClick={handleQuickSplit}>
          <Text className={styles.actionBtnText}>拆分出库</Text>
        </View>
      </View>

      {showSplitModal && (
        <View className={styles.modalOverlay} onClick={() => setShowSplitModal(false)}>
          <View className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <Text className={styles.modalTitle}>拆分出库</Text>
            {selectedBatch && (
              <View style={{ marginBottom: '32rpx', padding: '16rpx', background: '#F7F5F0', borderRadius: '12rpx' }}>
                <Text style={{ fontSize: '28rpx', fontWeight: 600, color: '#1D2129' }}>
                  {selectedBatch.herbName} - {selectedBatch.batchNo}
                </Text>
                <Text style={{ fontSize: '24rpx', color: '#86909C', marginTop: '8rpx' }}>
                  剩余库存：{selectedBatch.remainingQuantity}{selectedBatch.unit}
                </Text>
              </View>
            )}
            <View className={styles.formItem}>
              <Text className={styles.formLabel}>处方编号(如 J0026)</Text>
              <Input
                className={styles.formInput}
                placeholder="请输入排队号"
                value={splitPrescriptionId}
                onInput={e => setSplitPrescriptionId(e.detail.value)}
              />
            </View>
            <View className={styles.formItem}>
              <Text className={styles.formLabel}>出库数量(g)</Text>
              <Input
                className={styles.formInput}
                type="digit"
                placeholder="请输入数量"
                value={splitQuantity}
                onInput={e => setSplitQuantity(e.detail.value)}
              />
            </View>
            <View className={styles.formItem}>
              <Text className={styles.formLabel}>第几次煎煮</Text>
              <Input
                className={styles.formInput}
                type="number"
                placeholder="默认为第1次"
                value={decoctionIndex}
                onInput={e => setDecoctionIndex(e.detail.value)}
              />
            </View>
            <View className={styles.modalActions}>
              <View
                className={classnames(styles.modalBtn, styles.modalBtnCancel)}
                onClick={() => setShowSplitModal(false)}
              >
                <Text className={styles.modalBtnText}>取消</Text>
              </View>
              <View
                className={classnames(styles.modalBtn, styles.modalBtnConfirm)}
                onClick={handleConfirmSplit}
              >
                <Text className={styles.modalBtnText}>确认出库</Text>
              </View>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default HerbsPage;
