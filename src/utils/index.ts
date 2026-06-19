import dayjs from 'dayjs';

export const formatDate = (date: string | Date, format: string = 'YYYY-MM-DD HH:mm'): string => {
  return dayjs(date).format(format);
};

export const formatTime = (date: string | Date): string => {
  return dayjs(date).format('HH:mm');
};

export const formatRelativeTime = (date: string | Date): string => {
  const now = dayjs();
  const target = dayjs(date);
  const diffMinutes = now.diff(target, 'minute');

  if (diffMinutes < 1) return '刚刚';
  if (diffMinutes < 60) return `${diffMinutes}分钟前`;
  const diffHours = now.diff(target, 'hour');
  if (diffHours < 24) return `${diffHours}小时前`;
  const diffDays = now.diff(target, 'day');
  if (diffDays < 7) return `${diffDays}天前`;
  return formatDate(date, 'MM-DD');
};

export const generateQueueNo = (prefix: string = 'J', sequence: number): string => {
  return `${prefix}${String(sequence).padStart(4, '0')}`;
};

export const generateId = (): string => {
  return `${Date.now()}${Math.random().toString(36).substr(2, 9)}`;
};

export const getStatusText = (status: string): string => {
  const statusMap: Record<string, string> = {
    idle: '空闲',
    decocting: '煎煮中',
    cleaning: '清洁中',
    maintenance: '维护中',
    waiting: '待取号',
    queued: '排队中',
    done: '已完成',
    delivering: '配送中',
    completed: '已签收',
    error: '异常',
    normal: '正常',
    low: '库存低',
    expiring: '临近效期',
    empty: '已用完',
    pending: '待配送',
    delivered: '已送达',
    confirmed: '已签收'
  };
  return statusMap[status] || status;
};

export const getStatusColor = (status: string): string => {
  const colorMap: Record<string, string> = {
    idle: '#86909C',
    decocting: '#FF7D00',
    cleaning: '#165DFF',
    maintenance: '#C9CDD4',
    waiting: '#165DFF',
    queued: '#165DFF',
    done: '#00B42A',
    delivering: '#FF7D00',
    completed: '#00B42A',
    error: '#F53F3F',
    normal: '#00B42A',
    low: '#FF7D00',
    expiring: '#F53F3F',
    empty: '#C9CDD4',
    pending: '#165DFF',
    delivered: '#FF7D00',
    confirmed: '#00B42A'
  };
  return colorMap[status] || '#86909C';
};

export const calculateProgress = (current: number, total: number): number => {
  if (total <= 0) return 0;
  return Math.min(Math.round((current / total) * 100), 100);
};

export const calculateRemainingDays = (expiryDate: string): number => {
  return dayjs(expiryDate).diff(dayjs(), 'day');
};
