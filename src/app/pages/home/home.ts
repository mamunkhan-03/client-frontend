import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent implements OnInit {

  isLoggedIn = false;
  userInfo: any = null;
  accessToken: string | null = null;
  loading = false;
  objectKeys = Object.keys;  // ✅ add here

  constructor(private authService: Auth) {}

  ngOnInit() {
    this.isLoggedIn = this.authService.isLoggedIn();
    this.accessToken = this.authService.getAccessToken();
    if (this.isLoggedIn) {
      this.loadUserInfo();
    }
  }

  login() {
    this.authService.login();
  }

  logout() {
    this.authService.logout();
  }

  loadUserInfo() {
    if (!this.accessToken) return;
    this.loading = true;
    this.authService.getUserInfo(this.accessToken).subscribe({
      next: (info) => {
        this.userInfo = info;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}