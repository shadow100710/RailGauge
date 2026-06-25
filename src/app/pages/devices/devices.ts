import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DeviceService } from '../../core/services/device.service';

@Component({
  selector: 'app-devices',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './devices.html',
  styleUrls: ['./devices.css']
})
export class DevicesComponent implements OnInit {

  devices: any[] = [];

  newDevice = {
    name: '',
    section: '',
    assigned_user_id: null
  };

  constructor(private deviceService: DeviceService) {}

  ngOnInit() {
    this.loadDevices();
  }

  loadDevices() {
    this.deviceService.getDevices()
      .subscribe(res => this.devices = res);
  }

  createDevice() {
    this.deviceService.createDevice(this.newDevice)
      .subscribe(() => {
        this.loadDevices();
        this.newDevice = {
          name: '',
          section: '',
          assigned_user_id: null
        };
      });
  }
}