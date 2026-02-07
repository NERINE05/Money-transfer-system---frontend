import { Component } from '@angular/core';
import { ApiService } from '../api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  // USER fields
  userUsername = '';
  userPassword = '';
  userOtp = '';

  // ADMIN fields
  adminUsername = '';
  adminPassword = '';
  adminOtp = '';

  step = 1;
  selectedRole: 'USER' | 'OWNER' | null = null;

  constructor(private api: ApiService, private router: Router) {}

  selectRoleAndLogin(role: 'USER' | 'OWNER') {
    this.selectedRole = role;

    const username = role === 'USER' ? this.userUsername : this.adminUsername;
    const password = role === 'USER' ? this.userPassword : this.adminPassword;

    this.api.login(username, password).subscribe({
      next: (res) => {
        alert('OTP Generated: ' + res);
        this.step = 2;
      },
      error: () => alert('Invalid Credentials')
    });
  }

  onVerify() {
    const username =
      this.selectedRole === 'USER' ? this.userUsername : this.adminUsername;

    const otp =
      this.selectedRole === 'USER' ? this.userOtp : this.adminOtp;

    this.api.verify(username, otp).subscribe({
      next: (res) => {
        localStorage.setItem('user', JSON.stringify(res));

        if (res.role === 'OWNER') {
          this.router.navigate(['/owner']);
        } else {
          this.router.navigate(['/dashboard']);
        }
      },
      error: () => alert('Invalid OTP')
    });
  }
}
