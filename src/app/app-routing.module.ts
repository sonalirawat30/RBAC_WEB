import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from 'src/featuresModule/dashboard/dashboard.component';
import { LoginComponent } from 'src/auth-module/login/login.component';
import { loginAuthenticationGuard } from 'src/authentication/login-authentication.guard';
import { GetUsersComponent } from 'src/featuresModule/userDetails/get-users/get-users.component';
import { RolesComponent } from 'src/featuresModule/rolesManagement/roles/roles.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [loginAuthenticationGuard] },
  { path: 'users', component: GetUsersComponent, canActivate: [loginAuthenticationGuard] },
  { path: 'roles', component: RolesComponent, canActivate: [loginAuthenticationGuard] },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
