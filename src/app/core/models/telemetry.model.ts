export interface Telemetry {
  id?: number;
  device_id?: number;
  gauge: number;
  cross_level: number;
  twist: number;
  distance: number;
  latitude?: number;
  longitude?: number;
  section?: string;
  battery?: number;
  signal?: number;
  timestamp?: string;
  created_at?: string;
}

export interface TelemetryStatus {
  gauge: 'normal' | 'warning' | 'critical';
  cross_level: 'normal' | 'warning' | 'critical';
  twist: 'normal' | 'warning' | 'critical';
}