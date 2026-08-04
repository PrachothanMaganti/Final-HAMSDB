import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/patient-profile/login/login.component';
import { RegisterComponent } from './components/patient-profile/register/register.component';
import { PatientProfileComponent } from './components/patient-profile/patient-profile/patient-profile.component';
import { AuthGuard } from './authguard';
import { IndexPreLoginComponent } from './components/common/index-pre-login/index-pre-login.component';
import { ManageAppointmentComponent } from './components/appointment/manage-appointment/manage-appointment.component';
import { ListAppointmentComponent } from './components/appointment/list-appointment/list-appointment.component';
import { MedicalHistoryAddComponent } from './components/medical-history/add-medical-history/add-medical-history.component';
import { MedicalHistoryEditComponent } from './components/medical-history/edit-medical-history/edit-medical-history.component';
import { MedicalHistoryListComponent } from './components/medical-history/list-medical-history/list-medical-history.component';
import { NotificationListComponent } from './components/notification/list-notification/list-notification.component';
import { ViewPatientAppointmentsComponent } from './components/doctor-schedule/view-patient-appointments/view-patient-appointments.component';
import { ViewDoctorAvailabilityComponent } from './components/doctor-schedule/view-doctor-availability/view-doctor-availability.component';
import { AddDoctorAvailabilityComponent } from './components/doctor-schedule/add-doctor-availability/add-doctor-availability.component';
const routes: Routes = [
  {path:'', redirectTo: 'home', pathMatch: 'full'},
  {path: 'home', component: IndexPreLoginComponent},
  {path: 'login', component: LoginComponent},
  {path: 'register', component: RegisterComponent},
  {path: 'profile', component: PatientProfileComponent, canActivate: [AuthGuard]},
  {path: 'manage-appointment', component: ManageAppointmentComponent, canActivate: [AuthGuard]},
  {path: 'manage-appointment/:id', component: ManageAppointmentComponent, canActivate: [AuthGuard]},
  {path: 'list-appointment', component: ListAppointmentComponent, canActivate: [AuthGuard]},
  { path: 'medical-history-list', component: MedicalHistoryListComponent, canActivate: [AuthGuard] },
  { path: 'medical-history-add', component: MedicalHistoryAddComponent, canActivate: [AuthGuard] },
  { path: 'medical-history-edit/:id', component: MedicalHistoryEditComponent, canActivate: [AuthGuard] },
  { path: 'notification', component: NotificationListComponent, canActivate: [AuthGuard]},
  { path: 'doctor-view-patient-appointments', component: ViewPatientAppointmentsComponent, canActivate: [AuthGuard] },
  { path: 'view-doctor-availability', component: ViewDoctorAvailabilityComponent, canActivate: [AuthGuard] },
  { path: 'add-doctor-availability', component: AddDoctorAvailabilityComponent, canActivate: [AuthGuard] }

];



@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})


export class AppRoutingModule { 
  
}
