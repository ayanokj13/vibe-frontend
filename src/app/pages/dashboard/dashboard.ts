import { Component, OnInit } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './dashboard.html'
})
export class Dashboard implements OnInit {
  
  // Kept empty so the HTML automatically triggers the "Empty State" message
  activeCampaigns: any[] = [];
  
  // RBAC (Role Based Access Control) Variables
  userEmail = '';
  isFullAccess = false;

  constructor(private router: Router) {}

  ngOnInit() {
    // 1. Fetch Session from Browser
    const sessionStr = localStorage.getItem('vibe_session');
    
    if (sessionStr) {
      const session = JSON.parse(sessionStr);
      this.userEmail = session.email;
      this.isFullAccess = session.role === 'full_access';
    } else {
      // Security: Kick users out if they bypassed the login screen
      this.router.navigate(['/login']);
    }
  }

  logout() {
    localStorage.removeItem('vibe_session');
    this.router.navigate(['/login']);
  }
}