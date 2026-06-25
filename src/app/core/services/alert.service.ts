import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Alert } from '../models/alert.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AlertService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAlerts(params?: any): Observable<Alert[]> {
    return this.http.get<Alert[]>(`${this.apiUrl}/alerts`, { params });
  }

  checkAlerts(telemetryData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/alerts/check`, telemetryData);
  }
}