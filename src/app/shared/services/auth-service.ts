import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { ApiEndpoints } from "../../core/const/api-consts";
import { Observable } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private http = inject(HttpClient);

    login(email: string, password: string):Observable<LoginResponse> {
       return this.http.post<LoginResponse>(ApiEndpoints.login, { email, password });
    }
}

export interface LoginResponse {
    success: boolean;
    message: string;
    result: object
}