import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { Injectable,  } from '@angular/core';
import { catchError } from 'rxjs/operators'; 
import { Notification } from 'src/app/models/notification/notification-model';
 
@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private apiUrl = 'https://localhost:7119/api/Notifications';
  constructor(private http: HttpClient) {}
 
  getNotifications(patientId: string): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.apiUrl}/GetNotificationsByPatientId/${patientId}`);
  }
 
  deleteNotification(notificationId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/GetNotificationsByPatientId/${notificationId}`)
  }
}