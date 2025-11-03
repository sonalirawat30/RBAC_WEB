import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-sidenav',
  standalone: true,
  imports: [CommonModule, MatListModule, MatIconModule, MatButtonModule],
  templateUrl: './sidenav.component.html',
  styleUrls: ['./sidenav.component.scss']
})
export class SidenavComponent implements OnInit {
  userRoutes: string[] = [];
  menuItems = [
    { name: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
    { name: 'Users', route: '/users', icon: 'people' },
    { name: 'Roles', route: '/roles', icon: 'security' }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadUserPermissions();
  }

  loadUserPermissions() {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    this.userRoutes = user?.permissions?.route || [];
  }

  navigate(path: string) {
    this.router.navigate([path]);
  }

  canShow(route: string): boolean {
    const cleanRoute = route.replace('/', '');
    return this.userRoutes.includes(cleanRoute);
  }
}
