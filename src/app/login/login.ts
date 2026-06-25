import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  email = '';
  password = '';
  rememberMe = false;
  showPassword = false;
  isLoading = false;
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/section-selection']);
    }
    const saved = localStorage.getItem('railgauge_remember_email');
    if (saved) {
      this.email = saved;
      this.rememberMe = true;
    }
  }

  onSubmit(): void {
    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter your email and password.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login({ email: this.email, password: this.password, remember: this.rememberMe }).subscribe({
      next: () => {
        if (this.rememberMe) {
          localStorage.setItem('railgauge_remember_email', this.email);
        } else {
          localStorage.removeItem('railgauge_remember_email');
        }
        this.router.navigate(['/section-selection']);
      },
      error: (err) => {
        this.isLoading = false;
        if (err.status === 401 || err.status === 422) {
          this.errorMessage = 'Invalid credentials. Please check your email and password.';
        } else if (err.status === 0) {
          this.errorMessage = 'Cannot connect to server. Please check your connection.';
        } else {
          this.errorMessage = 'An unexpected error occurred. Please try again.';
        }
      }
    });
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }
}