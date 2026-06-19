import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import { getStatusText, getStatusColor } from '@/utils';
import classnames from 'classnames';

interface StatusTagProps {
  status: string;
  size?: 'sm' | 'md' | 'lg';
}

const StatusTag: React.FC<StatusTagProps> = ({ status, size = 'md' }) => {
  const color = getStatusColor(status);
  const text = getStatusText(status);

  return (
    <View
      className={classnames(styles.statusTag, styles[`size${size.charAt(0).toUpperCase() + size.slice(1)]}
    >
      <View className={styles.statusDot} style={{ backgroundColor: color }} />
      <Text className={styles.statusText} style={{ color }}>{text}</Text>
    </View>
  );
};

export default StatusTag;
