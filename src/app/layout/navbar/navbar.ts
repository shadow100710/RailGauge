import { Component, OnInit, OnDestroy, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { SessionService } from '../../core/services/session.service';
import { AuthService } from '../../core/services/auth.service';
import { Device } from '../../core/models/device.model';
import { User } from '../../core/models/user.model';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class NavbarComponent implements OnInit, OnDestroy {
  @Input() sidebarOpen = true;
  @Output() toggleSidebar = new EventEmitter<void>();

  section = '';
  device: Device | null = null;
  currentUser: User | null = null;
  isOnline = true;
  currentTime = new Date();

  private subs: Subscription[] = [];
  private timer: any;

  constructor(
    private sessionService: SessionService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.subs.push(
      this.sessionService.section$.subscribe(s => this.section = s),
      this.sessionService.device$.subscribe(d => this.device = d),
      this.authService.currentUser$.subscribe(u => this.currentUser = u)
    );

    this.timer = setInterval(() => {
      this.currentTime = new Date();
    }, 1000);
  }

  getUserInitials(): string {
    if (!this.currentUser?.name) return 'U';
    return this.currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
    clearInterval(this.timer);
  }
}