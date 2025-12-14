import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product, ProductQueryParams, PagedResponse }
import { ProductService } from '../../services/product.service';
import { from } from 'rxjs';


@Component({
  selector: 'app-product-list',
  imports: [],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList implements OnInit {

  ngOnInit(): void {
    
  }

}
