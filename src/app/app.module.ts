import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { RegisterComponent } from './components/patient-profile/register/register.component';
import { LoginComponent } from './components/patient-profile/login/login.component';
import { PatientProfileComponent } from './components/patient-profile/patient-profile/patient-profile.component';
import { HeaderComponent } from './components/common/header/header.component';
import { FooterComponent } from './components/common/footer/footer.component';
import { FormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { IndexPreLoginComponent } from './components/common/index-pre-login/index-pre-login.component';
import { AuthGuard } from './authguard';
import { AuthService } from './services/auth/auth.service';
import { AuthInterceptor } from './interceptor/auth.interceptor';
import { ManageAppointmentComponent } from './components/appointment/manage-appointment/manage-appointment.component';
import { ListAppointmentComponent } from './components/appointment/list-appointment/list-appointment.component';
import { MedicalHistoryAddComponent } from './components/medical-history/add-medical-history/add-medical-history.component';
import { MedicalHistoryEditComponent } from './components/medical-history/edit-medical-history/edit-medical-history.component';
import { MedicalHistoryListComponent } from './components/medical-history/list-medical-history/list-medical-history.component';
import { NotificationListComponent } from './components/notification/list-notification/list-notification.component';
import { AddDoctorAvailabilityComponent } from './components/doctor-schedule/add-doctor-availability/add-doctor-availability.component';
import { ViewDoctorAvailabilityComponent } from './components/doctor-schedule/view-doctor-availability/view-doctor-availability.component';
import { ViewPatientAppointmentsComponent } from './components/doctor-schedule/view-patient-appointments/view-patient-appointments.component';

@NgModule({
  declarations: [
    AppComponent,
    RegisterComponent,
    LoginComponent,
    PatientProfileComponent,
    HeaderComponent,
    FooterComponent,
    IndexPreLoginComponent,
    ManageAppointmentComponent,
    ListAppointmentComponent,
    MedicalHistoryAddComponent,
    MedicalHistoryEditComponent,
    MedicalHistoryListComponent,
    NotificationListComponent,
    AddDoctorAvailabilityComponent,
    ViewDoctorAvailabilityComponent,
    ViewPatientAppointmentsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [AuthGuard, AuthService,
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
],
  bootstrap: [AppComponent]
})
export class AppModule { }
