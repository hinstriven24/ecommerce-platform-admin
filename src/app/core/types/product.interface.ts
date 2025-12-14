export interface ProductCategory {
  id: string;
  name: string;
  parentId?: string;
  level: number;
  sortOrder: number;
  isActive: boolean;
  children?: ProductCategory[];
}

export interface ProductSpec {
  name: string;
  value: string;
}

export interface ProductSku {
  id: string;
  skuCode: string;
  price: number;
  costPrice?: number;
  marketPrice?: number;
  stock: number;
  stockWarning: number;
  specs: ProductSpec[];
  images: string[];
  isDefault: boolean;
}

export interface Product {
  id: string;
  spuCode: string;
  name: string;
  categoryId: string;
  brand?: string;
  description: string;
  mainImage: string;
  gallery: string[];
  status: 'draft' | 'published' | 'offline';
  skus: ProductSku[];
  tags: string[];
  seoTitle?: string;
  seoKeywords?: string;
  seoDescription?: string;
  createdAt: Date;
  updatedAt: Date;
}

// 商品查询参数
export interface ProductQueryParams {
  page?: number;
  limit?: number;
  keyword?: string;
  categoryId?: string;
  status?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: 'createdAt' | 'price' | 'sales';
  sortOrder?: 'asc' | 'desc';
}

// 分页响应
export interface PagedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}