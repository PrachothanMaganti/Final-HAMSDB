import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
import { Observable, tap } from 'rxjs';
import { LoginModel } from 'src/app/models/patient-models/login-model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://localhost:7119/api/Patient';

  
  
  constructor(private http: HttpClient) { }
  isUserLoggedIn(): boolean{
    const token = sessionStorage.getItem('token');
    return !!token;
  }

  login(loginModel: LoginModel): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, loginModel).pipe(
      tap((response: any) => {
        sessionStorage.setItem('token', response.token);
      })
    );
  }

  logout(): void {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('PatientID');
  }

  getToken(): string | null {
    return sessionStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!sessionStorage.getItem('token');
  }

  getUserIdFromToken(): any {
    const token = sessionStorage.getItem('token');
    if (token) {
      const decodedToken: any = jwtDecode(token);
      return decodedToken.nameid; // Assuming the token contains userId as 'nameid'
    }
    return null;
  }

}
