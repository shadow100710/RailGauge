import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LatestReadings } from './latest-readings';

describe('LatestReadings', () => {
  let component: LatestReadings;
  let fixture: ComponentFixture<LatestReadings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LatestReadings],
    }).compileComponents();

    fixture = TestBed.createComponent(LatestReadings);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
