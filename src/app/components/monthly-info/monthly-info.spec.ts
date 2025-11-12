import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlyInfo } from './monthly-info';

describe('MonthlyInfo', () => {
  let component: MonthlyInfo;
  let fixture: ComponentFixture<MonthlyInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MonthlyInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MonthlyInfo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
