import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth/auth.service';
import { NotificationService } from 'src/app/services/notification/notification.service';
import {jwtDecode} from 'jwt-decode';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  isLoggedIn = false;
  username: string | null = null;
  patientId: number | null = null;
  appComponent: any;
  notificationCount: number = 0;
  isAdmin = false; // Add this field

  constructor(private authService: AuthService, private router: Router, private notificationService: NotificationService) { }

  ngOnInit(): void {
    this.isLoggedIn = this.authService.isLoggedIn();
    
    const token = sessionStorage.getItem('token');
    if (token) {
      const decodedToken: any = jwtDecode(token);
      console.log(decodedToken)
      const roles = decodedToken.role;
      this.isAdmin = roles.includes('ADMIN');
    }

    const patientId = sessionStorage.getItem('PatientID') ?? '';
    this.notificationService.getNotifications(patientId).subscribe((notifications) => {
      this.notificationCount = notifications.length;
    });
  }

  onLogoutClick() {
    this.authService.logout();
    this.isLoggedIn = false;
    this.router.navigate(['home']);
  }

  onLoginClick() {
    this.appComponent.onLoginClick();
  }

  redirectToMyProfile(){
    this.router.navigate(['profile']);
  }

  redirectToViewDoctor(){
    this.router.navigate(['view-doctor-availability'])
  }
}
