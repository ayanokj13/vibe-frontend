import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html'
})
export class Login {
  private router = inject(Router);
  private http = inject(HttpClient);

  // UI State
  isLoginMode = true;
  isLoading = false;
  errorMessage = '';

  // Form Fields
  fullName = '';
  email = '';
  password = '';

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
    this.errorMessage = '';
  }

  onSubmit() {
    this.errorMessage = '';

    // 1. Basic Validation
    if (!this.email || !this.password || (!this.isLoginMode && !this.fullName)) {
      this.errorMessage = 'Please fill in all required fields.';
      return;
    }

    // 2. Strict Email Format Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.errorMessage = 'Please enter a valid email address.';
      return;
    }

    this.isLoading = true;

    if (this.isLoginMode) {
      this.loginUser();
    } else {
      this.registerUser();
    }
  }

  private loginUser() {
    this.http.post<any>(`${environment.apiUrl}/auth/login`, {
      email: this.email,
      password: this.password
    }).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.status === 'Success') {
          this.saveSessionAndRedirect(response);
        } else {
          this.errorMessage = response.message || 'Login Failed.';
        }
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        this.errorMessage = 'Server connection failed. Is FastAPI running?';
      }
    });
  }

  private registerUser() {
    this.http.post<any>(`${environment.apiUrl}/auth/register`, {
      email: this.email,
      password: this.password,
      full_name: this.fullName,
      role: 'tester' // Forces new public users into the restricted tester role
    }).subscribe({
      next: (response) => {
        if (response.status === 'Success') {
          // Instantly log them in after successful registration
          this.loginUser(); 
        } else {
          this.isLoading = false;
          this.errorMessage = response.message || 'Registration Failed.';
        }
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        this.errorMessage = 'Server connection failed.';
      }
    });
  }

  private saveSessionAndRedirect(response: any) {
    const sessionData = {
      user_id: response.user_id,
      email: response.email,
      role: response.role,
      full_name: response.full_name,
      token: 'mock-jwt-token-' + Date.now() 
    };
    localStorage.setItem('vibe_session', JSON.stringify(sessionData));
    this.router.navigate(['/dashboard']);
  }
}