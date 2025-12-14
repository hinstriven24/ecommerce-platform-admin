import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const token = localStorage.getItem('admin_token');
  
  if (token) {
    return true;
  }
  
  // 跳转到登录页面
  router.navigate(['/login']);
  return false;
};
