import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  constructor(private router: Router) {}

  register(username: string, passcode: string) {
    const user = { username, passcode, avatar: '' };
    localStorage.setItem('appUser', JSON.stringify(user));
    this.router.navigate(['/login']);
  }

  login(passcode: string): boolean {
    const userString = localStorage.getItem('appUser');
    if (userString) {
      const user = JSON.parse(userString);
      if (user.passcode === passcode) {
        localStorage.setItem('isAuthenticated', 'true');
        this.router.navigate(['/store']);
        return true;
      }
    }
    return false;
  }

  logout() {
    localStorage.removeItem('isAuthenticated');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('isAuthenticated') === 'true';
  }

  getUser() {
    const userString = localStorage.getItem('appUser');
    return userString ? JSON.parse(userString) : null;
  }

  updateAvatar(url: string) {
    const user = this.getUser();
    if (user) {
      user.avatar = url;
      localStorage.setItem('appUser', JSON.stringify(user));
    }
  }
}