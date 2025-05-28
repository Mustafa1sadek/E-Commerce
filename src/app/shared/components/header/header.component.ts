import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
AuthService
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {

  isLogin:boolean = false;
  isAdmin:boolean = false;
  constructor(private _AuthService:AuthService){}


  ngOnInit(): void {

    this._AuthService.userData.subscribe(()=>{
      if (this._AuthService.userData.getValue() != null) {
        this.isLogin = true;
        if (this._AuthService.data.email == "mostafa@gmail.com" ) {
          this.isAdmin = true;
        }
        else{
          this.isAdmin = false;
        }
      }
      else{
        this.isLogin = false;
      }
    })
  }

  clickLogOut():void{
    this._AuthService.logOut();
  }


}
