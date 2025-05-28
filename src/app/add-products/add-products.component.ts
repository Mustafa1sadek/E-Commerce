import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../products/services/products.service';
import { product } from './../products/models/product';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';


@Component({
  selector: 'app-add-products',
  templateUrl: './add-products.component.html',
  styleUrls: ['./add-products.component.scss']
})
export class AddProductsComponent {
  cart:any[] = [];
  cartss:any[] = [];
  cartOfUser:any[] = [];
  products:product[]=[];
  Categories:any[] = [];
  carts:any[] = [];
  loading!:boolean;
  base64:any = '';
  isModalVisible: boolean = false;

form!:FormGroup


  constructor(private _ProductsService:ProductsService , private build:FormBuilder){}

  ngOnInit(): void {
    this.form = this.build.group({
      title:['' , Validators.required],
      price: ['' , Validators.required] ,
      discripition:  ['' , Validators.required],
      image: ['' , Validators.required],
      category: ['' , Validators.required]
    })
    this.getAllProducts();
    this.getAllCategories();
    (localStorage.getItem('items') == null)? this.carts = [] : this.carts = JSON.parse(localStorage.getItem('items')!);
    console.log(this.products);



  }

  getAllProducts(){
    this.loading = true;
    this._ProductsService.getAllProducts().subscribe((response:any) =>{
      this.products = response ;
      this.loading = false;
      console.log(this.products);
    })
  }


  getAllCategories(){
    this.loading = true;
    this._ProductsService.getAllCategories().subscribe((response:any) =>{
      this.Categories = response ;
      this.loading = false;
      console.log(this.Categories);
    })
  }

  filterCategory(event:any){
    let value = event.target.value;
    if ( value == 'all') {
      this.getAllProducts()
    }
    else{
      this.getProductsCategory(value);
    }
  }

  getProductsCategory(keyword:string){
    this.loading = true;
    this._ProductsService.getProductsByCategory(keyword).subscribe((response:any)=>{
      this.products = response ;
      this.loading = false;
      console.log(this.Categories);
    })
  }

  getSlectedCategory(event:any){

  }

  getImagePath(event:any){
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    this.base64 = reader.result;
  }



toggleModal() {
  this.isModalVisible = !this.isModalVisible;
}


}






