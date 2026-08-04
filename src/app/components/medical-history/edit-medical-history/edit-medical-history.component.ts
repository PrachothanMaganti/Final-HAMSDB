import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { MedicalHistory } from 'src/app/models/medical-histories/medical-histories';
import { MedicalHistoryService } from 'src/app/services/medical-history/medical-histories.service';

 
@Component({
  selector: 'app-medical-history-edit',
  templateUrl: './edit-medical-history.component.html',
  styleUrls: ['./edit-medical-history.component.css']
})
export class MedicalHistoryEditComponent implements OnInit {
  medicalHistory: MedicalHistory = {
    historyID: 0,
    patientID: 0,
    diagnosis: '',
    treatment: '',
    dateOfVisit: new Date()
  };
 
  constructor(
    private route: ActivatedRoute,
    private medicalHistoryService: MedicalHistoryService,
    private router: Router
  ) {}
 
  ngOnInit(): void {
    const historyId = +this.route.snapshot.params['id']; // Get historyId from route params
    this.loadMedicalHistory(historyId);
  }
 
  loadMedicalHistory(historyId: number): void {
    this.medicalHistoryService.getMedicalHistoryById(historyId).subscribe(
      (data) => {
        this.medicalHistory = data; // Load the existing data
      },
      (error) => {
        console.error('Error loading medical history:', error);
      }
    );
  }
 
  onSave(): void {
    this.medicalHistoryService.updateMedicalHistory(this.medicalHistory.historyID, this.medicalHistory).subscribe(
      () => {
        alert('Medical history updated successfully!');
        this.router.navigate(['/medical-history-list']); // Navigate back to the list page
      },
      (error) => {
        console.error('Error updating medical history:', error);
      }
    );
  }
}
 
 