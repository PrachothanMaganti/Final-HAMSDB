import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { MedicalHistory } from 'src/app/models/medical-histories/medical-histories';
 
@Injectable({
  providedIn: 'root'
})
export class MedicalHistoryService {
  private apiUrl = 'https://localhost:7119/api/MedicalHistory'; // Update this URL with your backend API
 
  constructor(private http: HttpClient) {}
 
  // Get all medical histories
  getAllMedicalHistories(): Observable<MedicalHistory[]> {
    return this.http.get<MedicalHistory[]>(`${this.apiUrl}/GetAllMedicalHistories`).pipe(
      catchError(this.handleError)
    );
  }
 
  // Get medical history by patient ID
  getMedicalHistoryByPatientId(patientId: number): Observable<MedicalHistory[]> {
    return this.http.get<MedicalHistory[]>(`${this.apiUrl}/GetMedicalHistoryByPatientId/${patientId}`).pipe(
      catchError(this.handleError)
    );
  }
 
  // Get medical history by history ID
  getMedicalHistoryById(historyId: number): Observable<MedicalHistory> {
    return this.http.get<MedicalHistory>(`${this.apiUrl}/history/${historyId}`).pipe(
      catchError(this.handleError)
    );
  }
 
  // Add medical history
  addMedicalHistory(data: MedicalHistory): Observable<any> {
    return this.http.post(`${this.apiUrl}/AddMedicalHistory`, data).pipe(
      catchError(this.handleError)
    );
  }
 
  // Update medical history
  updateMedicalHistory(historyId: number, data: MedicalHistory): Observable<any> {
    return this.http.put(`${this.apiUrl}/UpdateMedicalHistory/${historyId}`, data).pipe(
      catchError(this.handleError)
    );
  }
 
  // Delete medical history
  deleteMedicalHistory(historyId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/DeleteMedicalHistory/${historyId}`).pipe(
      catchError(this.handleError)
    );
  }
 
  // Error handling
  private handleError(error: any): Observable<never> {
    console.error('An error occurred:', error); // Log the error details to the console
 
    // Return an observable with a user-facing error message
    return throwError(() => {
      return new Error(error.error?.message || 'Server error');
    });
  }
 
}
 