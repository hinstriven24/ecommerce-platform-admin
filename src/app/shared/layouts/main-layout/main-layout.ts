import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-main-layout',
  imports: [CommonModule, RouterModule, RouterOutlet],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout implements OnInit {

  currentTitle = '仪表盘';
  currentRoute = '/dashboard';

  menuItems = [
    { path: '/dashboard', title: '仪表盘', icon: '📊', badge: '' },
    { path: '/products', title: '商品管理', icon: '📦', badge: '' },
    { path: '/orders', title: '订单管理', icon: '📋', badge: '5' },
    { path: '/customers', title: '会员管理', icon: '👥', badge: '' },
    { path: '/marketing', title: '营销管理', icon: '🎯', badge: '' },
    { path: '/inventory', title: '库存管理', icon: '📊', badge: '3' },
    { path: '/settings', title: '系统设置', icon: '⚙️', badge: '' }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.currentRoute = event.urlAfterRedirects || event.url;
        const menuItem = this.menuItems.find(item => 
          this.currentRoute.startsWith(item.path));
        if (menuItem) {
          this.currentTitle = menuItem.title;
        }
      });
  }

  logout() {
    localStorage.removeItem('admin_token');
    this.router.navigate(['/login']);
  }
}
