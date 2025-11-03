import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from 'src/services/auth.service';
import { forkJoin } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: true,
  providers: [AuthService],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule
  ],
})
export class LoginComponent {
  loginForm!: FormGroup
  hidePassword = true;
  isLoading = false;

  constructor(private fb: FormBuilder,
    private router: Router,
    private snack: MatSnackBar,
    private authService: AuthService,
    private toastr: ToastrService) { }

  ngOnInit(): void {
    this.reactiveLoginForm();
  }

  reactiveLoginForm() {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.snack.open('Please enter valid credentials!', 'Close', { duration: 2000 });
      return;
    }

    const { username, password } = this.loginForm.value;
    this.isLoading = true;

    forkJoin([
      this.authService.getUsers(),
      this.authService.getRoles()
    ]).subscribe({
      next: ([users, roles]: [any[], any[]]) => {
        this.isLoading = false;
        const user = users.find((u: any) => u.username === username && u.password === password);
        if (user) {
          const userRole: any = (roles ?? []).find(
            (r: any) => r.name?.toLowerCase() === user.role?.toLowerCase()
          );
          const permissions = userRole?.permissions || { route: [], permission: [] };
          const currentUser = { ...user, permissions };
          localStorage.setItem('currentUser', JSON.stringify(currentUser));
          localStorage.setItem('token', 'fake-jwt-token-12345');
          this.toastr.success(`Welcome, ${user.username}!`, 'Login Successful');
          const allowedRoutes = currentUser.permissions?.route || [];
          if (allowedRoutes.length > 0) {
            this.router.navigate(['/' + allowedRoutes[0]]);
          } else {
            this.toastr.error('No module access. Contact admin.', 'Access Denied');
            localStorage.removeItem('currentUser');
            this.router.navigate(['/login']);
          }
        } else {
          this.toastr.error('Invalid username or password', 'Login Failed');
        }
      },
      error: () => {
        this.isLoading = false;
        this.toastr.error('Unable to connect. Please try again later.', 'Network Error');
      }
    });
  }
}