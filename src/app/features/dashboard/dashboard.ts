import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DashboardService,
  DashboardStats,
} from '../../core/services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  title = '仪表盘';
  stats = [
    {
      label: '今日订单',
      value: '1,234',
      trend: 12.5,
      description: '较昨日增长',
    },
    {
      label: '今日销售额',
      value: '¥56,789',
      trend: 8.3,
      description: '较昨日增长',
    },
    { label: '待处理订单', value: '23', trend: -5, description: '较昨日减少' },
    { label: '低库存商品', value: '5', trend: 25, description: '需要补货' },
  ];

  salesData = [
    { date: '10-01', value: 45000 },
    { date: '10-02', value: 52000 },
    { date: '10-03', value: 48000 },
    { date: '10-04', value: 61000 },
    { date: '10-05', value: 56789 },
    { date: '10-06', value: 53000 },
    { date: '10-07', value: 59000 },
  ];

  topProducts = [
    { name: 'iPhone 15 Pro', sales: 234 },
    { name: '小米智能手表', sales: 189 },
    { name: '索尼耳机', sales: 156 },
    { name: '联想笔记本', sales: 145 },
    { name: '戴森吸尘器', sales: 132 },
    { name: '华为平板', sales: 128 },
    { name: '佳能相机', sales: 115 },
    { name: '飞利浦电动牙刷', sales: 98 },
    { name: '乐高积木', sales: 87 },
    { name: '耐克运动鞋', sales: 76 },
  ];

  pendingTasks = [
    { id: 1, title: '审核新上架商品', priority: 'high', completed: false },
    { id: 2, title: '处理退款申请', priority: 'high', completed: false },
    { id: 3, title: '配置双11营销活动', priority: 'medium', completed: true },
    { id: 4, title: '更新库存数量', priority: 'low', completed: false },
    { id: 5, title: '回复用户评价', priority: 'low', completed: false },
  ];

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.dashboardService.getStats().subscribe((data: DashboardStats) => {
      // 使用服务返回的数据更新界面
      console.log('Dashboard data loaded:', data);
      // 这里可以将服务数据与本地数据合并或替换
      // 例如：this.topProducts = data.topProducts;
    });
  }

  getPriorityText(priority: string): string {
    const priorityMap: { [key: string]: string } = {
      high: '高',
      medium: '中',
      low: '低',
    };
    return priorityMap[priority] || priority;
  }

  toggleTask(task: any) {
    task.completed = !task.completed;
  }
}
