// src/app/core/types/index.ts
export * from './role.interface';
export * from './user.interface';
export * from './order.interface';
export * from './product.interface';

// 导出类型别名，提高可读性
export type { User as Member } from './user.interface';
export type { AdminUser } from './role.interface';