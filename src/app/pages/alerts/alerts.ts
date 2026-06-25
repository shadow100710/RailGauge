import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlertService } from '../../core/services/alert.service';
import { Alert } from '../../core/models/alert.model';

@Component({
  selector: 'app-alerts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './alerts.html',
  styleUrls: ['./alerts.css']
})
export class AlertsComponent implements OnInit {
  allAlerts: Alert[] = [];
  isLoading = true;
  error = '';
  searchQuery = '';
  filterSeverity = 'all';

  constructor(private alertService: AlertService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.isLoading = true;
    this.alertService.getAlerts().subscribe({
      next: (alerts) => {
        this.allAlerts = alerts;
        this.isLoading = false;
      },
      error: () => {
        this.error = 'Failed to load alerts.';
        this.isLoading = false;
      }
    });
  }

  get filtered(): Alert[] {
    return this.allAlerts.filter(a => {
      const matchSeverity = this.filterSeverity === 'all' || a.severity === this.filterSeverity;
      const matchSearch = !this.searchQuery ||
        a.type.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        a.message.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchSeverity && matchSearch;
    });
  }

  get criticalAlerts(): Alert[] {
    return this.filtered.filter(a => a.severity === 'critical' && !a.resolved);
  }

  get warningAlerts(): Alert[] {
    return this.filtered.filter(a => a.severity === 'warning' && !a.resolved);
  }

  get resolvedAlerts(): Alert[] {
    return this.filtered.filter(a => a.resolved);
  }

  get criticalCount(): number { return this.allAlerts.filter(a => a.severity === 'critical' && !a.resolved).length; }
  get warningCount(): number { return this.allAlerts.filter(a => a.severity === 'warning' && !a.resolved).length; }
}