// src/app/core/types/role.interface.ts

// 权限类型定义
export type Permission = 
  | 'product:read' | 'product:write' | 'product:delete'
  | 'order:read' | 'order:write' | 'order:delete'
  | 'customer:read' | 'customer:write' | 'customer:delete'
  | 'marketing:read' | 'marketing:write'
  | 'inventory:read' | 'inventory:write'
  | 'settings:read' | 'settings:write'
  | 'user:read' | 'user:write' | 'user:delete';

// 角色接口
export interface Role {
  id: string;
  name: 'admin' | 'operator' | 'viewer' | 'custom';
  displayName: string;
  description: string;
  permissions: Permission[];
  createdAt: Date;
  updatedAt: Date;
}

// 后台管理员接口（独立于前台会员）
export interface AdminUser {
  id: string;
  
  // 基础信息
  username: string;
  email: string;
  phone?: string;
  passwordHash: string;
  salt: string;
  
  // 个人信息
  fullName?: string;
  avatar?: string;
  
  // 状态信息
  isActive: boolean;
  lastLoginAt?: Date;
  lastLoginIp?: string;
  loginCount: number;
  
  // 管理信息
  role: Role;
  employeeId?: string;        // 员工编号
  department?: string;        // 部门
  position?: string;          // 职位
  permissions: string[];      // 具体权限列表
  canLoginAdmin: boolean;     // 是否可以登录后台
  forcePasswordChange: boolean; // 强制修改密码
  twoFactorEnabled: boolean;  // 是否启用双因素认证
  twoFactorSecret?: string;
  
  // 时间信息
  createdAt: Date;
  updatedAt: Date;
}

// 管理员查询参数
export interface AdminQueryParams {
  page?: number;
  limit?: number;
  keyword?: string;           // 搜索用户名、邮箱、姓名
  roleId?: string;
  department?: string;
  isActive?: boolean;
  sortBy?: 'createdAt' | 'lastLoginAt' | 'username';
  sortOrder?: 'asc' | 'desc';
}

// 预定义角色
export const PREDEFINED_ROLES: Record<string, Role> = {
  admin: {
    id: '1',
    name: 'admin',
    displayName: '系统管理员',
    description: '拥有系统所有权限',
    permissions: [
      'product:read', 'product:write', 'product:delete',
      'order:read', 'order:write', 'order:delete',
      'customer:read', 'customer:write', 'customer:delete',
      'marketing:read', 'marketing:write',
      'inventory:read', 'inventory:write',
      'settings:read', 'settings:write',
      'user:read', 'user:write', 'user:delete'
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  operator: {
    id: '2',
    name: 'operator',
    displayName: '运营人员',
    description: '负责日常运营操作',
    permissions: [
      'product:read', 'product:write',
      'order:read', 'order:write',
      'customer:read',
      'marketing:read', 'marketing:write',
      'inventory:read', 'inventory:write'
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  viewer: {
    id: '3',
    name: 'viewer',
    displayName: '查看者',
    description: '只能查看数据，不能修改',
    permissions: [
      'product:read',
      'order:read',
      'customer:read',
      'marketing:read',
      'inventory:read'
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  }
} as const;