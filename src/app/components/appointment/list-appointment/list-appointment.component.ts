import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AppointmentDto } from 'src/app/models/appointments/appointmentDto';
import { AppointmentService } from 'src/app/services/appointments/appointment.service';

@Component({
  selector: 'app-list-appointment',
  templateUrl: './list-appointment.component.html',
  styleUrls: ['./list-appointment.component.css']
})

export class ListAppointmentComponent implements OnInit {
  appointments: AppointmentDto[] = [];

  constructor(private appointmentService: AppointmentService) {}

  ngOnInit(): void {
    const patientID = Number(sessionStorage.getItem('PatientID'));
    this.appointmentService.getAppointmentsByPatientId(patientID).subscribe(data => {
      this.appointments = data;
    });
  }

  deleteAppointment(id: number): void {
    if (confirm('Are you sure you want to delete this appointment?')) {
      this.appointmentService.deleteAppointment(id).subscribe(() => {
        this.appointments = this.appointments.filter(a => a.appointmentID !== id);
      });
    }
  }

  editAppointment(id: number): void {
    alert('Edit functionality not implemented yet. You clicked on appointment ID: ' + id);
  }
}