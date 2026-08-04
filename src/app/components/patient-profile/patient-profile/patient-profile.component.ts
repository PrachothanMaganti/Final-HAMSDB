import { ChangeDetectorRef, Component } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
import { PatientService } from 'src/app/services/patient-profile/patient.service';

@Component({
  selector: 'app-patient-profile',
  templateUrl: './patient-profile.component.html',
  styleUrls: ['./patient-profile.component.css']
})
export class PatientProfileComponent {
  patientProfile: any;
  userId!: string;

  constructor(
    private patientService : PatientService,
    private cdr: ChangeDetectorRef
  ){
    const token = sessionStorage.getItem('token');
    if (token){
      const decodedToken: any = jwtDecode(token);
      this.userId = decodedToken.nameid;
      console.log(this.userId);
    }
  }

  ngOnInit(){
    if (this.userId){
      this.patientService.getPatientProfile(this.userId).subscribe(
        profile => {
          this.patientProfile = profile;
          const patId = this.patientProfile.PatientID;
          console.log(patId);
          sessionStorage.setItem('PatientID', patId);
          console.log(this.patientProfile);
          this.cdr.detectChanges();
        },
        error => {
          console.error("Error Fetching patient profile", error);
        }
      );
    }
  }
}
