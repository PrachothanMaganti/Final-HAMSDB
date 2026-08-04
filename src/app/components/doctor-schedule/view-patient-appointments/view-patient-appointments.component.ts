import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AppointmentDto } from 'src/app/models/appointments/appointmentDto';
import { TimeSlot } from 'src/app/models/doctor-schedule/time-slot';
import { DoctorScheduleService } from 'src/app/services/doctor-schedule/doctor-schedule.service';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-view-patient-appointments',
  templateUrl: './view-patient-appointments.component.html',
  styleUrls: ['./view-patient-appointments.component.css']
})
export class ViewPatientAppointmentsComponent implements OnInit {
  patientAppointments: AppointmentDto[] = [];
  patientID: number = 0;
  doctorProfile: any;
  userId!: string;

  constructor(
    private scheduleService: DoctorScheduleService,
    private cdr: ChangeDetectorRef
  ){
    const token = sessionStorage.getItem('token');
      if (token){
        const decodedToken: any = jwtDecode(token);
        this.userId = decodedToken.nameid;
        console.log(this.userId);
      }
    }
  bookedSlots: TimeSlot[] = [];

  ngOnInit(): void {
    if(this.userId){
      this.scheduleService.getDoctorProfile(this.userId).subscribe(
        profile => {
          this.doctorProfile = profile;
          const doctorId = this.doctorProfile.doctorID;
          console.log("DoctorID : ", doctorId);
          sessionStorage.setItem('DoctorId',doctorId);
          console.log(this.doctorProfile);
          this.scheduleService.getDoctorTimeSlotsById(doctorId).subscribe(slots => {
            this.bookedSlots = slots
              .filter(slot => slot.isBooked)
              .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
          });
          this.cdr.detectChanges();
        },
        error => {
          console.error("Error Fetching Doctor details",error);
        }
      )
    }
  }
}
