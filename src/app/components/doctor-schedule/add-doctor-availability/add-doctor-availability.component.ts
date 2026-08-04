import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TimeSlot } from 'src/app/models/doctor-schedule/time-slot';
import { DoctorScheduleService } from 'src/app/services/doctor-schedule/doctor-schedule.service';

@Component({
  selector: 'app-add-doctor-availability',
  templateUrl: './add-doctor-availability.component.html',
  styleUrls: ['./add-doctor-availability.component.css']
})
export class AddDoctorAvailabilityComponent {
  doctorId: number = Number(sessionStorage.getItem('DoctorId'));

  newSlot: TimeSlot = {
    timeSlotID: 0,
    date: '',
    startTime: '',
    endTime: '',
    isBooked: false,
    patientID: 0,
    isAvailable: true,
    cancelReason: '',
  };

  constructor(
    private scheduleService: DoctorScheduleService,
    private router: Router
  ) {}

  submitSlot(): void {
    const slotList = [this.newSlot]; // API accepts List<TimeSlotDto>
    this.scheduleService.updateAvailability(slotList).subscribe(() => {
      this.router.navigate(['view-doctor-availability']);
    });
  }

  cancel(): void {
    this.router.navigate(['view-doctor-availability']);
  }
}