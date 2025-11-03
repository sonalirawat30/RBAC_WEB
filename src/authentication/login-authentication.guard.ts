import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const loginAuthenticationGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  const rawUser = localStorage.getItem('currentUser');
  const user = rawUser ? JSON.parse(rawUser) : null;
  const token = localStorage.getItem('token');

  if (!user || !token) {
    router.navigate(['/login']);
    return false;
  }
  const routeName = state.url.replace('/', ''); 
  const userRoutes = user?.permissions?.route || [];

  if (!userRoutes.includes(routeName)) {
    router.navigate(['/unauthorized']);
    return false;
  }

  return true;
};
