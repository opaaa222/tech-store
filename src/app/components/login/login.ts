import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: '../register/register.scss'
})
export class Login {
  passcode = '';
  error = false;

  constructor(private authService: Auth) {}

  onLogin() {
    const success = this.authService.login(this.passcode);
    if (!success) {
      this.error = true;
    }
  }
}