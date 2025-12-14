import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule,FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  username = '';
  password = '';
  rememberMe = false;
  loading = false;
  error = '';

  constructor(private router: Router) {}

  onSubmit() {
    if (!this.username || !this.password) {
      this.error = '请输入用户名和密码';
      return;
    }

    this.loading = true;
    this.error = '';

    // 模拟登录请求
    setTimeout(() => {
      if (this.username === 'admin' && this.password === 'admin123') {
        localStorage.setItem('admin_token', 'mock_jwt_token');
        this.router.navigate(['/dashboard']);
      } else {
        this.error = '用户名或密码错误';
      }
      this.loading = false;
    }, 1000);
  }
}
