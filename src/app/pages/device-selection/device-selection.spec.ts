import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeviceSelection } from './device-selection';

describe('DeviceSelection', () => {
  let component: DeviceSelection;
  let fixture: ComponentFixture<DeviceSelection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeviceSelection],
    }).compileComponents();

    fixture = TestBed.createComponent(DeviceSelection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
