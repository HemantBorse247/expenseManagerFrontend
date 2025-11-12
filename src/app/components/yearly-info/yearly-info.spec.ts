import { ComponentFixture, TestBed } from '@angular/core/testing';

import { YearlyInfo } from './yearly-info';

describe('YearlyInfo', () => {
  let component: YearlyInfo;
  let fixture: ComponentFixture<YearlyInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [YearlyInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(YearlyInfo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
