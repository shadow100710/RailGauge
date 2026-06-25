import { Injectable, OnDestroy } from '@angular/core';
import { Observable, timer, switchMap, share, BehaviorSubject } from 'rxjs';
import { Telemetry } from '../models/telemetry.model';
import { TelemetryService } from './telemetry.service';

@Injectable({
  providedIn: 'root'
})
export class TelemetryStreamService implements OnDestroy {
  private readonly POLL_INTERVAL = 5000;
  private stream$: Observable<Telemetry> | null = null;
  private connectedSubject = new BehaviorSubject<boolean>(false);
  connected$ = this.connectedSubject.asObservable();

  constructor(private telemetryService: TelemetryService) {}

  getStream(): Observable<Telemetry> {
    if (!this.stream$) {
      this.stream$ = timer(0, this.POLL_INTERVAL).pipe(
        switchMap(() => {
          this.connectedSubject.next(true);
          return this.telemetryService.getLatest();
        }),
        share()
      );
    }
    return this.stream$;
  }

  ngOnDestroy(): void {
    this.stream$ = null;
  }
}