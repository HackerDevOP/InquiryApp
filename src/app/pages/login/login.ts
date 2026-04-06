import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import { AuthService } from '../../shared/services/auth-service';
import { StorageKeys } from '../../core/const/api-consts';

@Component({
  selector: 'app-login',
  template: `<section
    class="bg-gray-50 min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8"
  >
    <div class="sm:mx-auto sm:w-full sm:max-w-md text-center">
      <div
        class="inline-flex items-center justify-center w-12 h-12 bg-black rounded-xl mb-4 shadow-sm"
      ></div>
      <h2 class="text-3xl font-bold tracking-tight text-slate-900">Welcome back</h2>
      <p class="mt-2 text-sm text-slate-600">
        Don't have an account?
        <a routerLink="/register" class="font-medium text-black hover:underline underline-offset-4"
          >Create one for free</a
        >
      </p>
    </div>

    <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
      <div class="bg-white py-8 px-4 shadow-sm border border-gray-100 sm:rounded-2xl sm:px-10">
        <form class="space-y-6" [formGroup]="loginForm">
          <div>
            <label for="email" class="block text-sm font-medium text-slate-700"
              >Email Address</label
            >
            <div class="mt-1">
              <input
                formControlName="email"
                id="email"
                name="email"
                type="email"
                autocomplete="email"
                required
                class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-slate-900 placeholder-gray-400 focus:border-black focus:outline-none focus:ring-1 focus:ring-black sm:text-sm transition-all"
                placeholder="name@company.com"
              />
              <div>
                <div *ngIf="loginForm.get('email')?.touched && loginForm.get('email')?.invalid" class="text-red-500 text-sm mt-1">
                  <div *ngIf="loginForm.get('email')?.errors?.['required']">Email is required.</div>
                  <div *ngIf="loginForm.get('email')?.errors?.['email']">Please enter a valid email address.</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div class="flex items-center justify-between">
              <label for="password" class="block text-sm font-medium text-slate-700"
                >Password</label
              >
              <div class="text-sm">
                <a routerLink="/" class="font-medium text-slate-500 hover:text-black transition-colors"
                  >Forgot password?</a
                >
              </div>
            </div>
            <div class="mt-1">
              <input
                formControlName="password"
                id="password"
                name="password"
                type="password"
                autocomplete="current-password"
                required
                class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-slate-900 placeholder-gray-400 focus:border-black focus:outline-none focus:ring-1 focus:ring-black sm:text-sm transition-all"
                placeholder="••••••••"
              />
              <div>
                <div *ngIf="loginForm.get('password')?.touched && loginForm.get('password')?.invalid" class="text-red-500 text-sm mt-1">
                  <div *ngIf="loginForm.get('password')?.errors?.['required']">Password is required.</div>
                  <div *ngIf="loginForm.get('password')?.errors?.['minlength']">Password must be at least 6 characters long.</div>
                </div>
              </div>
            </div>
          </div>
            <!-- remember me  checkbox-->
          <!-- <div class="flex items-center">
            <input
              id="remember-me"
              name="remember-me"
              type="checkbox"
              class="h-4 w-4 rounded border-gray-300 text-black focus:ring-black"
            />
            <label for="remember-me" class="ml-2 block text-sm text-slate-600">
              Remember me for 30 days
            </label>
          </div> -->

          <div>
            <button
              type="button"
              (click)="onSubmit()"
              class="flex w-full justify-center rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition-all active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              Sign In
            </button>
          </div>
        </form>
        <!-- Social login options (commented out for now) -->
        <!-- <div class="mt-6">
          <div class="relative">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-100"></div>
            </div>
            <div class="relative flex justify-center text-xs uppercase">
              <span class="bg-white px-3 text-slate-400 font-medium tracking-wider"
                >Or continue with</span
              >
            </div>
          </div>

          <div class="mt-6">
            <button
              class="flex w-full items-center justify-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-gray-50 hover:border-gray-300 transition-all"
            >
              <svg class="h-5 w-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Google
            </button>
          </div>
        </div> -->
      </div>
    </div>
  </section>`,
  imports: [RouterLink, RouterLink, CommonModule, ReactiveFormsModule],
})
export class Login {
  protected fb = inject(FormBuilder);
  private router = inject(Router);
  private authService = inject(AuthService);

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    // rememberMe: [false],
  });

  onSubmit() {
    if (this.loginForm.valid) {
      const value = this.loginForm.value;
      this.authService.login(value.email!, value.password!).subscribe({
        next: (response) => {
          sessionStorage.setItem(StorageKeys.loggedInUser, JSON.stringify(response.result));
          console.log('Login successful:', response);
          this.router.navigateByUrl('/inquiry-list');
        },
        error: (error) => {
          console.error('Login failed:', error);
        },
      });
      
    } else {
      this.loginForm.markAllAsTouched();
    }
  }

}
