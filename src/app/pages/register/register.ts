import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { RegisterService } from '../../shared/services/register-service';
import { IRegisterRequest, Result } from '../../core/models/model';

@Component({
  selector: 'app-register',
  template: `<section
    class="grid grid-cols-2 min-h-screen items-center justify-center p-10 max-h-screen mx-auto bg-slate-50"
  >
    <div class="sm:mx-auto sm:w-full sm:max-w-md text-center">
      <div class="inline-flex items-center justify-center w-12 h-12 bg-black rounded-xl mb-4"></div>
      <h2 class="text-3xl font-bold tracking-tight text-slate-900">Create your account</h2>
      <p class="mt-2 text-sm text-slate-600">
        Already have an account?
        <a routerLink="/login" class="font-medium text-black hover:underline underline-offset-4"
          >Sign in</a
        >
      </p>
    </div>

    <form [formGroup]="registerForm">
      <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div class="bg-white py-8 px-4 shadow-sm border border-gray-100 sm:rounded-2xl sm:px-10">
          <form class="space-y-5" action="#" method="POST">
            <div>
              <label for="fullName" class="block text-sm font-medium text-slate-700"
                >Full Name</label
              >
              <input
                formControlName="fullName"
                id="fullName"
                name="fullName"
                type="text"
                required
                class="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-slate-900 placeholder-gray-400 focus:border-black focus:outline-none focus:ring-1 focus:ring-black sm:text-sm"
                placeholder="John Doe"
              />
              <div
                class="text-red-500 text-sm mt-1"
                *ngIf="
                  registerForm.get('fullName')?.invalid && registerForm.get('fullName')?.touched
                "
              >
                Full Name is required
              </div>
            </div>

            <div>
              <label for="email" class="block text-sm font-medium text-slate-700"
                >Email Address</label
              >
              <input
                formControlName="email"
                id="email"
                name="email"
                type="email"
                required
                class="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-slate-900 placeholder-gray-400 focus:border-black focus:outline-none focus:ring-1 focus:ring-black sm:text-sm"
                placeholder="you@example.com"
              />
              <div
                class="text-red-500 text-sm mt-1"
                *ngIf="registerForm.get('email')?.invalid && registerForm.get('email')?.touched"
              >
                Email is required
              </div>
            </div>

            <div>
              <label for="password" class="block text-sm font-medium text-slate-700"
                >Password</label
              >
              <input
                formControlName="password"
                id="password"
                name="password"
                type="password"
                required
                class="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-slate-900 placeholder-gray-400 focus:border-black focus:outline-none focus:ring-1 focus:ring-black sm:text-sm"
                placeholder="••••••••"
              />
              <div
                class="text-red-500 text-sm mt-1"
                *ngIf="
                  registerForm.get('password')?.invalid && registerForm.get('password')?.touched
                "
              >
                Password is required
              </div>
            </div>

            <div>
              <label for="role" class="block text-sm font-medium text-slate-700"
                >Account Role</label
              >
              <select
                formControlName="role"
                id="role"
                name="role"
                class="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-slate-900 focus:border-black focus:outline-none focus:ring-1 focus:ring-black sm:text-sm appearance-none bg-white"
              >
              <option selected disabled value="">------ Select Role ------</option>
                <option value="manager">Manager</option>
                <option value="admin">Administrator</option>
              </select>
              <div
                class="text-red-500 text-sm mt-1"
                *ngIf="registerForm.get('role')?.invalid && registerForm.get('role')?.touched"
              >
                Role is required
              </div>
            </div>

            <div class="grid">
              <div class="flex items-center">
                <input
                  formControlName="isActive"
                  id="isActive"
                  name="isActive"
                  type="checkbox"
                  class="h-4 w-4 rounded border-gray-300 text-black focus:ring-black"
                />
                <label for="isActive" class="ml-2 block text-sm text-slate-600">
                  I agree to the <a href="#" class="text-black hover:underline">Terms of Service</a>
                </label>
              </div>
              <div
                class="text-red-500 text-sm mt-1"
                *ngIf="
                  registerForm.get('isActive')?.invalid && registerForm.get('isActive')?.touched
                "
              >
                You must agree to the terms
              </div>
            </div>

            <div>
              <button
                (click)="onSubmit()"
                type="button"
                class="flex w-full justify-center rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition-all active:scale-[0.98]"
              >
                Create Account
              </button>
            </div>
          </form>

          <!-- Social login options (commented out for now) -->
          <!-- <div class="mt-6">
          <div class="relative">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-200"></div>
            </div>
            <div class="relative flex justify-center text-sm uppercase">
              <span class="bg-white px-2 text-slate-400">Or continue with</span>
            </div>
          </div>

          <div class="mt-6">
            <button
              class="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-gray-50 transition-colors"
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
    </form>
  </section>`,
  imports: [RouterLink, ReactiveFormsModule, CommonModule],
})
export class Register implements OnInit {
  protected readonly fb = inject(FormBuilder);
  protected readonly registerService = inject(RegisterService);
  protected readonly usersList = signal<Result[]>([]);
  protected router = inject(Router);

  registerForm = this.fb.nonNullable.group({
    userId: [0],
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    role: ['', Validators.required],
    isActive: [false, Validators.requiredTrue],
  });

  loadUsers() {
    this.registerService.getRegister().subscribe({
      next: (response:any) => {
        this.usersList.set(response.result);
      },
      error: (error) => {
        console.error('Registration load failed', error);
      },
    });
  }

  onSubmit() {
    if (this.registerForm.valid) {
      const value = this.registerForm.value;
      console.log(this.registerForm.value);
      this.registerService.createRegister(value as Omit<IRegisterRequest, 'userId'>).subscribe({
        next: () => {
          this.router.navigate(['/login']);
          this.registerForm.reset();
        },
        error: (error) => {
          console.error('Registration failed', error);
        },
      });
    } else {
      console.log('Form is invalid');
      this.registerForm.markAllAsTouched(); // Mark all fields as touched to show validation errors
    }
  }

  ngOnInit(): void {
    this.loadUsers();
  }
}