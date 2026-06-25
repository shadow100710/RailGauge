import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Telemetry } from '../models/telemetry.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TelemetryService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getLatest(): Observable<Telemetry> {
    return this.http.get<Telemetry>(`${this.apiUrl}/telemetry/latest`);
  }

  getLive(): Observable<Telemetry> {
    return this.http.get<Telemetry>(`${this.apiUrl}/telemetry/live`);
  }

  getHistory(params?: any): Observable<Telemetry[]> {
    return this.http.get<Telemetry[]>(`${this.apiUrl}/telemetry/history`, { params });
  }

  store(data: Partial<Telemetry>): Observable<Telemetry> {
    return this.http.post<Telemetry>(`${this.apiUrl}/telemetry`, data);
  }
}