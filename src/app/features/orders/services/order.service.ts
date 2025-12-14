// src/app/features/orders/services/order.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { 
  Order, 
  OrderQueryParams, 
  OrderStats, 
  PagedResponse,
  RefundInfo,
  ShippingInfo,
  PaymentInfo
} from '../../../core/types/order.interface';

@Injectable({
  providedIn: 'root'  // 仍然是全局单例，只是文件位置不同
})
export class OrderService {
  private apiUrl = `${environment.apiUrl}/orders`;

  constructor(private http: HttpClient) {}

  // 获取订单列表
  getOrders(params: OrderQueryParams): Observable<PagedResponse<Order>> {
    let httpParams = new HttpParams();
    
    // 转换查询参数
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          value.forEach(val => {
            httpParams = httpParams.append(`${key}[]`, val.toString());
          });
        } else if (value instanceof Date) {
          httpParams = httpParams.set(key, value.toISOString());
        } else {
          httpParams = httpParams.set(key, value.toString());
        }
      }
    });

    return this.http.get<PagedResponse<Order>>(this.apiUrl, { params: httpParams })
      .pipe(
        map(response => ({
          ...response,
          data: response.data.map(order => this.parseOrderDates(order))
        }))
      );
  }

  // 获取单个订单详情
  getOrder(id: string): Observable<Order> {
    return this.http.get<Order>(`${this.apiUrl}/${id}`)
      .pipe(map(order => this.parseOrderDates(order)));
  }

  // 创建订单（后台手动创建）
  createOrder(orderData: Partial<Order>): Observable<Order> {
    return this.http.post<Order>(this.apiUrl, orderData);
  }

  // 更新订单信息
  updateOrder(id: string, updates: Partial<Order>): Observable<Order> {
    return this.http.put<Order>(`${this.apiUrl}/${id}`, updates);
  }

  // 更新订单状态
  updateOrderStatus(id: string, status: string): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/${id}/status`, { status });
  }

  // 删除订单（软删除）
  deleteOrder(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // 批量操作订单
  batchOperation(ids: string[], operation: string, data?: any): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/batch`, {
      ids,
      operation,
      data
    });
  }

  // 获取订单统计数据
  getOrderStats(timeRange?: string): Observable<OrderStats> {
    const params = timeRange ? new HttpParams().set('range', timeRange) : undefined;
    return this.http.get<OrderStats>(`${this.apiUrl}/stats`, { params });
  }

  // 导出订单数据
  exportOrders(options: any): Observable<Blob> {
    return this.http.post(`${this.apiUrl}/export`, options, {
      responseType: 'blob'
    });
  }

  // 订单发货
  shipOrder(orderId: string, shippingInfo: ShippingInfo): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/${orderId}/ship`, shippingInfo);
  }

  // 处理退款
  processRefund(orderId: string, refundInfo: RefundInfo): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/${orderId}/refund`, refundInfo);
  }

  // 更新支付信息
  updatePayment(orderId: string, paymentInfo: PaymentInfo): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/${orderId}/payment`, paymentInfo);
  }

  // 打印订单
  printOrder(orderId: string): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${orderId}/print`, {
      responseType: 'blob'
    });
  }

  // 重新发送订单通知
  resendNotification(orderId: string, type: string): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/${orderId}/notify`, { type });
  }

  // 解析日期字段
  private parseOrderDates(order: Order): Order {
    return {
      ...order,
      createdAt: new Date(order.createdAt),
      updatedAt: new Date(order.updatedAt),
      paidAt: order.paidAt ? new Date(order.paidAt) : undefined,
      shippedAt: order.shippedAt ? new Date(order.shippedAt) : undefined,
      completedAt: order.completedAt ? new Date(order.completedAt) : undefined,
      cancelledAt: order.cancelledAt ? new Date(order.cancelledAt) : undefined,
      items: order.items?.map(item => ({
        ...item,
        createdAt: new Date(item.createdAt)
      })),
      shippingInfo: order.shippingInfo ? {
        ...order.shippingInfo,
        shippedAt: order.shippingInfo.shippedAt ? new Date(order.shippingInfo.shippedAt) : undefined,
        deliveredAt: order.shippingInfo.deliveredAt ? new Date(order.shippingInfo.deliveredAt) : undefined,
        trackingDetails: order.shippingInfo.trackingDetails?.map(detail => ({
          ...detail,
          time: new Date(detail.time)
        }))
      } : undefined,
      refundInfo: order.refundInfo ? {
        ...order.refundInfo,
        appliedAt: new Date(order.refundInfo.appliedAt),
        processedAt: order.refundInfo.processedAt ? new Date(order.refundInfo.processedAt) : undefined,
        refundedAt: order.refundInfo.refundedAt ? new Date(order.refundInfo.refundedAt) : undefined
      } : undefined
    };
  }
}