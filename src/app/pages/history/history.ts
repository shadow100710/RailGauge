import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HistoryService } from '../../core/services/history.service';
import { DeviceService } from '../../core/services/device.service';
import { Telemetry } from '../../core/models/telemetry.model';
import { Device } from '../../core/models/device.model';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.css']
})
export class HistoryComponent implements OnInit {
  records: Telemetry[] = [];
  devices: Device[] = [];
  isLoading = true;
  error = '';

  // Filters
  dateFrom = '';
  dateTo = '';
  selectedDevice = '';
  selectedSection = '';
  searchQuery = '';

  // Pagination
  currentPage = 1;
  perPage = 20;
  total = 0;

  sections = [
    'KM 102 - KM 108',
    'KM 108 - KM 114',
    'KM 114 - KM 120',
    'KM 120 - KM 126',
    'KM 126 - KM 132',
    'KM 132 - KM 138',
  ];

  constructor(
    private historyService: HistoryService,
    private deviceService: DeviceService
  ) {}

  ngOnInit(): void {
    this.deviceService.getDevices().subscribe({ next: d => this.devices = d });
    this.load();
  }

  load(): void {
    this.isLoading = true;
    this.error = '';
    const filters: any = {
      page: this.currentPage,
      per_page: this.perPage
    };
    if (this.dateFrom) filters.date_from = this.dateFrom;
    if (this.dateTo) filters.date_to = this.dateTo;
    if (this.selectedDevice) filters.device_id = this.selectedDevice;
    if (this.selectedSection) filters.section = this.selectedSection;

    this.historyService.getHistory(filters).subscribe({
      next: (res: any) => {
        if (Array.isArray(res)) {
          this.records = res;
          this.total = res.length;
        } else {
          this.records = res.data ?? [];
          this.total = res.total ?? 0;
        }
        this.isLoading = false;
      },
      error: () => {
        this.error = 'Failed to load history data.';
        this.isLoading = false;
      }
    });
  }

  applyFilters(): void {
    this.currentPage = 1;
    this.load();
  }

  resetFilters(): void {
    this.dateFrom = '';
    this.dateTo = '';
    this.selectedDevice = '';
    this.selectedSection = '';
    this.searchQuery = '';
    this.currentPage = 1;
    this.load();
  }

  get filteredRecords(): Telemetry[] {
    if (!this.searchQuery) return this.records;
    const q = this.searchQuery.toLowerCase();
    return this.records.filter(r =>
      r.gauge?.toString().includes(q) ||
      r.cross_level?.toString().includes(q) ||
      r.section?.toLowerCase().includes(q)
    );
  }

  get totalPages(): number {
    return Math.ceil(this.total / this.perPage);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.load();
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.load();
    }
  }
}