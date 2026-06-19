import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

interface SectionHeaderProps {
  title: string;
  extra?: React.ReactNode;
  onClickExtra?: () => void;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, extra, onClickExtra }) => {
  return (
    <View className={styles.sectionHeader}>
      <View className={styles.titleSection}>
        <View className={styles.titleBar} />
        <Text className={styles.title}>{title}</Text>
      </View>
      {extra && (
        <View className={styles.extra} onClick={onClickExtra}>
          {typeof extra === 'string' ? <Text className={styles.extraText}>{extra}</Text> : extra}
        </View>
      )}
    </View>
  );
};

export default SectionHeader;
