import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Telemetry } from '../models/telemetry.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class HistoryService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getHistory(filters?: {
    date_from?: string;
    date_to?: string;
    section?: string;
    device_id?: number;
    page?: number;
    per_page?: number;
  }): Observable<{ data: Telemetry[]; total: number; per_page: number; current_page: number }> {
    const params: any = {};
    if (filters) {
      Object.entries(filters).forEach(([k, v]) => {
        if (v !== undefined && v !== null && v !== '') params[k] = v;
      });
    }
    return this.http.get<any>(`${this.apiUrl}/telemetry/history`, { params });
  }
}