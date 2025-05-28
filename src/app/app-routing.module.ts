import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AllProductsComponent } from './products/components/all-products/all-products.component';
import { ProductsDetailsComponent } from './products/components/products-details/products-details.component';
import { CartComponent } from './carts/components/cart/cart.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { AuthGuard } from './auth.guard';
import { ViewComponent } from './view/view.component';
import { AdminGuard } from './admin.guard';
import { AddProductsComponent } from './add-products/add-products.component';
ViewComponent

const routes: Routes = [

  {path:'' , redirectTo:'products' , pathMatch:'full' },
  {path:'view' , canActivate:[AdminGuard] , component:ViewComponent },
  {path:'addProduct' , canActivate:[AdminGuard] , component:AddProductsComponent },
  {path:'login' ,  component:LoginComponent },
  {path:'register' , component:RegisterComponent },
  {path:'products' , canActivate:[AuthGuard] , component:AllProductsComponent },
  {path:'details/:id' , canActivate:[AuthGuard] , component:ProductsDetailsComponent },
  {path:'cart' , canActivate:[AuthGuard] ,  component:CartComponent },

  {path:'**' , redirectTo:'products' , pathMatch:'full' },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

