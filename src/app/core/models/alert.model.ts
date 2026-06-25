export interface Alert {
  id: number;
  type: string;
  severity: 'warning' | 'critical' | 'info';
  message: string;
  value?: number | string;
  unit?: string;
  device_id?: number;
  section?: string;
  resolved: boolean;
  resolved_at?: string;
  created_at: string;
  updated_at: string;
}