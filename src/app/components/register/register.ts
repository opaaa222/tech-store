import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {
  username = '';
  passcode = '';

  constructor(private authService: Auth) {}

  onRegister() {
    if (this.username && this.passcode) {
      this.authService.register(this.username, this.passcode);
    }
  }
}