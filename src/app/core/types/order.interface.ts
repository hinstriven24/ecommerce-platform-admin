// src/app/core/types/order.interface.ts

// 支付方式枚举
export enum PaymentMethod {
  WECHAT_PAY = 'wechat_pay',
  ALIPAY = 'alipay',
  BANK_CARD = 'bank_card',
  CASH = 'cash',
  OTHER = 'other',
}

// 支付状态枚举
export enum PaymentStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  SUCCESS = 'success',
  FAILED = 'failed',
  REFUNDED = 'refunded',
  PARTIALLY_REFUNDED = 'partially_refunded',
}

// 物流状态枚举
export enum ShippingStatus {
  PENDING = 'pending', // 待发货
  PROCESSING = 'processing', // 处理中
  SHIPPED = 'shipped', // 已发货
  DELIVERED = 'delivered', // 已送达
  RECEIVED = 'received', // 已签收
  RETURNING = 'returning', // 退货中
  RETURNED = 'returned', // 已退货
}

// 订单类型枚举
export enum OrderType {
  NORMAL = 'normal', // 普通订单
  GROUP = 'group', // 团购订单
  FLASH_SALE = 'flash_sale', // 秒杀订单
  PRESALE = 'presale', // 预售订单
}

// 退款类型枚举
export enum RefundType {
  FULL_REFUND = 'full_refund', // 全额退款
  PARTIAL_REFUND = 'partial_refund', // 部分退款
  RETURN_REFUND = 'return_refund', // 退货退款
}

// 退款状态枚举
export enum RefundStatus {
  APPLIED = 'applied', // 已申请
  APPROVED = 'approved', // 已同意
  REJECTED = 'rejected', // 已拒绝
  PROCESSING = 'processing', // 处理中
  COMPLETED = 'completed', // 已完成
  CANCELLED = 'cancelled', // 已取消
}

// 发票类型
export enum InvoiceType {
  NO_INVOICE = 'no_invoice', // 不开发票
  PERSONAL = 'personal', // 个人发票
  COMPANY = 'company', // 公司发票
  VAT_INVOICE = 'vat_invoice', // 增值税发票
}

// 订单商品项接口
export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  productName: string;
  skuId: string;
  skuCode: string;
  skuSpecs: Record<string, string>; // 规格信息，如 {颜色: '红色', 尺寸: 'M'}
  thumbnail: string;
  unitPrice: number; // 单价
  quantity: number; // 数量
  subtotal: number; // 小计
  costPrice?: number; // 成本价
  discountAmount: number; // 折扣金额
  taxAmount: number; // 税费
  afterSaleStatus?: 'none' | 'applied' | 'processing' | 'completed'; // 售后状态
  refundedQuantity: number; // 已退款数量
  refundedAmount: number; // 已退款金额
}

// 收货地址接口
export interface ShippingAddress {
  id: string;
  recipientName: string;
  recipientPhone: string;
  country?: string;
  province: string;
  city: string;
  district: string;
  street: string;
  postalCode?: string;
  isDefault: boolean;
  latitude?: number;
  longitude?: number;
}

// 发票信息接口
export interface InvoiceInfo {
  type: InvoiceType;
  title?: string; // 发票抬头
  taxNumber?: string; // 税号
  companyAddress?: string; // 公司地址
  companyPhone?: string; // 公司电话
  bankName?: string; // 开户银行
  bankAccount?: string; // 银行账号
  email?: string; // 电子邮箱
}

// 支付信息接口
export interface PaymentInfo {
  id: string;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  transactionId?: string; // 交易流水号
  amount: number; // 支付金额
  currency: string; // 货币类型
  paidAt?: Date; // 支付时间
  payerAccount?: string; // 付款账户
  receiverAccount?: string; // 收款账户
  gateway?: string; // 支付网关
  gatewayResponse?: any; // 网关响应数据
  refundedAmount: number; // 已退款金额
}

// 物流信息接口
export interface ShippingInfo {
  id: string;
  shippingCompany: string; // 物流公司
  trackingNumber: string; // 运单号
  shippingStatus: ShippingStatus;
  shippingCost: number; // 运费
  estimatedDelivery?: Date; // 预计送达时间
  shippedAt?: Date; // 发货时间
  deliveredAt?: Date; // 送达时间
  receiverName?: string; // 签收人
  receiverPhone?: string; // 签收电话
  deliveryNotes?: string; // 配送备注
  trackingDetails: TrackingDetail[]; // 物流跟踪详情
}

// 物流跟踪详情
export interface TrackingDetail {
  time: Date;
  location: string;
  description: string;
  status: string;
  operator?: string;
}

// 退款信息接口
export interface RefundInfo {
  id: string;
  refundType: RefundType;
  refundStatus: RefundStatus;
  refundAmount: number;
  reason: string; // 退款原因
  description?: string; // 退款说明
  evidence?: string[]; // 凭证图片
  appliedAt: Date; // 申请时间
  processedAt?: Date; // 处理时间
  processedBy?: string; // 处理人
  rejectReason?: string; // 拒绝理由
  refundTransactionId?: string; // 退款交易号
  refundedAt?: Date; // 退款时间
}

// 订单折扣信息
export interface OrderDiscount {
  type: 'coupon' | 'promotion' | 'vip' | 'other';
  name: string;
  code?: string;
  amount: number;
  description?: string;
}

// 主订单接口
export interface Order {
  id: string;
  orderNumber: string; // 订单号，如 "202310270001"
  orderType: OrderType;
  userId: string;
  username?: string; // 冗余用户信息
  userAvatar?: string;

  // 金额相关
  totalAmount: number; // 订单总金额
  productAmount: number; // 商品总金额
  discountAmount: number; // 折扣总金额
  shippingAmount: number; // 运费
  taxAmount: number; // 税费
  payableAmount: number; // 应付金额
  paidAmount: number; // 已付金额

  // 状态相关
  orderStatus: string; // 订单状态（使用之前的 ORDER_STATUS）
  paymentStatus: PaymentStatus;
  shippingStatus: ShippingStatus;

  // 时间相关
  createdAt: Date;
  updatedAt: Date;
  paidAt?: Date;
  shippedAt?: Date;
  completedAt?: Date;
  cancelledAt?: Date;

  // 关联信息
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  paymentInfo?: PaymentInfo;
  shippingInfo?: ShippingInfo;
  refundInfo?: RefundInfo;
  invoiceInfo?: InvoiceInfo;
  discounts: OrderDiscount[];

  // 其他信息
  note?: string; // 用户备注
  adminNote?: string; // 管理员备注
  source: 'web' | 'app' | 'mini_program' | 'offline'; // 订单来源
  ipAddress?: string; // IP地址
  userAgent?: string; // 用户代理
  isDeleted: boolean;
}

// 订单查询参数接口
export interface OrderQueryParams {
  page?: number;
  limit?: number;
  orderNumber?: string;
  userId?: string;
  username?: string;
  phone?: string;
  orderStatus?: string[];
  paymentStatus?: PaymentStatus[];
  shippingStatus?: ShippingStatus[];
  orderType?: OrderType[];
  startDate?: string; // 创建时间开始
  endDate?: string; // 创建时间结束
  minAmount?: number;
  maxAmount?: number;
  keyword?: string; // 综合搜索关键词
  sortBy?: 'createdAt' | 'payableAmount' | 'updatedAt';
  sortOrder?: 'asc' | 'desc';
  includeDeleted?: boolean;
}

// 订单统计接口
export interface OrderStats {
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
  todayOrders: number;
  todayRevenue: number;
  avgOrderValue: number;
  conversionRate: number;
  byStatus: Record<string, number>;
  byPaymentMethod: Record<string, number>;
  byHour: Array<{ hour: number; count: number }>;
}

// 订单导出选项
export interface OrderExportOptions {
  format: 'excel' | 'csv' | 'pdf';
  fields: string[];
  includeItems: boolean;
  startDate: Date;
  endDate: Date;
  orderStatus?: string[];
}
