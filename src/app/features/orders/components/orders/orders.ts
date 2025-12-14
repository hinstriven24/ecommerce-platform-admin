import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ORDER_STATUS,
  OrderStatus,
  getOrderStatusInfo,
} from '../../constants/order-status.const';

@Component({
  selector: 'app-orders',
  imports: [CommonModule],
  templateUrl: './orders.html',
  styleUrl: './orders.scss',
})
export class Orders {
  statuses = ORDER_STATUS;

  getStatusBadge(status: OrderStatus) {
    const info = getOrderStatusInfo(status);
    return {
      label: info?.label || status,
      color: info?.color || '#999',
    };
  }
}
