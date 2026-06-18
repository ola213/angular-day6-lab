import { Routes } from '@angular/router';
import { Login } from './Component/login/login';
import { Register } from './Component/register/register';
import { Products } from './Component/products/products';
import { Profile } from './Component/profile/profile';
import { SearchProducts } from './Component/search-products/search-products';
import { guestGuard } from './Guards/guest-guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login,
    canActivate: [guestGuard]
  },

  {
    path: 'register',
    component: Register,
    canActivate: [guestGuard]
  },

  {
    path: 'products',
    component: Products
  },
  
  {
    path: 'profile',
    component: Profile
  },
  
  {
    path: 'search-products',
    component: SearchProducts
  }

];