import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLinkActive, Router } from '@angular/router';
import { StorageKeys } from '../../const/api-consts';
import { User } from '../../../shared/utils/extract-user';

@Component({
  selector: 'app-navbar',
  template: `
    <nav 
      
      class="border-b print:hidden border-gray-300 py-4 px-6 sticky top-0 z-50 bg-purple-300/50 backdrop-blur-sm"
    >
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        <div routerLink="/" class="flex items-center gap-2 cursor-pointer">
          <div class="w-8 h-8 bg-black rounded-lg"></div>
          <span class="text-xl font-semibold tracking-tight text-slate-900">Aura</span>
        </div>

        @if (user()?.role == 'manager') {
          <div class="flex space-x-4">
            <a
              routerLink="/inquiry-list"
              routerLinkActive="text-pink-600"
              class="hover:text-black transition-colors"
              >Inquiry List</a
            >
          </div>
        } @else {
          <div class="flex space-x-4">
            <a
              routerLink="/home"
              routerLinkActive="text-pink-600"
              class="hover:text-black transition-colors"
              >Home</a
            >
            <a
              routerLink="/inquiry"
              routerLinkActive="text-pink-600"
              class="hover:text-black transition-colors"
              >Inquiry</a
            >
            <a
              routerLink="/about-us"
              routerLinkActive="text-pink-600"
              class="hover:text-black transition-colors"
              >About Us</a
            >
          </div>
        }

        <div class="flex items-center gap-4">
          @if (user()?.role == 'manager') {
            <h1 class=" text-slate-700">
              Welcome, <span class=" text-slate-600">{{ user()?.fullName?.toUpperCase() }}</span>
            </h1>
            <button
              (click)="logout()"
              class="bg-black text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-slate-800 transition-all shadow-sm"
            >
              Logout
            </button>
          } @else {
            <button
              routerLink="/login"
              class="hidden sm:block text-sm font-medium cursor-pointer text-slate-600 hover:text-black"
            >
              Sign in
            </button>
          }

          <!-- hamburger menu for mobile -->
          <button class="md:hidden p-2 text-slate-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-6 h-6"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
    <div class="container mx-auto">
      <router-outlet />
    </div>
  `,
  imports: [RouterOutlet, RouterLinkWithHref, RouterLinkActive],
})
export class Navbar {
  protected user = signal<User | null>(null);
  protected route = inject(Router);

  constructor() {
    if (StorageKeys.loggedInUser) {
      this.user.set(JSON.parse(sessionStorage.getItem(StorageKeys.loggedInUser) || '{}') as User);
    }
  }

  logout() {
    sessionStorage.removeItem(StorageKeys.loggedInUser);
    this.user.set(null);
    this.route.navigate(['/home']);
  }
}
