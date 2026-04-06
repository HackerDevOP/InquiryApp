import { HttpClient, httpResource } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { ApiEndpoints } from "../../core/const/api-consts";
import { Observable } from "rxjs";
import { IRegisterRequest, IResponseUser } from "../../core/models/model";
@Injectable({
    providedIn: 'root'
})
export class RegisterService {
    private readonly http = inject(HttpClient);

    getRegister():Observable<IResponseUser[]> {
        return this.http.get<IResponseUser[]>(ApiEndpoints.register);
    }    

    getRegisterById(userId:number):Observable<IResponseUser[]> {
        return this.http.get<IResponseUser[]>(`${ApiEndpoints.register}/${userId}`);
    }

    createRegister(register:Omit<IRegisterRequest, "userId">): Observable<IResponseUser> {
        return this.http.post<IResponseUser>(ApiEndpoints.register, register);    
    }

    updateRegister(register:IRegisterRequest): Observable<IResponseUser> {
        return this.http.put<IResponseUser>(ApiEndpoints.register, register);
    }

    deleteRegister(userId:number): Observable<IResponseUser> {
        return this.http.delete<IResponseUser>(`${ApiEndpoints.register}/${userId}`);
    }
}

export interface Root {
  success: boolean
  message: string
  result: Result
}

export interface Result {
  userId: number
  fullName: string
  email: string
  passwordHash: string
  role: string
  isActive: boolean
  createdAt: string
  inquiries: Inquiry[]
}

export interface Inquiry {
  inquiryId: number
  customerName: string
  customerEmail: string
  subject: string
  messageBody: string
  status: string
  assignedToUserId: number
  createdAt: string
  resolvedAt: Date
  imagePath: File
  assignedToUser: string
}