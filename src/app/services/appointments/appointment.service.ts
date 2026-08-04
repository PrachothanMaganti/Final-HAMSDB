import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { AppointmentDto } from 'src/app/models/appointments/appointmentDto';
import { TimeSlot } from 'src/app/models/doctor-schedule/time-slot';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private baseUrl = 'https://localhost:7119/api/Appointment';
 
  constructor(private http: HttpClient) {}

  getDoctorScheduleById(doctorId: number): Observable<TimeSlot[]> {
    return this.http.get<TimeSlot[]>(`https://localhost:7119/api/DoctorSchedule/${doctorId}`);
  }

  bookAppointment(appointment: AppointmentDto): Observable<any> {
    return this.http.post(`${this.baseUrl}/CreateAppointment`, appointment);
  }

  getAppointmentsByPatientId(patientId: number): Observable<AppointmentDto[]> {
    return this.http.get<AppointmentDto[]>(`${this.baseUrl}/GetAppointmentsByPatientId/${patientId}`);
  }

  deleteAppointment(appointmentId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/DeleteAppointment/${appointmentId}`);
  }
}