import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { LoginModel } from 'src/app/models/patient-models/login-model';
import { PatientRegistrationModel } from 'src/app/models/patient-models/patient-registration-model';

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private apiUrl = 'https://localhost:7119/api/Patient';

  constructor(private http: HttpClient) { }

  registerPatient(patient: PatientRegistrationModel): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, patient);
  }

  login(loginModel: LoginModel): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, loginModel);
  }

  getPatientProfile(userId: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/profile/${userId}`);
  }}
