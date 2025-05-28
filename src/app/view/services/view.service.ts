import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments.ts/environment';

@Injectable({
  providedIn: 'root'
})
export class ViewService {

  constructor( private HttpClient:HttpClient ) { }



}
