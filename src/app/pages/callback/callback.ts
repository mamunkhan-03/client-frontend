import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-callback',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="callback-wrapper">
      <div class="callback-card">
        <div class="spinner"></div>
        <p>{{ message }}</p>
      </div>
    </div>
  `,
  styles: [`
    .callback-wrapper {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    .callback-card {
      background: white;
      border-radius: 16px;
      padding: 40px;
      text-align: center;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    }
    .spinner {
      width: 50px; height: 50px;
      border: 4px solid #f0f0f0;
      border-top-color: #667eea;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 20px;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    p { color: #555; font-size: 16px; }
  `]
})
export class CallbackComponent implements OnInit {

  message = 'Completing login...';

  constructor(private authService: Auth, private router: Router) {}

  ngOnInit() {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    const error = params.get('error');

    if (error) {
      this.message = 'Login was denied.';
      setTimeout(() => this.router.navigate(['/']), 2000);
      return;
    }

    if (!code) {
      this.message = 'No authorization code found.';
      setTimeout(() => this.router.navigate(['/']), 2000);
      return;
    }

    this.message = 'Exchanging authorization code...';

    this.authService.exchangeToken(code).subscribe({
      next: (tokens) => {
        this.authService.saveTokens(tokens);
        this.message = 'Login successful! Redirecting...';
        setTimeout(() => this.router.navigate(['/']), 500);
      },
      error: (err) => {
        console.error('Token exchange failed', err);
        this.message = 'Login failed. Please try again.';
        setTimeout(() => this.router.navigate(['/']), 2000);
      }
    });
  }
}