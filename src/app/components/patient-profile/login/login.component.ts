import { Component } from '@angular/core';
import { LoginModel } from 'src/app/models/patient-models/login-model';
import { PatientService } from 'src/app/services/patient-profile/patient.service';
import {jwtDecode} from 'jwt-decode';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginModel: LoginModel = {
    email: '',
    password: ''
  };
  showAlert: boolean = false;

  constructor(private patientService: PatientService, private router: Router) { }

  onSubmit() {
    this.patientService.login(this.loginModel).subscribe(response => {
      const token = response.token;
      sessionStorage.setItem('token', token); // Store the token in sessionStorage
      
      console.log(token);
      
      // Decode the token to extract userId and roles
      const decodedToken: any = jwtDecode(token);
      console.log(decodedToken);
      const userId = decodedToken.nameid; // Assuming the token contains userId as 'nameid'
      const roles = decodedToken.role; // Assuming the token contains roles as 'roles'
      sessionStorage.setItem('roles', roles); // Store roles in sessionStorage

      // Show the alert
      this.showAlert = true;
      setTimeout(() => {
        this.showAlert = false;
        if (roles.includes('ADMIN')) {
          this.router.navigate(['/doctor-view-patient-appointments']);
        } else {
          this.router.navigate(['/profile']);
        }
      }, 1000); // Hide the alert after 1 second
    });
  }
}
