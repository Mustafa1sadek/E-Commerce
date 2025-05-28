

import { Component, OnInit } from '@angular/core';



@Component({
  selector: 'app-view',
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.scss']
})
export class ViewComponent implements OnInit {
  carts: any[] = [];
  selectedCart: any = null;
  isModalOpen: boolean = false;


  constructor( ){}

  ngOnInit(): void {

    this.loadCarts();
  }

  loadCarts(): void {
    this.carts = JSON.parse(localStorage.getItem("carts2") || "[]");
  }

  openModal(cart: any): void {
    this.selectedCart = cart;
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  deleteCart(index: number): void {
    if (confirm("Are you sure you want to delete this cart?")) {
      this.carts.splice(index, 1);  // حذف العنصر من المصفوفة
      localStorage.setItem("carts2", JSON.stringify(this.carts)); // تحديث localStorage
    }
  }


}











// import { Component, OnInit, OnDestroy } from '@angular/core';
// import { ViewService } from './services/view.service';
// import { FormBuilder, FormGroup } from '@angular/forms';
// @Component({
//   selector: 'app-view',
//   templateUrl: './view.component.html',
//   styleUrls: ['./view.component.scss']
// })
// export class ViewComponent implements OnInit
// {
//   constructor(private ViewService:ViewService , private FormBuilder:FormBuilder){}
//   carts:any[] = [];
//   form!:FormGroup;


//   ngOnInit(): void {
//     this.carts = JSON.parse(localStorage.getItem("carts2") || "[]");
//   }


// }

