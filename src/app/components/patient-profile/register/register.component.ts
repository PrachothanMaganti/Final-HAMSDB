import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PatientRegistrationModel } from 'src/app/models/patient-models/patient-registration-model';
import { PatientService } from 'src/app/services/patient-profile/patient.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  patient: PatientRegistrationModel = {
    name: '',
    dateOfBirth: '',
    email: '',
    password: ''
  };

  constructor(private patientService: PatientService, private router: Router) { }

  onSubmit() {
    this.patientService.registerPatient(this.patient).subscribe(response => {
      window.alert('User is registered');
      this.router.navigate(['/login']); 
    });
  }

}
