import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth/auth.service';

@Component({
  selector: 'app-index-pre-login',
  templateUrl: './index-pre-login.component.html',
  styleUrls: ['./index-pre-login.component.css']
})
export class IndexPreLoginComponent {
  isLoggedIn = false;
  appComponent: any;
  

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit(): void {
    this.isLoggedIn = this.authService.isLoggedIn();
  }
  redirectToMyProfile(){
    this.router.navigate(['profile']);
  }
  
}
