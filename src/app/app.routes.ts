import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [{
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then(m => m.Login)
  },
  {
    path: '',
    loadComponent: () => import('./shared/layouts/main-layout/main-layout').then(m => m.MainLayout),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard').then(m => m.Dashboard),
        data: { title: '仪表盘' }
      },
      {
        path: 'products',
        loadComponent: () => import('./features/products/component/products/products').then(m => m.Products),
        data: { title: '商品管理' }
      },
      {
        path: 'products/:id',
        loadComponent: () => import('./features/products/component/product-detail/product-detail').then(m => m.ProductDetail),
        data: { title: '商品详情' }
      },
      {
        path: 'orders',
        loadComponent: () => import('./features/orders/components/orders/orders').then(m => m.Orders),
        data: { title: '订单管理' }
      },
      {
        path: 'customers',
        loadComponent: () => import('./features/customers/customers/customers').then(m => m.Customers),
        data: { title: '会员管理' }
      },
      {
        path: 'marketing',
        loadComponent: () => import('./features/marketing/marketing/marketing').then(m => m.Marketing),
        data: { title: '营销管理' }
      },
      {
        path: 'inventory',
        loadComponent: () => import('./features/inventory/inventory/inventory').then(m => m.Inventory),
        data: { title: '库存管理' }
      },
      {
        path: 'settings',
        loadComponent: () => import('./features/settings/settings/settings').then(m => m.Settings),
        data: { title: '系统设置' }
      }
    ]
  },
  { path: '**', redirectTo: 'login' }
];
