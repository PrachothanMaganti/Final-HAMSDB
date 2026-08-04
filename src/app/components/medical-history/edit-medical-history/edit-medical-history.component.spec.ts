import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicalHistoryEditComponent } from './edit-medical-history.component';

describe('EditMedicalHistoryComponent', () => {
  let component: MedicalHistoryEditComponent;
  let fixture: ComponentFixture<MedicalHistoryEditComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MedicalHistoryEditComponent]
    });
    fixture = TestBed.createComponent(MedicalHistoryEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
