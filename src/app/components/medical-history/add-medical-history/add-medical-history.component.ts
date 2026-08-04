import { Component } from '@angular/core';


import { Router } from '@angular/router';
import { MedicalHistory } from 'src/app/models/medical-histories/medical-histories';
import { MedicalHistoryService } from 'src/app/services/medical-history/medical-histories.service';
 
@Component({
  selector: 'app-medical-history-add',
  templateUrl: './add-medical-history.component.html',
  styleUrls: ['./add-medical-history.component.css']
})
export class MedicalHistoryAddComponent {
  medicalHistory: MedicalHistory = {
    historyID: 0,
    patientID: 0,
    diagnosis: '',
    treatment: '',
    dateOfVisit: new Date()
  };
 
  constructor(
    private medicalHistoryService: MedicalHistoryService,
    private router: Router
  ) {}
  
  onAdd(): void {
    this.medicalHistoryService.addMedicalHistory(this.medicalHistory).subscribe(
      () => {
        alert('Medical history added successfully!');
        this.router.navigate(['/medical-history-list']);
      },
      (error) => {
        console.error('Error adding medical history:', error);
        alert('Failed to add medical history. Please try again.');
      }
    );
  }
}