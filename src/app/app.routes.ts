import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  // GROUP 1: Pages WITH Navbar
  {
    path: '',
    loadComponent: () => import('./core/components/navbar/navbar').then((m) => m.Navbar),
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      {
        path: 'home',
        loadComponent: () => import('./pages/home/home').then((m) => m.Home),
      },
      {
        path: 'inquiry',
        loadComponent: () => import('./pages/inquiry/inquiry').then((m) => m.Inquiry),
      },
      {
        path: 'inquiry-list',
        loadComponent: () => import('./pages/inquiry/inquiry-list').then((m) => m.InquiryList),
        canActivate: [authGuard],
      },
      {
        path: 'inquiry/:id', // The colon makes 'id' a parameter
        loadComponent: () =>
          import('./shared/components/detailed-inquiry').then((m) => m.DetailedInquiryComponent),
        // canActivate: [authGuard],
      },
      {
        path: 'about-us',
        loadComponent: () => import('./pages/about-us/about-us').then((m) => m.AboutUs),
      },
    ],
  },

  // GROUP 2: Pages WITHOUT Navbar (Auth Layout)
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register').then((m) => m.Register),
  },
];
