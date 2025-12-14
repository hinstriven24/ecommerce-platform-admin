import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface DashboardStats {
  todayOrders: number;
  todaySales: number;
  pendingOrders: number;
  lowStockProducts: number;
  salesTrend: Array<{ date: string; value: number }>;
  topProducts: Array<{ name: string; sales: number }>;
}

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  constructor() {}

  getStats(): Observable<DashboardStats> {
    // 模拟API响应
    const mockData: DashboardStats = {
      todayOrders: 1234,
      todaySales: 56789,
      pendingOrders: 23,
      lowStockProducts: 5,
      salesTrend: [
        { date: '2023-10-01', value: 45000 },
        { date: '2023-10-02', value: 52000 },
        { date: '2023-10-03', value: 48000 },
        { date: '2023-10-04', value: 61000 },
        { date: '2023-10-05', value: 56789 },
      ],
      topProducts: [
        { name: 'iPhone 15 Pro', sales: 234 },
        { name: '小米智能手表', sales: 189 },
        { name: '索尼耳机', sales: 156 },
        { name: '联想笔记本', sales: 145 },
        { name: '戴森吸尘器', sales: 132 },
      ],
    };

    // 模拟网络延迟
    return of(mockData).pipe(delay(500));
  }
}
