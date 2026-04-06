import { HttpClient, httpResource } from "@angular/common/http";
import { computed, inject, Injectable } from "@angular/core";
import { ApiEndpoints } from "../../core/const/api-consts";
import { Observable } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class InquiryService{
    private readonly http = inject(HttpClient);

    private serviceResource = httpResource<InquiryResponse>(()=> ApiEndpoints.inquiries);
    service = computed(()=> this.serviceResource.value()?.result ?? [] );

    getServices():Observable<InquiryResult[]> {
        return this.http.get<InquiryResult[]>(ApiEndpoints.inquiries);
    }

    getInquiryById(id: number): Observable<InquiryResponse> {
      return this.http.get<InquiryResponse>(`${ApiEndpoints.inquiries}/${id}`);
    }

    createInquiry(inquiry: Omit<InquiryResult, "inquiryId" | "createdAt" | "resolvedAt">): Observable<InquiryResponse> {
        return this.http.post<InquiryResponse>(ApiEndpoints.inquiries, inquiry);
    }

    createInquiryFormData(inquiry: FormData): Observable<InquiryResponse> {
        return this.http.post<InquiryResponse>(ApiEndpoints.inquiries, inquiry);
    }

    updateInquiry(inquiry: Request, id:number): Observable<InquiryResponse> {
        return this.http.put<InquiryResponse>(`${ApiEndpoints.inquiries}/${id}`, inquiry);
    }

    deleteInquiry(inquiryId: number): Observable<InquiryResponse> {
        return this.http.delete<InquiryResponse>(`${ApiEndpoints.inquiries}/${inquiryId}`);
    }
}


export interface Request {
  inquiryId: number
  customerName: string
  customerEmail: string
  subject: string
  messageBody: string
  status: string
  assignedToUserId: number
}

export interface InquiryResponse {
  success: boolean
  message: string
  result: InquiryResult[]
}

export interface InquiryResult {
  inquiryId: number
  customerName: string
  customerEmail: string
  subject: string
  messageBody: string
  status: string
  assignedToUserId: number
  imagePath?: File
  createdAt?: string
  resolvedAt?: string
  agentName: string
}