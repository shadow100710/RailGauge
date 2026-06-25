import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';
import { SessionService } from '../../core/services/session.service';
import { User } from '../../core/models/user.model';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class SidebarComponent implements OnInit, OnDestroy {
  currentUser: User | null = null;
  isAdmin = false;
  private subs: Subscription[] = [];

  navItems = [
    { label: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
    { label: 'History', route: '/history', icon: 'history' },
    { label: 'Alerts', route: '/alerts', icon: 'alerts' },
    { label: 'Devices', route: '/devices', icon: 'devices' },
    { label: 'Profile', route: '/profile', icon: 'profile' },
  ];

  adminItems = [
    { label: 'User Management', route: '/user-management', icon: 'users' },
  ];

  constructor(
    private authService: AuthService,
    private sessionService: SessionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.subs.push(
      this.authService.currentUser$.subscribe(user => {
        this.currentUser = user;
        this.isAdmin = user?.role === 'admin';
      })
    );
  }

  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.sessionService.clear();
        this.router.navigate(['/login']);
      },
      error: () => {
        localStorage.removeItem('railgauge_token');
        localStorage.removeItem('railgauge_user');
        this.sessionService.clear();
        this.router.navigate(['/login']);
      }
    });
  }

  getUserInitials(): string {
    if (!this.currentUser?.name) return 'U';
    return this.currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
  }
}