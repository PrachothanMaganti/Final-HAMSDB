import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexPreLoginComponent } from './index-pre-login.component';

describe('IndexPreLoginComponent', () => {
  let component: IndexPreLoginComponent;
  let fixture: ComponentFixture<IndexPreLoginComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [IndexPreLoginComponent]
    });
    fixture = TestBed.createComponent(IndexPreLoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
