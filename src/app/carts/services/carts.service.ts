import { HttpClient } from '@angular/common/http';
import { EnvironmentInjector, Injectable } from '@angular/core';
import { environment } from '../../../environments.ts/environment';


@Injectable({
  providedIn: 'root'
})
export class CartsService {

  constructor(private _HttpClient:HttpClient   ) { }

  createNewCart(model:any){
    return this._HttpClient.post(environment.baseApi + "carts", model)
  }

}
