import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LocationPanel } from './location-panel';

describe('LocationPanel', () => {
  let component: LocationPanel;
  let fixture: ComponentFixture<LocationPanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LocationPanel],
    }).compileComponents();

    fixture = TestBed.createComponent(LocationPanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
