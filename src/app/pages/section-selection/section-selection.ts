import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SessionService } from '../core/services/session.service';

@Component({
  selector: 'app-section-selection',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './section-selection.component.html',
  styleUrls: ['./section-selection.component.css']
})
export class SectionSelectionComponent {
  predefinedSections = [
    'KM 102 - KM 108',
    'KM 108 - KM 114',
    'KM 114 - KM 120',
    'KM 120 - KM 126',
    'KM 126 - KM 132',
    'KM 132 - KM 138',
  ];

  selectedSection = '';
  customSection = '';
  useCustom = false;
  error = '';

  constructor(private sessionService: SessionService, private router: Router) {}

  selectPredefined(section: string): void {
    this.selectedSection = section;
    this.useCustom = false;
    this.customSection = '';
  }

  toggleCustom(): void {
    this.useCustom = !this.useCustom;
    if (this.useCustom) {
      this.selectedSection = '';
    } else {
      this.customSection = '';
    }
  }

  onCustomInput(): void {
    if (this.customSection.trim()) {
      this.selectedSection = this.customSection.trim();
    } else {
      this.selectedSection = '';
    }
  }

  canContinue(): boolean {
    if (this.useCustom) {
      return this.customSection.trim().length >= 3;
    }
    return this.selectedSection !== '';
  }

  continue(): void {
    const section = this.useCustom ? this.customSection.trim() : this.selectedSection;
    if (!section) {
      this.error = 'Please select or enter a section.';
      return;
    }
    this.sessionService.setSection(section);
    this.router.navigate(['/device-selection']);
  }
}