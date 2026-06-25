export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'inspector' | 'viewer';
  division?: string;
  department?: string;
  created_at?: string;
  updated_at?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  remember?: boolean;
}

export interface LoginResponse {
  token: string;
  user: User;
}