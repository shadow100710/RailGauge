import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Device } from '../models/device.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DeviceService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getDevices(): Observable<Device[]> {
    return this.http.get<Device[]>(`${this.apiUrl}/devices`);
  }

  createDevice(data: Partial<Device>): Observable<Device> {
    return this.http.post<Device>(`${this.apiUrl}/devices`, data);
  }

  updateDevice(id: number, data: Partial<Device>): Observable<Device> {
    return this.http.put<Device>(`${this.apiUrl}/devices/${id}`, data);
  }

  assignDevice(id: number, data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/devices/${id}/assign`, data);
  }

  deleteDevice(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/devices/${id}`);
  }
}