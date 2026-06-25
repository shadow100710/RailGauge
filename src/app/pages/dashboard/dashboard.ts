import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription, interval } from 'rxjs';
import { switchMap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { TelemetryService } from '../../core/services/telemetry.service';
import { AlertService } from '../../core/services/alert.service';
import { SessionService } from '../../core/services/session.service';
import { Telemetry } from '../../core/models/telemetry.model';
import { Alert } from '../../core/models/alert.model';
import { Device } from '../../core/models/device.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy {
  telemetry: Telemetry | null = null;
  alerts: Alert[] = [];
  section = '';
  device: Device | null = null;
  isLoading = true;
  lastUpdated: Date | null = null;
  private subs: Subscription[] = [];
  private pollSub: Subscription | null = null;

  // Thresholds
  readonly GAUGE_STANDARD = 1676;
  readonly GAUGE_WARNING = 6;
  readonly GAUGE_CRITICAL = 10;
  readonly CROSS_LEVEL_WARNING = 15;
  readonly CROSS_LEVEL_CRITICAL = 25;
  readonly TWIST_WARNING = 360;
  readonly TWIST_CRITICAL = 220;

  constructor(
    private telemetryService: TelemetryService,
    private alertService: AlertService,
    private sessionService: SessionService
  ) {}

  ngOnInit(): void {
    this.subs.push(
      this.sessionService.section$.subscribe(s => this.section = s),
      this.sessionService.device$.subscribe(d => this.device = d)
    );
    this.loadInitialData();
    this.startPolling();
  }

  loadInitialData(): void {
    this.isLoading = true;
    this.telemetryService.getLatest().subscribe({
      next: (t) => {
        this.telemetry = t;
        this.lastUpdated = new Date();
        this.isLoading = false;
      },
      error: () => { this.isLoading = false; }
    });
    this.alertService.getAlerts({ limit: 5 }).subscribe({
      next: (a) => this.alerts = a.slice(0, 5),
      error: () => {}
    });
  }

  startPolling(): void {
    this.pollSub = interval(5000).pipe(
      switchMap(() => this.telemetryService.getLatest().pipe(catchError(() => of(null))))
    ).subscribe(t => {
      if (t) {
        this.telemetry = t;
        this.lastUpdated = new Date();
      }
    });
  }

  getGaugeStatus(): 'normal' | 'warning' | 'critical' {
    if (!this.telemetry) return 'normal';
    const deviation = Math.abs(this.telemetry.gauge - this.GAUGE_STANDARD);
    if (deviation >= this.GAUGE_CRITICAL) return 'critical';
    if (deviation >= this.GAUGE_WARNING) return 'warning';
    return 'normal';
  }

  getCrossLevelStatus(): 'normal' | 'warning' | 'critical' {
    if (!this.telemetry) return 'normal';
    const val = Math.abs(this.telemetry.cross_level);
    if (val >= this.CROSS_LEVEL_CRITICAL) return 'critical';
    if (val >= this.CROSS_LEVEL_WARNING) return 'warning';
    return 'normal';
  }

  getTwistStatus(): 'normal' | 'warning' | 'critical' {
    if (!this.telemetry) return 'normal';
    const ratio = this.telemetry.twist;
    if (ratio > 0 && ratio <= this.TWIST_CRITICAL) return 'critical';
    if (ratio > 0 && ratio <= this.TWIST_WARNING) return 'warning';
    return 'normal';
  }

  getStatusLabel(status: 'normal' | 'warning' | 'critical'): string {
    return status.toUpperCase();
  }

  getAlertClass(severity: string): string {
    if (severity === 'critical') return 'alert-critical';
    if (severity === 'warning') return 'alert-warning';
    return 'alert-info';
  }

  formatTwist(val: number): string {
    if (!val) return '—';
    return `1:${val}`;
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
    this.pollSub?.unsubscribe();
  }
}