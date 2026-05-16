import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile implements OnInit {
  user: any = { username: '', avatar: '' };
  avatarUrl = '';

  constructor(private authService: Auth) {}

  ngOnInit() {
    const currentUser = this.authService.getUser();
    if (currentUser) {
      this.user = currentUser;
    }
  }

  saveAvatar() {
    if (this.avatarUrl) {
      this.authService.updateAvatar(this.avatarUrl);
      this.user.avatar = this.avatarUrl;
      this.avatarUrl = '';
    }
  }
}