import { Component, computed, inject, input, signal } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { httpResource } from "@angular/common/http";
import { ApiEndpoints, BaseUrl } from "../../core/const/api-consts";
import { CommonModule, DatePipe } from "@angular/common";
import { InquiryResponse, InquiryResult, InquiryService } from "../services/inquiry-service";

@Component({
    selector: "app-detailed-inquiry",
    template:`<div class="min-h-screen bg-gray-50 p-4 md:p-8">
  <div class="max-w-4xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
    
    <div class="px-6 py-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
      <div class="flex items-center gap-3">
        <span class="text-sm font-semibold text-gray-500 tracking-wider uppercase">Inquiry #{{ inquiry()?.inquiryId }}</span>
        <span [ngClass]="{
          'bg-yellow-100 text-yellow-700': inquiry()?.status === 'Pending',
          'bg-green-100 text-green-700': inquiry()?.status === 'Resolved'
        }" class="px-3 py-1 rounded-full text-xs font-bold uppercase">
          {{ inquiry()?.status }}
        </span>
      </div>
      <button class="text-gray-400 hover:text-gray-600">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <!-- <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="Integrity check... (X icon)" /> -->
        </svg>
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3">
      
      <div class="md:col-span-2 p-6 border-b md:border-b-0 md:border-r border-gray-200">
        <h1 class="text-2xl font-bold text-gray-900 mb-4">{{ inquiry()?.subject }}</h1>
        
        <div class="space-y-6">
          <div>
            <h4 class="text-xs font-semibold text-gray-400 uppercase mb-2 tracking-wide">Message Body</h4>
            <div class="bg-gray-50 rounded-lg p-4 text-gray-700 leading-relaxed italic border border-gray-100">
              "{{ inquiry()?.messageBody }}"
            </div>
          </div>

          @if (inquiry()?.imagePath) {
            <div>
              <h4 class="text-xs font-semibold text-gray-400 uppercase mb-2 tracking-wide">Attachment</h4>
              <div class="relative group rounded-lg overflow-hidden border border-gray-200">
                <img [src]="'https://localhost:7183/files/'+inquiry()?.imagePath"
                     class="w-full h-auto object-cover max-h-96 transition-transform duration-300 group-hover:scale-105" 
                     alt="Inquiry attachment">
              </div>
            </div>
          }
        </div>
      </div>

      <div class="bg-gray-50/50 p-6 space-y-8">
        <div>
          <h4 class="text-xs font-semibold text-gray-400 uppercase mb-3 tracking-wide">Customer</h4>
          <div class="flex items-center gap-3">
            <div class="h-10 w-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
              {{ inquiry()?.customerName?.charAt(0) }}
            </div>
            <div>
              <p class="text-sm font-bold text-gray-900">{{ inquiry()?.customerName }}</p>
              <p class="text-xs text-gray-500 truncate">{{ inquiry()?.customerEmail }}</p>
            </div>
          </div>
        </div>

        <div>
          <h4 class="text-xs font-semibold text-gray-400 uppercase mb-2 tracking-wide">Assigned Agent</h4>
          <div class="flex items-center gap-2 text-sm text-gray-700">
             <span class="w-2 h-2 rounded-full bg-blue-500"></span>
             ID: {{ inquiry()?.assignedToUserId }}
          </div>
        </div>

        <div class="pt-4 border-t border-gray-200 space-y-4">
          <div>
            <h4 class="text-xs font-semibold text-gray-400 uppercase mb-1 tracking-wide">Created</h4>
            <p class="text-sm text-gray-600">{{ inquiry()?.createdAt | date:'MMM dd, yyyy • hh:mm a' }}</p>
          </div>
          
          @if (inquiry()?.resolvedAt) {
            <div>
              <h4 class="text-xs font-semibold text-gray-400 uppercase mb-1 tracking-wide">Resolved</h4>
              <p class="text-sm text-green-600 font-medium">{{ inquiry()?.resolvedAt | date:'MMM dd, yyyy • hh:mm a' }}</p>
            </div>
          }
        </div>

        @if(inquiry()?.status !== 'Resolved') {
          <div class="pt-6">
          <button (click)="markResolved()" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors shadow-sm">
            Mark as Resolved
          </button>
        </div>
        }
      </div>

    </div>
  </div>
</div>`,
    imports: [DatePipe, CommonModule]
})
export class DetailedInquiryComponent {

  private readonly activatedRoute = inject(ActivatedRoute);
  private inquiry_service = inject(InquiryService);
  
  // 1. Create a Signal for the ID. 
  // Initializing from snapshot handles the first load.
  protected inquiryID = signal<number | null>(
    Number(this.activatedRoute.snapshot.paramMap.get('id')) || null
  );

  // 2. Pass a function to httpResource that reads the signal.
  // When inquiryID() changes, httpResource automatically re-fetches!
  private readonly inquiryResource = httpResource<Root>(() => 
    this.inquiryID() ? `${BaseUrl}/inquiry/${this.inquiryID()}` : undefined
  );

  // 3. Computed signal for the result
  protected inquiry = computed(() => this.inquiryResource.value()?.result);

  ngOnInit() {
  }

  markResolved() {
    this.inquiry_service.updateInquiry(this.inquiry()!,this.inquiryID()!).subscribe((res)=>{
        if(res.success) {
          this.inquiry()!.status = "Resolved";
          this.inquiry()!.resolvedAt = new Date().toISOString();
        }
    })
  }
}

export interface Root {
  success: boolean
  message: string
  result: Result
}

export interface Result {
  inquiryId: number
  customerName: string
  customerEmail: string
  subject: string
  messageBody: string
  status: string
  assignedToUserId: number
  imagePath: any
  createdAt: string
  resolvedAt: string
}