import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AppointmentDto } from 'src/app/models/appointments/appointmentDto';
import { AppointmentService } from 'src/app/services/appointments/appointment.service';
import { DoctorScheduleService } from 'src/app/services/doctor-schedule/doctor-schedule.service';
import { TimeSlot } from 'src/app/models/doctor-schedule/time-slot';

@Component({
  selector: 'app-manage-appointment',
  templateUrl: './manage-appointment.component.html',
  styleUrls: ['./manage-appointment.component.css']
})

export class ManageAppointmentComponent implements OnInit {
  appointment: AppointmentDto = {
    appointmentID: 0,
    patientID: 0,
    doctorId: 0,
    appointmentDate: '',
    status: null,
    timeSlotID: 0
  };

  doctors = [
    { id: 10001, name: 'Dr. Smith' },
    { id: 10002, name: 'Dr. Johnson' },
    { id: 10003, name: 'Dr. Prachodan' },
    { id: 10004, name: 'Dr. Harris' },
    { id: 10005, name: 'Dr. Williams' },
    { id: 10006, name: 'Dr. Lee' }
  ];

  selectedDoctorId = 0;
  selectedTimeSlotId = 0;
  availableTimeSlots: TimeSlot[] = [];

  constructor(private appointmentService: AppointmentService) {}

  ngOnInit(): void {
    const patientID = Number(sessionStorage.getItem('PatientID'));
    this.appointment.patientID = patientID;
  }

  onDoctorSelect(): void {
    this.appointmentService.getDoctorScheduleById(this.selectedDoctorId).subscribe(slots => {
      this.availableTimeSlots = slots.filter(slot => !slot.isBooked);
    });
  }

  onTimeSlotSelect(slotId: number): void {
    const slot = this.availableTimeSlots.find(s => s.timeSlotID === slotId);
    if (slot) {
      this.appointment.appointmentDate = slot.date;
      this.appointment.timeSlotID = slot.timeSlotID;
    }
  }

  bookAppointment(): void {
    this.appointment.doctorId = this.selectedDoctorId;
    if(!this.appointment.status){
      this.appointment.status = "Scheduled";
    }

    this.appointmentService.bookAppointment(this.appointment).subscribe(() => {
      alert('Appointment booked successfully!');
      this.resetForm();
    });
  }

  resetForm(): void {
    this.appointment = {
      appointmentID: 0,
      patientID: Number(sessionStorage.getItem('PatientID')),
      doctorId: 0,
      appointmentDate: '',
      status: null,
      timeSlotID: 0
    };
    this.selectedDoctorId = 0;
    this.selectedTimeSlotId = 0;
    this.availableTimeSlots = [];
  }
}