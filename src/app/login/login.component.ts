import { Component } from '@angular/core';
import { FormGroup , FormControl , Validators} from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../shared/services/auth.service';
import { dataOfLoginUser } from './../interfaces';

Router
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})

export class LoginComponent {

  constructor(private _AuthService:AuthService ,private _Router:Router ){}



  loginForm:FormGroup = new FormGroup({
    email:new FormControl(null ,[Validators.required , Validators.email]),
    password:new FormControl(null ,[Validators.required , Validators.pattern(/^[A-Z]/)]),
  })


  dataOfLoginUser!:dataOfLoginUser ;
  users:any [] = [];

  ngOnInit(): void {
    let usersData = localStorage.getItem('users')
    if (usersData !== null) {
      this.users = JSON.parse(usersData);
    }


  }

  submitLogin(formInfo: FormGroup) {
    let message = '';

    for (let i = 0; i < this.users.length; i++) {
      if (formInfo.value.email == this.users[i].email && formInfo.value.password == this.users[i].password) {
        this.dataOfLoginUser = this.users[i];
        message = 'success';
      }
    }

    if (message == 'success') {
      localStorage.setItem('userData', JSON.stringify(this.dataOfLoginUser));
      this._AuthService.setUserData();

      // جلب سلة التسوق الخاصة بالمستخدم
      this.loadUserCart(this.dataOfLoginUser.email);

      // توجيه المستخدم إلى الصفحة المناسبة
      if (this._AuthService.isAdmin()) {
        this._Router.navigate(['/view']);
      } else {
        this._Router.navigate(['/products']);
      }
    } else {
      window.alert('email or password wrong');
    }
  }

  // دالة لجلب سلة التسوق الخاصة بالمستخدم ووضعها في localStorage
  loadUserCart(email: string) {
    let carts = JSON.parse(localStorage.getItem("carts") || "[]");

    for (let i = 0; i < carts.length; i++) {
      if (carts[i][0]?.email === email) {
        localStorage.setItem("items", JSON.stringify(carts[i][1])); // وضع سلة المستخدم في localStorage
        console.log("تم تحميل سلة التسوق للمستخدم:", carts[i][1]);
        return;
      }
    }

    // إذا لم تكن هناك سلة للمستخدم، ضع سلة فارغة
    localStorage.setItem("items", JSON.stringify([]));
    console.log("لا توجد سلة لهذا المستخدم، تم تعيين سلة فارغة.");
  }




}
