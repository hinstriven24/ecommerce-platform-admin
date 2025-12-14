export const ORDER_STATUS = {
  PENDING: {
    label: '待付款',
    color: '#faad14',
    value: 'pending',
  },
  PAID: {
    label: '已付款',
    color: '#1890ff',
    value: 'paid',
  },
  SHIPPED: {
    label: '已发货',
    color: '#722ed1',
    value: 'shipped',
  },
  COMPLETED: {
    label: '已完成',
    color: '#52c41a',
    value: 'completed',
  },
  CANCELLED: {
    label: '已取消',
    color: '#f5222d',
    value: 'cancelled',
  },
  REFUNDED: {
    label: '已退款',
    color: '#9c27b0',
    value: 'refunded',
  },
} as const;

export type OrderStatusType = keyof typeof ORDER_STATUS;
export type OrderStatus = (typeof ORDER_STATUS)[OrderStatusType]['value'];

// 辅助函数：获取订单状态信息
export function getOrderStatusInfo(status: OrderStatus) {
  const entry = Object.entries(ORDER_STATUS).find(
    ([_, value]) => value.value === status
  );
  return entry ? ORDER_STATUS[entry[0] as OrderStatusType] : null;
}

// 状态流转规则
export const STATUS_FLOW: Record<OrderStatus, OrderStatus[]> = {
  pending: ['paid', 'cancelled'],
  paid: ['shipped', 'refunded'],
  shipped: ['completed'],
  completed: [],
  cancelled: [],
  refunded: [],
};
