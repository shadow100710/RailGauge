export interface Device {
  id: number;
  name: string;
  status?: 'online' | 'offline' | 'idle';
  battery?: number;
  signal?: number;
  firmware?: string;
  assigned_user?: string;
  section?: string;
  last_sync?: string;
  created_at?: string;
  updated_at?: string;
}