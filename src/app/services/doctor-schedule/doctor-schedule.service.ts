import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Doctor } from 'src/app/models/doctor-schedule/doctor';
import { TimeSlot } from 'src/app/models/doctor-schedule/time-slot';
@Injectable({
  providedIn: 'root'
})
export class DoctorScheduleService {
  private baseUrl = 'https://localhost:7119/api/DoctorSchedule';
  private doctorId: number = Number(sessionStorage.getItem('DoctorId'));

  constructor(private http: HttpClient) {}

  getDoctorProfile(userId: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/profile/${userId}`);
  }

  getAllDoctorSchedules(): Observable<Doctor[]> {
    return this.http.get<Doctor[]>(`${this.baseUrl}/allSchedules`);
  }

  getDoctorTimeSlotsById(doctorId: number): Observable<TimeSlot[]> {
    return this.http.get<TimeSlot[]>(`${this.baseUrl}/${doctorId}`);
  }

  deleteTimeSlot(timeSlotId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${timeSlotId}`);
  }

  updateAvailability(timeSlots: TimeSlot[]): Observable<any> {
    return this.http.put(`${this.baseUrl}/${this.doctorId}`, timeSlots);
  }

  addTimeSlots(timeSlots: TimeSlot[]): Observable<any> {
    return this.http.post(`${this.baseUrl}`, {
      doctorId: this.doctorId,
      availableTimeSlots: timeSlots
    });
  }
}
