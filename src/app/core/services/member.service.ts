// src/app/core/services/member.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { 
  User, 
  UserSummary, 
  UserQueryParams, 
  UserStats 
} from '../types/user.interface';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MemberService {
  private apiUrl = `${environment.apiUrl}/members`;

  constructor(private http: HttpClient) {}

  // 获取会员列表（简略信息）
  getMembers(params: UserQueryParams): Observable<UserSummary[]> {
    let httpParams = new HttpParams();
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          value.forEach(val => {
            httpParams = httpParams.append(`${key}[]`, val);
          });
        } else {
          httpParams = httpParams.set(key, value.toString());
        }
      }
    });

    return this.http.get<UserSummary[]>(this.apiUrl, { params: httpParams });
  }

  // 获取会员详情
  getMember(id: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }

  // 更新会员信息
  updateMember(id: string, member: Partial<User>): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, member);
  }

  // 更新会员状态
  updateMemberStatus(id: string, status: string): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/${id}/status`, { status });
  }

  // 获取会员统计数据
  getMemberStats(): Observable<UserStats> {
    return this.http.get<UserStats>(`${this.apiUrl}/stats`);
  }

  // 导出会员数据
  exportMembers(options: any): Observable<Blob> {
    return this.http.post(`${this.apiUrl}/export`, options, {
      responseType: 'blob'
    });
  }

  // 批量操作会员
  batchOperation(ids: string[], operation: string, data?: any): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/batch`, {
      ids,
      operation,
      data
    });
  }

  // 获取会员地址列表
  getMemberAddresses(userId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${userId}/addresses`);
  }

  // 获取会员积分记录
  getMemberPoints(userId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${userId}/points`);
  }

  // 获取会员订单记录
  getMemberOrders(userId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${userId}/orders`);
  }
}