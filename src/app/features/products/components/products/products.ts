import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: '上架' | '下架';
  createdAt: string;
}

@Component({
  selector: 'app-products',
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products implements OnInit {
  products: Product[] = [];
  displayedProducts: Product[] = [];
  categories: string[] = [
    '电子产品',
    '服装鞋帽',
    '家居用品',
    '食品饮料',
    '美妆护肤',
  ];
  searchKeyword = '';
  selectedCategory = '';
  selectedStatus = '';
  currentPage = 1;
  pageSize = 10;
  total = 0;
  selectAll = false;
  selectedIds = new Set<string>();

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    // 模拟数据
    this.products = Array.from({ length: 100 }, (_, i) => ({
      id: `P${String(i + 1).padStart(6, '0')}`,
      name: `商品 ${i + 1}`,
      category: this.categories[i % this.categories.length],
      price: Math.floor(Math.random() * 1000) + 100,
      stock: Math.floor(Math.random() * 100),
      status: Math.random() > 0.3 ? '上架' : '下架',
      createdAt: `2023-10-${String((i % 30) + 1).padStart(2, '0')}`,
    }));

    this.filterProducts();
  }

  filterProducts() {
    let filtered = [...this.products];

    if (this.searchKeyword) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(this.searchKeyword.toLowerCase())
      );
    }

    if (this.selectedCategory) {
      filtered = filtered.filter((p) => p.category === this.selectedCategory);
    }

    if (this.selectedStatus) {
      filtered = filtered.filter((p) => p.status === this.selectedStatus);
    }

    this.total = filtered.length;
    this.updateDisplayedProducts(filtered);
  }

  updateDisplayedProducts(filtered: Product[]) {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.displayedProducts = filtered.slice(start, end);
  }

  onSearch() {
    this.currentPage = 1;
    this.filterProducts();
  }

  get totalPages() {
    return Math.ceil(this.total / this.pageSize);
  }

  getPageNumbers() {
    const pages = [];
    const maxPages = 5;
    let start = Math.max(1, this.currentPage - 2);
    let end = Math.min(this.totalPages, start + maxPages - 1);

    if (end - start + 1 < maxPages) {
      start = Math.max(1, end - maxPages + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  }

  changePage(page: number) {
    this.currentPage = page;
    this.filterProducts();
  }

  toggleSelectAll() {
    if (this.selectAll) {
      this.displayedProducts.forEach((p) => this.selectedIds.add(p.id));
    } else {
      this.selectedIds.clear();
    }
  }

  toggleSelect(productId: string) {
    if (this.selectedIds.has(productId)) {
      this.selectedIds.delete(productId);
    } else {
      this.selectedIds.add(productId);
    }
    this.selectAll = this.selectedIds.size === this.displayedProducts.length;
  }

  addProduct() {
    // 跳转到添加商品页面
    alert('跳转到添加商品页面');
  }

  editProduct(product: Product) {
    // 跳转到编辑页面
    alert(`编辑商品: ${product.name}`);
  }

  viewProduct(product: Product) {
    // 跳转到商品详情页
    this.router.navigate([`/products/${product.id}`]);
  }

  toggleStatus(product: Product) {
    product.status = product.status === '上架' ? '下架' : '上架';
  }

  batchDelete() {
    if (confirm(`确定要删除选中的 ${this.selectedIds.size} 个商品吗？`)) {
      this.products = this.products.filter((p) => !this.selectedIds.has(p.id));
      this.selectedIds.clear();
      this.selectAll = false;
      this.filterProducts();
    }
  }

  batchUpdateStatus(status: '上架' | '下架') {
    this.products.forEach((p) => {
      if (this.selectedIds.has(p.id)) {
        p.status = status;
      }
    });
    this.selectedIds.clear();
    this.selectAll = false;
    this.filterProducts();
  }
  get endIndex(): number {
    return Math.min(this.currentPage * this.pageSize, this.total);
  }
}
