// src/app/core/types/user.interface.ts

// 用户性别枚举
export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  UNKNOWN = 'unknown',
  OTHER = 'other',
}

// 用户状态枚举
export enum UserStatus {
  ACTIVE = 'active', // 活跃
  INACTIVE = 'inactive', // 未激活
  SUSPENDED = 'suspended', // 已暂停
  BANNED = 'banned', // 已封禁
  DELETED = 'deleted', // 已删除
}

// 用户身份验证状态
export enum AuthStatus {
  UNVERIFIED = 'unverified', // 未验证
  EMAIL_VERIFIED = 'email_verified', // 邮箱已验证
  PHONE_VERIFIED = 'phone_verified', // 手机已验证
  FULLY_VERIFIED = 'fully_verified', // 完全验证
}

// 用户级别/等级
export interface UserLevel {
  id: string;
  name: string; // 等级名称，如 "普通会员", "黄金会员"
  level: number; // 等级数值
  minPoints: number; // 所需最小积分
  discountRate: number; // 折扣率（0-1）
  icon?: string; // 等级图标
  color?: string; // 等级颜色
  benefits: string[]; // 等级权益
  createdAt: Date;
}

// 用户积分记录
export interface PointsRecord {
  id: string;
  userId: string;
  type: 'earn' | 'consume' | 'adjust' | 'expire';
  points: number;
  balance: number; // 操作后余额
  reason: string; // 原因说明
  relatedId?: string; // 相关业务ID（如订单ID）
  relatedType?: string; // 相关业务类型
  expiredAt?: Date; // 过期时间
  createdAt: Date;
}

// 用户收货地址
export interface UserAddress {
  id: string;
  userId: string;
  recipientName: string;
  recipientPhone: string;
  country?: string;
  province: string;
  city: string;
  district: string;
  street: string;
  postalCode?: string;
  isDefault: boolean;
  label?: 'home' | 'office' | 'other'; // 地址标签
  latitude?: number;
  longitude?: number;
  createdAt: Date;
  updatedAt: Date;
}

// 用户登录日志
export interface LoginLog {
  id: string;
  userId: string;
  loginAt: Date;
  ipAddress: string;
  userAgent?: string;
  device?: string; // 设备信息
  browser?: string; // 浏览器信息
  os?: string; // 操作系统
  location?: string; // 登录地点
  isSuccess: boolean;
  failureReason?: string; // 失败原因
}

// 用户操作日志
export interface UserActionLog {
  id: string;
  userId: string;
  action: string; // 操作类型
  resourceType: string; // 资源类型
  resourceId?: string; // 资源ID
  resourceName?: string; // 资源名称
  details?: any; // 操作详情
  ipAddress?: string;
  userAgent?: string;
  performedAt: Date;
}

// 用户购物车项
export interface CartItem {
  id: string;
  userId: string;
  productId: string;
  productName: string;
  skuId: string;
  skuSpecs: Record<string, string>;
  thumbnail: string;
  unitPrice: number;
  quantity: number;
  selected: boolean; // 是否选中
  isValid: boolean; // 是否有效（商品是否下架等）
  createdAt: Date;
  updatedAt: Date;
}

// 用户收藏夹项
export interface WishlistItem {
  id: string;
  userId: string;
  productId: string;
  productName: string;
  thumbnail: string;
  price: number;
  addedAt: Date;
  note?: string; // 收藏备注
}

// 用户浏览历史
export interface ViewHistory {
  id: string;
  userId: string;
  productId: string;
  productName: string;
  thumbnail: string;
  price: number;
  viewedAt: Date;
  duration: number; // 浏览时长（秒）
  source?: string; // 来源页面
}

// 用户偏好设置
export interface UserPreference {
  userId: string;
  language?: string;
  currency?: string;
  timezone?: string;
  theme?: 'light' | 'dark' | 'auto';
  notifications: {
    email: boolean;
    sms: boolean;
    push: boolean;
    marketing: boolean;
  };
  privacy: {
    showEmail: boolean;
    showPhone: boolean;
    showRealName: boolean;
  };
  updatedAt: Date;
}

// 主用户接口（会员）
export interface User {
  id: string;

  // 基础信息
  username: string;
  email?: string;
  phone?: string;
  passwordHash: string;
  salt: string;

  // 个人信息
  nickname?: string;
  realName?: string;
  gender: Gender;
  avatar?: string;
  birthday?: Date;

  // 状态信息
  status: UserStatus;
  authStatus: AuthStatus;
  isVerified: boolean;
  isSubscribed: boolean; // 是否订阅营销信息

  // 等级积分
  level: number;
  points: number;
  totalPointsEarned: number;
  totalPointsConsumed: number;
  nextLevelPoints?: number; // 距离下一级所需积分

  // 财务信息
  balance: number; // 账户余额
  totalSpent: number; // 累计消费金额
  creditScore: number; // 信用分

  // 统计信息
  orderCount: number; // 订单总数
  lastOrderAt?: Date; // 最后下单时间
  loginCount: number; // 登录次数
  lastLoginAt?: Date;

  // 社交信息
  referrerId?: string; // 推荐人ID
  referralCode: string; // 自己的推荐码
  referredCount: number; // 推荐人数

  // 时间信息
  registeredAt: Date;
  updatedAt: Date;
  lastActiveAt?: Date;

  // 关联信息（可延迟加载）
  addresses?: UserAddress[];
  levelInfo?: UserLevel;
  preference?: UserPreference;
}

// 简化版会员信息（用于列表展示）
export interface UserSummary {
  id: string;
  username: string;
  nickname?: string;
  avatar?: string;
  level: number;
  points: number;
  totalSpent: number;
  orderCount: number;
  status: UserStatus;
  lastLoginAt?: Date;
  registeredAt: Date;
}

// 用户查询参数
export interface UserQueryParams {
  page?: number;
  limit?: number;
  keyword?: string; // 搜索用户名、邮箱、手机号、昵称
  status?: UserStatus[];
  gender?: Gender[];
  level?: number[];
  minPoints?: number;
  maxPoints?: number;
  minSpent?: number;
  maxSpent?: number;
  registeredStart?: Date; // 注册时间范围
  registeredEnd?: Date;
  lastLoginStart?: Date; // 最后登录时间范围
  lastLoginEnd?: Date;
  hasOrder?: boolean; // 是否有过订单
  hasAddress?: boolean; // 是否有收货地址
  sortBy?:
    | 'registeredAt'
    | 'lastLoginAt'
    | 'totalSpent'
    | 'points'
    | 'orderCount';
  sortOrder?: 'asc' | 'desc';
  includeDeleted?: boolean;
}

// 用户统计信息
export interface UserStats {
  totalUsers: number;
  activeUsers: number; // 30天内活跃用户
  newUsersToday: number;
  newUsersThisWeek: number;
  newUsersThisMonth: number;
  avgOrderValue: number; // 平均客单价
  conversionRate: number; // 转化率
  retentionRate: number; // 留存率
  byLevel: Record<number, number>; // 按等级分布
  byStatus: Record<UserStatus, number>; // 按状态分布
  byGender: Record<Gender, number>; // 按性别分布
  byRegistrationSource: Record<string, number>; // 按注册来源分布
}

// 用户导出选项
export interface UserExportOptions {
  format: 'excel' | 'csv' | 'pdf';
  fields: string[];
  includeAddresses: boolean;
  includeOrders: boolean;
  includePoints: boolean;
  registeredStart?: Date;
  registeredEnd?: Date;
}

// 用户导入结果
export interface UserImportResult {
  total: number;
  success: number;
  failed: number;
  errors: Array<{
    row: number;
    errors: string[];
    data: any;
  }>;
  fileUrl?: string;
}
