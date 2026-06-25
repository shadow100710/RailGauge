import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectionSelection } from './section-selection';

describe('SectionSelection', () => {
  let component: SectionSelection;
  let fixture: ComponentFixture<SectionSelection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectionSelection],
    }).compileComponents();

    fixture = TestBed.createComponent(SectionSelection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
