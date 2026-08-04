import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TimeSlot } from 'src/app/models/doctor-schedule/time-slot';
import { DoctorScheduleService } from 'src/app/services/doctor-schedule/doctor-schedule.service';

@Component({
  selector: 'app-view-doctor-availability',
  templateUrl: './view-doctor-availability.component.html',
  styleUrls: ['./view-doctor-availability.component.css']
})
export class ViewDoctorAvailabilityComponent implements OnInit {
  timeSlots: TimeSlot[] = [];
  selectedSlot: TimeSlot | null = null;
  showForm = false;
  isEditMode = false;

  constructor(
    private scheduleService: DoctorScheduleService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.fetchSlots();
  }

  fetchSlots(): void {
    const doctorId: number = Number(sessionStorage.getItem('DoctorId')); // or dynamically get from dropdown or other logic
    this.scheduleService.getDoctorTimeSlotsById(doctorId).subscribe(slots => {
      this.timeSlots = slots;
    });
  }

  openCard(slot: TimeSlot): void {
    this.selectedSlot = { ...slot };
    this.isEditMode = false;
    this.showForm = true;
  }

  closeCard(): void {
    this.selectedSlot = null;
    this.showForm = false;
  }

  enableEdit(): void {
    this.isEditMode = true;
  }

  openAddForm(): void {
    this.router.navigate(['/add-doctor-availability']);
  }

  saveChanges(): void {
    if (this.selectedSlot) {
      this.scheduleService.updateAvailability([this.selectedSlot]).subscribe(() => {
        this.fetchSlots();
        this.closeCard();
      });
    }
  }

  deleteSlot(): void {
    if (this.selectedSlot) {
      this.scheduleService.deleteTimeSlot(this.selectedSlot.timeSlotID).subscribe(() => {
        this.fetchSlots();
        this.closeCard();
      });
    }
  }
}

