import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DeviceService } from '../../core/services/device.service';
import { SessionService } from '../../core/services/session.service';
import { Device } from '../../core/models/device.model';

@Component({
  selector: 'app-device-selection',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './device-selection.html',
  styleUrls: ['./device-selection.css']
})
export class DeviceSelectionComponent implements OnInit {
  devices: Device[] = [];
  selectedDevice: Device | null = null;
  section = '';
  isLoading = true;
  error = '';

  constructor(
    private deviceService: DeviceService,
    private sessionService: SessionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.section = this.sessionService.section;
    if (!this.section) {
      this.router.navigate(['/section-selection']);
      return;
    }
    this.loadDevices();
  }

  loadDevices(): void {
    this.isLoading = true;
    this.error = '';
    this.deviceService.getDevices().subscribe({
      next: (devices) => {
        this.devices = devices.map(d => ({
          ...d,
          status: d.status ?? (Math.random() > 0.2 ? 'online' : 'offline'),
          battery: d.battery ?? Math.floor(Math.random() * 40 + 60),
          signal: d.signal ?? Math.floor(Math.random() * 30 + 70),
        }));
        this.isLoading = false;
      },
      error: () => {
        this.error = 'Could not load devices. Please check your connection.';
        this.isLoading = false;
      }
    });
  }

  selectDevice(device: Device): void {
    this.selectedDevice = device;
  }

  goBack(): void {
    this.router.navigate(['/section-selection']);
  }

  continue(): void {
    if (!this.selectedDevice) return;
    this.sessionService.setDevice(this.selectedDevice);
    this.router.navigate(['/dashboard']);
  }

  getStatusColor(status?: string): string {
    if (status === 'online') return '#22c55e';
    if (status === 'idle') return '#f59e0b';
    return '#ef4444';
  }

  getBatteryColor(battery?: number): string {
    if (!battery) return '#64748b';
    if (battery > 50) return '#22c55e';
    if (battery > 20) return '#f59e0b';
    return '#ef4444';
  }
}