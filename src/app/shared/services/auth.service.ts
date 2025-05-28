import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';
import { dataOfLoginUser, User } from './../../interfaces';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
   cart:any[] = [];
    carts:any[] = [];
    cartOfUser:any[] = [];
    total:number=0;
    success:boolean = false;
    dataOfUser!:User
  constructor(private _HttpClient:HttpClient , private _Router:Router) {

    if (localStorage.getItem('userData') != null) {
      this.setUserData();
    }
  }
  data!:dataOfLoginUser;
  userData = new BehaviorSubject<dataOfLoginUser | null>(null);

  isAdmin(): boolean {
    return this.userData.getValue()?.email === "mostafa@gmail.com";
  }


  setUserData(): void {
    let userDataString = localStorage.getItem('userData');
    if (userDataString) {
      this.data = JSON.parse(userDataString) ;
      this.userData.next(this.data);
    }
  }




  logOut():void{

    this.saveCart()
    localStorage.removeItem('userData');

    localStorage.removeItem('items');

    this.userData.next(null);

    this._Router.navigate(['/login']);

  }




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


saveCart() {
  // حفظ السلة المحدثة في localStorage
  this.dataOfUser = JSON.parse(localStorage.getItem("userData") || "{}");
  this.carts = JSON.parse(localStorage.getItem("carts") || "[]");
  this.cart = JSON.parse(localStorage.getItem("items") || "[]");
  localStorage.setItem("items", JSON.stringify(this.cart));

  // تحديث السلة الخاصة بالمستخدم في localStorage
  this.cartOfUser = [this.dataOfUser, this.cart]; // تحديث cartOfUser مع التغييرات الجديدة
  this.updateCarts();  // تحديث carts في localStorage
}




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














}




// // import { Injectable } from '@angular/core';
// // import { BehaviorSubject } from 'rxjs';
// // import { Router } from '@angular/router';
// // import { HttpClient } from '@angular/common/http';
// // import { dataOfLoginUser } from './../../interfaces';
// // import { CartComponent } from '../../carts/components/cart/cart.component';
// // CartComponent
// // @Injectable({
// //   providedIn: 'root'
// // })
// // export class AuthService {

// //   constructor(
// //     private _HttpClient: HttpClient,
// //     private _Router: Router,
// //     private cartComponent: CartComponent  // إضافة المكون هنا
// //   ) {
// //     if (localStorage.getItem('userData') != null) {
// //       this.setUserData();
// //     }
// //   }

// //   data!: dataOfLoginUser;
// //   userData = new BehaviorSubject<dataOfLoginUser | null>(null);

// //   isAdmin(): boolean {
// //     return this.userData.getValue()?.email === "mostafa@gmail.com";
// //   }

// //   setUserData(): void {
// //     let userDataString = localStorage.getItem('userData');
// //     if (userDataString) {
// //       this.data = JSON.parse(userDataString);
// //       this.userData.next(this.data);

// //       // استدعاء دالة reloadCartOfUser بعد تحميل بيانات المستخدم
// //       this.cartComponent.reloadCartOfUser();  // هنا نقوم باستدعاء الدالة
// //     }
// //   }

// //   logOut(): void {
// //     localStorage.removeItem('userData');
// //     localStorage.removeItem('items');
// //     this.userData.next(null);
// //     this._Router.navigate(['/login']);
// //   }
// // }



// import { HttpClient } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { BehaviorSubject } from 'rxjs';
// import { Router } from '@angular/router';
// import { dataOfLoginUser } from './../../interfaces';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {

//   constructor(private _HttpClient: HttpClient, private _Router: Router) {
//     if (localStorage.getItem('userData') != null) {
//       this.setUserData();
//     }
//   }

//   data!: dataOfLoginUser;
//   userData = new BehaviorSubject<dataOfLoginUser | null>(null);

//   // خدمة لاكتشاف ما إذا كان المستخدم إداريًا
//   isAdmin(): boolean {
//     return this.userData.getValue()?.email === "mostafa@gmail.com";
//   }

//   // تحديث بيانات المستخدم من localStorage
//   setUserData(): void {
//     let userDataString = localStorage.getItem('userData');
//     if (userDataString) {
//       this.data = JSON.parse(userDataString);
//       this.userData.next(this.data);  // نشر التحديث للمستمعين

//       // إخبار المكونات المستمعة بتحديث بيانات المستخدم
//       console.log("تم تحديث بيانات المستخدم في AuthService");
//     }
//   }

//   // تسجيل الخروج
//   logOut(): void {
//     localStorage.removeItem('userData');
//     localStorage.removeItem('items');
//     this.userData.next(null);
//     this._Router.navigate(['/login']);
//   }
// }


