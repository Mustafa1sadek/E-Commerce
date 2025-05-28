
  import { Component, OnInit, ElementRef, AfterViewInit, DoCheck, OnDestroy } from '@angular/core';
  import { FormsModule } from '@angular/forms';
  import { CartsService } from '../../services/carts.service';
import { User } from '../../../interfaces';
import { AuthService } from '../../../shared/services/auth.service';
import { Subscription } from 'rxjs';


  @Component({
    selector: 'app-cart',
    templateUrl: './cart.component.html',
    styleUrls: ['./cart.component.scss']
  })



  export class CartComponent implements OnInit   {
    constructor( private _CartsService:CartsService , private AuthService:AuthService){}
    cart:any[] = [];
    carts:any[] = [];
    cartOfUser:any[] = [];
    total:number=0;
    success:boolean = false;
    dataOfUser!:User



    ngOnInit(): void {
      this.dataOfUser = JSON.parse(localStorage.getItem("userData") || "{}");
      this.carts = JSON.parse(localStorage.getItem("carts") || "[]");
      this.cart = JSON.parse(localStorage.getItem("items") || "[]");
      // if (this.dataOfUser?.email ) { this.reloadCartOfUser();  }
      this.getTotal();
      this.saveCart();
      this.checkAndSaveUserCart();
    }

// checkAndSaveUserCart() {
//   this.carts = JSON.parse(localStorage.getItem("carts") || "[]");
//   let flag = true;
//   for (let i = 0; i < this.carts.length; i++) {
//       if (this.cartOfUser[0]?.email === this.carts[i][0]?.email) {
//           flag = false;
//           console.log("المستخدم موجود بالفعل:", this.carts[i][0].email);
//           break;
//       }
//   }
//   if (flag) {
//     this.carts.push(this.cartOfUser);
//     localStorage.setItem("carts", JSON.stringify(this.carts));
//   }
// this.saveCart()
// }

checkAndSaveUserCart() {
  // نعيد تحميل السلة المخزنة لجميع المستخدمين
  this.carts = JSON.parse(localStorage.getItem("carts") || "[]");

  let flag = true;  // متغير لمعرفة إذا كانت السلة موجودة للمستخدم

  // التحقق إذا كانت السلة موجودة للمستخدم
  for (let i = 0; i < this.carts.length; i++) {
    if (this.cartOfUser[0]?.email === this.carts[i][0]?.email) {
      flag = false;
      console.log("المستخدم موجود بالفعل:", this.carts[i][0].email);
      break;
    }
  }

  // إذا لم تكن السلة موجودة، نضيف السلة الجديدة للمستخدم
  if (flag) {
    this.carts.push(this.cartOfUser);
    localStorage.setItem("carts", JSON.stringify(this.carts));
  }

  // حفظ السلة في localStorage
  this.saveCart();
}



reloadCartOfUser() {
  // نعيد تحميل السلة المخزنة لجميع المستخدمين
  this.carts = JSON.parse(localStorage.getItem("carts") || "[]");
  let cartFound = false;

  for (let i = 0; i < this.carts.length; i++) {
    if (this.carts[i][0]?.email === this.dataOfUser?.email) {
      this.cart = this.carts[i][1];
      cartFound = true;
      break;
    }
  }
  if (!cartFound) {
    this.cart = [];  // سلة فارغة
  }

  // حفظ السلة في localStorage
  localStorage.setItem("items", JSON.stringify(this.cart));
  console.log("السلة الخاصة بالمستخدم:", this.cart);
}


// reloadCartOfUser(){
//   this.carts = JSON.parse(localStorage.getItem("carts") || "[]");

//   for (let i = 0; i < this.carts.length; i++) {
//     if (this.carts[i][0]?.email === this.cartOfUser[0]?.email) {
//       this.cart = this.carts[i][1];
//       localStorage.setItem("items", JSON.stringify(this.cart));
//       console.log( this.cart,"اخيرا");

//     }
//   }
// }


// updateCarts() {
//   this.carts = JSON.parse(localStorage.getItem("carts") || "[]");
//   this.cartOfUser = [
//     this.dataOfUser,
//     this.cart
//   ];
//   let flag = true;
//   for (let i = 0; i < this.carts.length; i++) {
//     if (this.carts[i][0]?.email === this.dataOfUser?.email) {
//       this.cart = this.carts[i][1];
//       this.saveCart();
//     }
//   }
//   if (flag) {
//     this.carts.push(this.cartOfUser);
//   }
//   localStorage.setItem("carts", JSON.stringify(this.carts));
// }


// updateCarts() {
//   this.carts = JSON.parse(localStorage.getItem("carts") || "[]");
//   let flag = true;
//   for (let i = 0; i < this.carts.length; i++) {
//     if (this.carts[i][0]?.email === this.dataOfUser?.email) {
//       this.carts[i][1] = this.cart; // تعديل السلة الخاصة بالمستخدم
//       flag = false;
//       break;
//     }
//   }
//   if (flag) {
//     this.carts.push([this.dataOfUser, this.cart]); // إضافة سلة جديدة إذا لم يكن هناك سلة للمستخدم
//   }
//   localStorage.setItem("carts", JSON.stringify(this.carts)); // حفظ السلة في localStorage
// }

updateCarts() {
  this.carts = JSON.parse(localStorage.getItem("carts") || "[]");
  let flag = true;

  // البحث عن سلة المستخدم وتحديثها
  for (let i = 0; i < this.carts.length; i++) {
    if (this.carts[i][0]?.email === this.dataOfUser?.email) {
      this.carts[i][1] = this.cart;  // تعديل السلة الخاصة بالمستخدم
      flag = false;
      break;
    }
  }

  // إذا كانت السلة جديدة، نضيفها
  if (flag) {
    this.carts.push([this.dataOfUser, this.cart]);
  }

  // حفظ السلة في localStorage
  localStorage.setItem("carts", JSON.stringify(this.carts));
}


// saveCart() {
//   // حفظ السلة المحدثة في localStorage
//   localStorage.setItem("items", JSON.stringify(this.cart));

//   // تحديث السلة الخاصة بالمستخدم في localStorage
//   this.cartOfUser = [this.dataOfUser, this.cart]; // تحديث cartOfUser مع التغييرات الجديدة
//   this.updateCarts();  // تحديث carts في localStorage
// }


saveCart() {
  // حفظ السلة المحدثة في localStorage
  localStorage.setItem("items", JSON.stringify(this.cart));

  // تحديث السلة الخاصة بالمستخدم في localStorage
  this.cartOfUser = [this.dataOfUser, this.cart]; // تحديث cartOfUser مع التغييرات الجديدة
  this.updateCarts();  // تحديث carts في localStorage
}


  getTotal() {
    this.total = 0;
    for (let i = 0; i < this.cart.length; i++) {
      let quantity = this.cart[i].item.quantity || 1;
      let price = this.cart[i].item.price || 0;
      this.total += price * quantity;
    }
  }

  validateQuantity() {
    for (let i = 0; i < this.cart.length; i++) {
      if (this.cart[i].item.quantity < 1) {
        this.cart[i].item.quantity = 1;
      }
    }
    this.saveCart();
    this.getTotal();
  }

  increaseQuantity(index: number) {
    this.cart[index].item.quantity++;
    this.saveCart();
    this.getTotal();
  }

  decreaseQuantity(index: number) {
    if (this.cart[index].item.quantity > 1) {
      this.cart[index].item.quantity--;
    }
    this.saveCart();
    this.getTotal();
  }

  updateQuantity(index: number) {
    if (this.cart[index].item.quantity < 1) {
      this.cart[index].item.quantity = 1;
    }
    this.saveCart();
    this.getTotal();
  }


  removeItem(index: number){
    this.cart.splice(index,1);
    this.saveCart();

    this.getTotal();
  }

  claerAll(){
    this.cart = [];
    this.saveCart();

    this.getTotal();
  }


  addCart() {
    let oldCarts = JSON.parse(localStorage.getItem("carts2") || "[]");
    let newCart = [this.dataOfUser, this.cart, new Date().toISOString()];
    oldCarts.push(newCart);
    localStorage.setItem("carts2", JSON.stringify(oldCarts));
  }









  }

