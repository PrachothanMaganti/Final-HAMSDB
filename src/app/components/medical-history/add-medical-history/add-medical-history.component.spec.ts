import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicalHistoryAddComponent } from './add-medical-history.component';

describe('AddMedicalHistoryComponent', () => {
  let component: MedicalHistoryAddComponent;
  let fixture: ComponentFixture<MedicalHistoryAddComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MedicalHistoryAddComponent]
    });
    fixture = TestBed.createComponent(MedicalHistoryAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
