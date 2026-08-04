import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { MedicalHistory } from 'src/app/models/medical-histories/medical-histories';
import { MedicalHistoryService } from 'src/app/services/medical-history/medical-histories.service';

 
@Component({
  selector: 'app-medical-history-list',
  templateUrl: './list-medical-history.component.html',
  styleUrls: ['./list-medical-history.component.css']
})
export class MedicalHistoryListComponent implements OnInit {
  medicalHistories: MedicalHistory[] = [];
 
  constructor(
    private medicalHistoryService: MedicalHistoryService,
    private router: Router
  ) {}
 
  ngOnInit(): void {
    this.loadMedicalHistories();
  }
 
  loadMedicalHistories(): void {
        const patientId = sessionStorage.getItem('PatientID'); // Retrieve PatientID from sessionStorage
        if (patientId) {
          this.medicalHistoryService.getMedicalHistoryByPatientId(+patientId).subscribe(
            (data) => {
              if (Array.isArray(data)) {
                this.medicalHistories = data; // Directly assign if data is an array
              } else {
                this.medicalHistories = [data]; // Wrap the single object in an array
              }
              console.log('Medical Histories loaded:', this.medicalHistories); // Log the appointments array
            },
            (error) => {
              console.error('Error loading Medical Histories:', error);
            }
          );
        } else {
          console.error('PatientID not found in sessionStorage');
        }
      }

  
  onDelete(historyId: number): void {
    if (confirm('Are you sure you want to delete this record?')) {
      this.medicalHistoryService.deleteMedicalHistory(historyId).subscribe(
        () => {
          alert('Medical history deleted successfully!');
          this.loadMedicalHistories(); // Refresh the list
        },
        (error) => {
          console.error('Error deleting medical history:', error);
        }
      );
    }
  }
 
  onEdit(historyId: number): void {
    this.router.navigate(['/medical-history-edit', historyId]); // Navigate to Edit page
  }
}
 
 