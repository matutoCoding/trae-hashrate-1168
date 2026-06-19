import type { Machine, Prescription, HerbBatch, OutboundRecord, DeliveryNotice, StatCardData } from '@/types';

export const mockMachines: Machine[] = [
  {
    id: 'm001',
    name: '1号煎药机',
    windowNo: 'A01',
    status: 'decocting',
    currentQueueNo: 'J0023',
    currentPrescriptionId: 'p002',
    totalTasks: 8,
    completedTasks: 5,
    loadFactor: 0.65,
    estimatedWaitTime: 45,
    lastUpdateTime: '2026-06-20 09:30:00'
  },
  {
    id: 'm002',
    name: '2号煎药机',
    windowNo: 'A02',
    status: 'idle',
    currentQueueNo: null,
    currentPrescriptionId: null,
    totalTasks: 5,
    completedTasks: 5,
    loadFactor: 0.1,
    estimatedWaitTime: 0,
    lastUpdateTime: '2026-06-20 09:28:00'
  },
  {
    id: 'm003',
    name: '3号煎药机',
    windowNo: 'A03',
    status: 'decocting',
    currentQueueNo: 'J0024',
    currentPrescriptionId: 'p003',
    totalTasks: 10,
    completedTasks: 6,
    loadFactor: 0.8,
    estimatedWaitTime: 60,
    lastUpdateTime: '2026-06-20 09:32:00'
  },
  {
    id: 'm004',
    name: '4号煎药机',
    windowNo: 'B01',
    status: 'cleaning',
    currentQueueNo: null,
    currentPrescriptionId: null,
    totalTasks: 6,
    completedTasks: 6,
    loadFactor: 0.3,
    estimatedWaitTime: 15,
    lastUpdateTime: '2026-06-20 09:25:00'
  },
  {
    id: 'm005',
    name: '5号煎药机',
    windowNo: 'B02',
    status: 'decocting',
    currentQueueNo: 'J0025',
    currentPrescriptionId: 'p004',
    totalTasks: 7,
    completedTasks: 4,
    loadFactor: 0.55,
    estimatedWaitTime: 35,
    lastUpdateTime: '2026-06-20 09:31:00'
  },
  {
    id: 'm006',
    name: '6号煎药机',
    windowNo: 'B03',
    status: 'maintenance',
    currentQueueNo: null,
    currentPrescriptionId: null,
    totalTasks: 4,
    completedTasks: 4,
    loadFactor: 0,
    estimatedWaitTime: 120,
    lastUpdateTime: '2026-06-20 08:00:00'
  }
];

export const mockPrescriptions: Prescription[] = [
  {
    id: 'p001',
    queueNo: 'J0021',
    patientName: '张三',
    machineId: 'm001',
    machineName: '1号煎药机',
    status: 'done',
    herbs: [
      { herbId: 'h001', herbName: '黄芪', batchId: 'b001', batchNo: 'HQ20260515', dosage: 15, unit: 'g' },
      { herbId: 'h002', herbName: '当归', batchId: 'b003', batchNo: 'DG20260510', dosage: 10, unit: 'g' },
      { herbId: 'h003', herbName: '白术', batchId: 'b005', batchNo: 'BZ20260520', dosage: 12, unit: 'g' }
    ],
    totalDecoctions: 2,
    completedDecoctions: 2,
    createdAt: '2026-06-20 08:30:00',
    startedAt: '2026-06-20 08:45:00',
    estimatedTime: 90,
    phone: '138****1234',
    address: '北京市朝阳区xxx街道xxx小区1号楼',
    remark: '早晚各一次'
  },
  {
    id: 'p002',
    queueNo: 'J0023',
    patientName: '李四',
    machineId: 'm001',
    machineName: '1号煎药机',
    status: 'decocting',
    herbs: [
      { herbId: 'h004', herbName: '人参', batchId: 'b007', batchNo: 'RS20260410', dosage: 6, unit: 'g' },
      { herbId: 'h005', herbName: '茯苓', batchId: 'b009', batchNo: 'FL20260512', dosage: 20, unit: 'g' }
    ],
    totalDecoctions: 3,
    completedDecoctions: 1,
    createdAt: '2026-06-20 08:50:00',
    startedAt: '2026-06-20 09:10:00',
    estimatedTime: 120,
    phone: '139****5678',
    address: '北京市海淀区xxx路xxx号',
    remark: ''
  },
  {
    id: 'p003',
    queueNo: 'J0024',
    patientName: '王五',
    machineId: 'm003',
    machineName: '3号煎药机',
    status: 'decocting',
    herbs: [
      { herbId: 'h001', herbName: '黄芪', batchId: 'b001', batchNo: 'HQ20260515', dosage: 20, unit: 'g' },
      { herbId: 'h006', herbName: '川芎', batchId: 'b011', batchNo: 'CX20260508', dosage: 10, unit: 'g' }
    ],
    totalDecoctions: 2,
    completedDecoctions: 0,
    createdAt: '2026-06-20 09:00:00',
    startedAt: '2026-06-20 09:20:00',
    estimatedTime: 90,
    phone: '137****9012',
    address: '北京市西城区xxx街xxx号',
    remark: '饭后服用'
  },
  {
    id: 'p004',
    queueNo: 'J0025',
    patientName: '赵六',
    machineId: 'm005',
    machineName: '5号煎药机',
    status: 'decocting',
    herbs: [
      { herbId: 'h007', herbName: '枸杞子', batchId: 'b013', batchNo: 'GQZ20260518', dosage: 15, unit: 'g' },
      { herbId: 'h008', herbName: '山药', batchId: 'b015', batchNo: 'SY20260522', dosage: 30, unit: 'g' }
    ],
    totalDecoctions: 2,
    completedDecoctions: 0,
    createdAt: '2026-06-20 09:05:00',
    startedAt: '2026-06-20 09:25:00',
    estimatedTime: 80,
    phone: '136****3456',
    address: '北京市东城区xxx胡同xxx号',
    remark: ''
  },
  {
    id: 'p005',
    queueNo: 'J0026',
    patientName: '钱七',
    machineId: null,
    machineName: null,
    status: 'queued',
    herbs: [
      { herbId: 'h002', herbName: '当归', batchId: 'b003', batchNo: 'DG20260510', dosage: 12, unit: 'g' },
      { herbId: 'h009', herbName: '熟地黄', batchId: 'b017', batchNo: 'SDH20260505', dosage: 20, unit: 'g' }
    ],
    totalDecoctions: 3,
    completedDecoctions: 0,
    createdAt: '2026-06-20 09:15:00',
    startedAt: null,
    estimatedTime: 100,
    phone: '135****7890',
    address: '北京市丰台区xxx路xxx小区',
    remark: '糖尿病患者，无糖包装'
  },
  {
    id: 'p006',
    queueNo: 'J0027',
    patientName: '孙八',
    machineId: null,
    machineName: null,
    status: 'queued',
    herbs: [
      { herbId: 'h010', herbName: '白芍', batchId: 'b019', batchNo: 'BS20260514', dosage: 15, unit: 'g' },
      { herbId: 'h005', herbName: '茯苓', batchId: 'b009', batchNo: 'FL20260512', dosage: 15, unit: 'g' }
    ],
    totalDecoctions: 2,
    completedDecoctions: 0,
    createdAt: '2026-06-20 09:20:00',
    startedAt: null,
    estimatedTime: 85,
    phone: '134****2345',
    address: '北京市石景山区xxx街xxx号',
    remark: ''
  },
  {
    id: 'p007',
    queueNo: 'J0028',
    patientName: '周九',
    machineId: null,
    machineName: null,
    status: 'waiting',
    herbs: [
      { herbId: 'h001', herbName: '黄芪', batchId: 'b002', batchNo: 'HQ20260516', dosage: 18, unit: 'g' }
    ],
    totalDecoctions: 2,
    completedDecoctions: 0,
    createdAt: '2026-06-20 09:35:00',
    startedAt: null,
    estimatedTime: 70,
    phone: '133****6789',
    address: '北京市通州区xxx镇xxx村',
    remark: ''
  }
];

export const mockHerbBatches: HerbBatch[] = [
  {
    id: 'b001',
    herbId: 'h001',
    herbName: '黄芪',
    batchNo: 'HQ20260515',
    totalQuantity: 5000,
    remainingQuantity: 3200,
    unit: 'g',
    supplier: '内蒙古黄芪种植基地',
    productionDate: '2026-05-15',
    expiryDate: '2028-05-14',
    status: 'normal',
    splitRecords: [
      { id: 's001', batchId: 'b001', prescriptionId: 'p001', prescriptionQueueNo: 'J0021', quantity: 30, decoctionIndex: 1, operator: '药师A', createdAt: '2026-06-20 08:35:00', remark: '第一次煎煮' },
      { id: 's002', batchId: 'b001', prescriptionId: 'p001', prescriptionQueueNo: 'J0021', quantity: 30, decoctionIndex: 2, operator: '药师A', createdAt: '2026-06-20 09:10:00', remark: '第二次煎煮' },
      { id: 's003', batchId: 'b001', prescriptionId: 'p003', prescriptionQueueNo: 'J0024', quantity: 40, decoctionIndex: 1, operator: '药师B', createdAt: '2026-06-20 09:05:00', remark: '第一次煎煮' }
    ]
  },
  {
    id: 'b002',
    herbId: 'h001',
    herbName: '黄芪',
    batchNo: 'HQ20260516',
    totalQuantity: 3000,
    remainingQuantity: 2982,
    unit: 'g',
    supplier: '甘肃陇西中药材有限公司',
    productionDate: '2026-05-16',
    expiryDate: '2028-05-15',
    status: 'normal',
    splitRecords: []
  },
  {
    id: 'b003',
    herbId: 'h002',
    herbName: '当归',
    batchNo: 'DG20260510',
    totalQuantity: 2000,
    remainingQuantity: 1968,
    unit: 'g',
    supplier: '甘肃岷县当归合作社',
    productionDate: '2026-05-10',
    expiryDate: '2027-11-09',
    status: 'normal',
    splitRecords: [
      { id: 's004', batchId: 'b003', prescriptionId: 'p001', prescriptionQueueNo: 'J0021', quantity: 20, decoctionIndex: 1, operator: '药师A', createdAt: '2026-06-20 08:35:00', remark: '第一次煎煮' },
      { id: 's005', batchId: 'b003', prescriptionId: 'p001', prescriptionQueueNo: 'J0021', quantity: 20, decoctionIndex: 2, operator: '药师A', createdAt: '2026-06-20 09:10:00', remark: '第二次煎煮' }
    ]
  },
  {
    id: 'b005',
    herbId: 'h003',
    herbName: '白术',
    batchNo: 'BZ20260520',
    totalQuantity: 2500,
    remainingQuantity: 2476,
    unit: 'g',
    supplier: '浙江磐安中药材市场',
    productionDate: '2026-05-20',
    expiryDate: '2027-05-19',
    status: 'normal',
    splitRecords: [
      { id: 's006', batchId: 'b005', prescriptionId: 'p001', prescriptionQueueNo: 'J0021', quantity: 24, decoctionIndex: 1, operator: '药师A', createdAt: '2026-06-20 08:35:00', remark: '第一次煎煮' }
    ]
  },
  {
    id: 'b007',
    herbId: 'h004',
    herbName: '人参',
    batchNo: 'RS20260410',
    totalQuantity: 500,
    remainingQuantity: 488,
    unit: 'g',
    supplier: '吉林长白山参业',
    productionDate: '2026-04-10',
    expiryDate: '2030-04-09',
    status: 'normal',
    splitRecords: [
      { id: 's007', batchId: 'b007', prescriptionId: 'p002', prescriptionQueueNo: 'J0023', quantity: 6, decoctionIndex: 1, operator: '药师B', createdAt: '2026-06-20 09:00:00', remark: '第一次煎煮' }
    ]
  },
  {
    id: 'b009',
    herbId: 'h005',
    herbName: '茯苓',
    batchNo: 'FL20260512',
    totalQuantity: 4000,
    remainingQuantity: 3950,
    unit: 'g',
    supplier: '云南普洱茯苓基地',
    productionDate: '2026-05-12',
    expiryDate: '2028-05-11',
    status: 'normal',
    splitRecords: [
      { id: 's008', batchId: 'b009', prescriptionId: 'p002', prescriptionQueueNo: 'J0023', quantity: 20, decoctionIndex: 1, operator: '药师B', createdAt: '2026-06-20 09:00:00', remark: '第一次煎煮' }
    ]
  },
  {
    id: 'b011',
    herbId: 'h006',
    herbName: '川芎',
    batchNo: 'CX20260508',
    totalQuantity: 1500,
    remainingQuantity: 1480,
    unit: 'g',
    supplier: '四川都江堰中药材公司',
    productionDate: '2026-05-08',
    expiryDate: '2027-05-07',
    status: 'low',
    splitRecords: [
      { id: 's009', batchId: 'b011', prescriptionId: 'p003', prescriptionQueueNo: 'J0024', quantity: 20, decoctionIndex: 1, operator: '药师C', createdAt: '2026-06-20 09:10:00', remark: '第一次煎煮' }
    ]
  },
  {
    id: 'b013',
    herbId: 'h007',
    herbName: '枸杞子',
    batchNo: 'GQZ20260518',
    totalQuantity: 3000,
    remainingQuantity: 200,
    unit: 'g',
    supplier: '宁夏中宁枸杞产业集团',
    productionDate: '2026-05-18',
    expiryDate: '2027-06-20',
    status: 'expiring',
    splitRecords: []
  },
  {
    id: 'b015',
    herbId: 'h008',
    herbName: '山药',
    batchNo: 'SY20260522',
    totalQuantity: 3500,
    remainingQuantity: 3440,
    unit: 'g',
    supplier: '河南焦作铁棍山药合作社',
    productionDate: '2026-05-22',
    expiryDate: '2027-05-21',
    status: 'normal',
    splitRecords: [
      { id: 's010', batchId: 'b015', prescriptionId: 'p004', prescriptionQueueNo: 'J0025', quantity: 60, decoctionIndex: 1, operator: '药师C', createdAt: '2026-06-20 09:15:00', remark: '第一次煎煮' }
    ]
  }
];

export const mockOutboundRecords: OutboundRecord[] = [
  { id: 'o001', batchId: 'b001', batchNo: 'HQ20260515', herbName: '黄芪', prescriptionId: 'p001', prescriptionQueueNo: 'J0021', quantity: 30, unit: 'g', operator: '药师A', createdAt: '2026-06-20 08:35:00', type: 'split' },
  { id: 'o002', batchId: 'b003', batchNo: 'DG20260510', herbName: '当归', prescriptionId: 'p001', prescriptionQueueNo: 'J0021', quantity: 20, unit: 'g', operator: '药师A', createdAt: '2026-06-20 08:35:00', type: 'split' },
  { id: 'o003', batchId: 'b005', batchNo: 'BZ20260520', herbName: '白术', prescriptionId: 'p001', prescriptionQueueNo: 'J0021', quantity: 24, unit: 'g', operator: '药师A', createdAt: '2026-06-20 08:35:00', type: 'split' },
  { id: 'o004', batchId: 'b001', batchNo: 'HQ20260515', herbName: '黄芪', prescriptionId: 'p001', prescriptionQueueNo: 'J0021', quantity: 30, unit: 'g', operator: '药师A', createdAt: '2026-06-20 09:10:00', type: 'split' },
  { id: 'o005', batchId: 'b003', batchNo: 'DG20260510', herbName: '当归', prescriptionId: 'p001', prescriptionQueueNo: 'J0021', quantity: 20, unit: 'g', operator: '药师A', createdAt: '2026-06-20 09:10:00', type: 'split' },
  { id: 'o006', batchId: 'b007', batchNo: 'RS20260410', herbName: '人参', prescriptionId: 'p002', prescriptionQueueNo: 'J0023', quantity: 6, unit: 'g', operator: '药师B', createdAt: '2026-06-20 09:00:00', type: 'split' },
  { id: 'o007', batchId: 'b009', batchNo: 'FL20260512', herbName: '茯苓', prescriptionId: 'p002', prescriptionQueueNo: 'J0023', quantity: 20, unit: 'g', operator: '药师B', createdAt: '2026-06-20 09:00:00', type: 'split' },
  { id: 'o008', batchId: 'b001', batchNo: 'HQ20260515', herbName: '黄芪', prescriptionId: 'p003', prescriptionQueueNo: 'J0024', quantity: 40, unit: 'g', operator: '药师C', createdAt: '2026-06-20 09:05:00', type: 'split' },
  { id: 'o009', batchId: 'b011', batchNo: 'CX20260508', herbName: '川芎', prescriptionId: 'p003', prescriptionQueueNo: 'J0024', quantity: 20, unit: 'g', operator: '药师C', createdAt: '2026-06-20 09:10:00', type: 'split' },
  { id: 'o010', batchId: 'b015', batchNo: 'SY20260522', herbName: '山药', prescriptionId: 'p004', prescriptionQueueNo: 'J0025', quantity: 60, unit: 'g', operator: '药师C', createdAt: '2026-06-20 09:15:00', type: 'split' }
];

export const mockDeliveryNotices: DeliveryNotice[] = [
  {
    id: 'd001',
    prescriptionId: 'p001',
    queueNo: 'J0021',
    patientName: '张三',
    phone: '138****1234',
    address: '北京市朝阳区xxx街道xxx小区1号楼',
    status: 'delivering',
    courier: '王师傅',
    courierPhone: '130****1111',
    estimatedArrival: '2026-06-20 10:30',
    createdAt: '2026-06-20 09:50:00',
    deliveredAt: null
  },
  {
    id: 'd002',
    prescriptionId: 'p000',
    queueNo: 'J0020',
    patientName: '刘十',
    phone: '132****4444',
    address: '北京市朝阳区xxx路xxx号',
    status: 'confirmed',
    courier: '李师傅',
    courierPhone: '130****2222',
    estimatedArrival: '2026-06-20 09:00',
    createdAt: '2026-06-20 08:30:00',
    deliveredAt: '2026-06-20 08:55:00'
  },
  {
    id: 'd003',
    prescriptionId: 'p000',
    queueNo: 'J0019',
    patientName: '陈十一',
    phone: '131****5555',
    address: '北京市海淀区xxx街xxx小区',
    status: 'delivered',
    courier: '张师傅',
    courierPhone: '130****3333',
    estimatedArrival: '2026-06-20 09:30',
    createdAt: '2026-06-20 09:00:00',
    deliveredAt: '2026-06-20 09:25:00'
  }
];

export const mockDashboardStats: StatCardData[] = [
  { label: '今日订单', value: 28, trend: 12, unit: '单', color: '#2D8B56' },
  { label: '煎煮中', value: 8, unit: '剂', color: '#FF7D00' },
  { label: '已完成', value: 15, unit: '剂', color: '#00B42A' },
  { label: '配送中', value: 5, unit: '单', color: '#165DFF' }
];
