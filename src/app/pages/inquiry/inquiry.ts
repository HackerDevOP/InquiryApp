import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { InquiryService } from '../../shared/services/inquiry-service';
import { httpResource } from '@angular/common/http';
import { IResponseUser } from '../../core/models/model';
import { ApiEndpoints } from '../../core/const/api-consts';

@Component({
  selector: 'app-inquiry',
  template: `<section class="min-h-screen bg-slate-50 py-4 px-6 sm:py-24">
    <div class="grid grid-cols-2 gap-x-10 mx-auto p-10">
      <div class="mb-12 flex flex-col justify-center text-start">
        <h1 class="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Submit an Inquiry
        </h1>
        <p class="mt-4 text-lg text-slate-600">
          Have a question or need technical support? Fill out the form below and our team will get
          back to you within 24 hours.
        </p>
      </div>

      <form
        [formGroup]="inquiryForm"
        enctype="multipart/form-data"
        class="space-y-2 border border-gray-200 p-6 rounded-xl"
      >
        <div class="grid grid-cols-1 gap-y-2 gap-x-8 sm:grid-cols-2">
          <div>
            <label for="customerName" class="block text-sm font-semibold text-slate-900"
              >Full Name</label
            >
            <input
              formControlName="customerName"
              type="text"
              name="customerName"
              id="customerName"
              autocomplete="name"
              required
              class="mt-2.5 block w-full rounded-xl border border-gray-200 px-4 py-3 text-slate-900 shadow-sm focus:border-black focus:ring-1 focus:ring-black sm:text-sm transition-all placeholder:text-gray-400"
              placeholder="Jane Doe"
            />
            <div
              *ngIf="
                inquiryForm.get('customerName')?.invalid && inquiryForm.get('customerName')?.touched
              "
              class="text-red-500 text-sm"
            >
              Please enter a valid name (2-100 characters).
            </div>
          </div>

          <div>
            <label for="customerEmail" class="block text-sm font-semibold text-slate-900"
              >Email Address</label
            >
            <input
              formControlName="customerEmail"
              type="email"
              name="customerEmail"
              id="customerEmail"
              autocomplete="email"
              required
              class="mt-2.5 block w-full rounded-xl border border-gray-200 px-4 py-3 text-slate-900 shadow-sm focus:border-black focus:ring-1 focus:ring-black sm:text-sm transition-all placeholder:text-gray-400"
              placeholder="jane@company.com"
            />
            <div
              *ngIf="
                inquiryForm.get('customerEmail')?.invalid &&
                inquiryForm.get('customerEmail')?.touched
              "
              class="text-red-500 text-sm"
            >
              Please enter a valid email address.
            </div>
          </div>

          <div class="sm:col-span-2">
            <label for="subject" class="block text-sm font-semibold text-slate-900">Subject</label>
            <input
              formControlName="subject"
              type="text"
              name="subject"
              id="subject"
              required
              class="mt-2.5 block w-full rounded-xl border border-gray-200 px-4 py-3 text-slate-900 shadow-sm focus:border-black focus:ring-1 focus:ring-black sm:text-sm transition-all placeholder:text-gray-400"
              placeholder="How can we help you?"
            />
            <div
              *ngIf="inquiryForm.get('subject')?.invalid && inquiryForm.get('subject')?.touched"
              class="text-red-500 text-sm"
            >
              Subject is required (5-200 characters).
            </div>
          </div>

          <div class="sm:col-span-2">
            <label for="messageBody" class="block text-sm font-semibold text-slate-900"
              >Message</label
            >
            <textarea
              formControlName="messageBody"
              name="messageBody"
              id="messageBody"
              rows="5"
              required
              class="mt-2.5 block w-full rounded-xl border border-gray-200 px-4 py-3 text-slate-900 shadow-sm focus:border-black focus:ring-1 focus:ring-black sm:text-sm transition-all placeholder:text-gray-400"
              placeholder="Describe your inquiry in detail..."
            ></textarea>
            <div
              *ngIf="
                inquiryForm.get('messageBody')?.invalid && inquiryForm.get('messageBody')?.touched
              "
              class="text-red-500 text-sm"
            >
              Message is required (10-1000 characters).
            </div>
          </div>

          <div class="col-span-2">            
            <select
              formControlName="assignedToUserId"
              class="block w-full px-4 py-3 text-gray-700 bg-slate-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all cursor-pointer appearance-none"
            >
              <option value="" disabled selected>---select an option---</option>
              @for (item of users(); track $index) {
                <option [value]="item.userId">{{ item.fullName.toUpperCase() }}</option>
              }
            </select>           
              <div
                *ngIf="inquiryForm.get('AssignedToUserId')?.invalid && inquiryForm.get('AssignedToUserId')?.touched"
                class="text-red-500 text-sm"
              >
                Please select a user to assign the inquiry to.
              </div>
            <div
              class="absolute inset-y-0 right-0 flex items-center px-2 pt-5 pointer-events-none text-gray-400"
            >
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>

          <div>
            <input
              type="file"
              name="file"
              accept="image/png,image/jpeg,image/jpg,image/gif"
              (change)="uploadFile($event)"
              class="mt-2.5 block w-full text-sm text-gray-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-sm file:font-semibold
                    file:bg-black file:text-white
                    hover:file:bg-gray-800
                    cursor-pointer
                    rounded-xl border border-gray-200 px-4 py-2 shadow-sm
                    focus:border-black focus:ring-1 focus:ring-black transition-all"
            />
            <div
              *ngIf="inquiryForm.get('imagePath')?.invalid && inquiryForm.get('imagePath')?.touched"
              class="text-red-500 text-sm"
            >
              Please upload a PNG, JPG, or GIF image.
            </div>
          </div>

          
        </div>
        <div class="pt-4">
          <button
            (click)="Inquiry()"
            type="button"
            class="block w-full rounded-xl bg-black px-8 py-4 text-center text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition-all active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            Send Inquiry
          </button>
        </div>
      </form>
    </div>
  </section>`,
  imports: [ReactiveFormsModule, CommonModule],
})
export class Inquiry {
  protected fb = inject(FormBuilder);
  private inquiryService = inject(InquiryService);
  // protected readonly InquiryList = this.inquiryService.service;
  private readonly usersResource = httpResource<IResponseUser>(() => ApiEndpoints.register);
  users = computed(() => this.usersResource.value()?.result ?? []);

  inquiryForm = this.fb.group({
    customerName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    customerEmail: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(200)]],
    messageBody: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(1000)]],
    assignedToUserId: [0, [Validators.required]],
    imagePath: [null as File | null],
  });

  uploadFile(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    const control = this.inquiryForm.get('imagePath');

    if (!control) {
      return;
    }

    if (file) {
      const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif'];
      if (!allowedTypes.includes(file.type)) {
        control.setErrors({ invalidType: true });
        control.setValue(null);
      } else {
        control.setValue(file);
        control.updateValueAndValidity();
      }
    } else {
      control.setValue(null);
      control.updateValueAndValidity();
    }
  }

  Inquiry() {
    if (this.inquiryForm.valid) {
      const file = this.inquiryForm.get('imagePath')?.value as File | null;
      const formValue = this.inquiryForm.value as {
        customerName: string;
        customerEmail: string;
        subject: string;
        messageBody: string;
        assignedToUserId: number;
        imagePath: File | null;
      };
      const formData = new FormData();

      formData.append('customerName', formValue.customerName);
      formData.append('customerEmail', formValue.customerEmail);
      formData.append('subject', formValue.subject);
      formData.append('assignedToUserId', formValue.assignedToUserId.toString());
      formData.append('messageBody', formValue.messageBody);
      if (file) {
        formData.append('file', file, file.name);
      }

      this.inquiryService.createInquiryFormData(formData).subscribe({
        next: (response) => {
          console.log('Inquiry submitted', response);
          this.inquiryForm.reset();
        },
        error: (error) => {
          console.error('Failed to submit inquiry', error);
        },
      });
    } else {
      this.inquiryForm.markAllAsTouched();
    }
  }
}