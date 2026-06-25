import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Device } from '../models/device.model';

@Injectable({
  providedIn: 'root'
})
export class SessionService {
  private sectionSubject = new BehaviorSubject<string>(
    localStorage.getItem('railgauge_section') || ''
  );
  private deviceSubject = new BehaviorSubject<Device | null>(
    this.loadDevice()
  );

  section$ = this.sectionSubject.asObservable();
  device$ = this.deviceSubject.asObservable();

  private loadDevice(): Device | null {
    try {
      const raw = localStorage.getItem('railgauge_device');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  get section(): string {
    return this.sectionSubject.value;
  }

  get device(): Device | null {
    return this.deviceSubject.value;
  }

  setSection(section: string): void {
    localStorage.setItem('railgauge_section', section);
    this.sectionSubject.next(section);
  }

  setDevice(device: Device): void {
    localStorage.setItem('railgauge_device', JSON.stringify(device));
    this.deviceSubject.next(device);
  }

  clear(): void {
    localStorage.removeItem('railgauge_section');
    localStorage.removeItem('railgauge_device');
    this.sectionSubject.next('');
    this.deviceSubject.next(null);
  }
}