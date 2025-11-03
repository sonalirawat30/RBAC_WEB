import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { loginAuthenticationGuard } from './login-authentication.guard';

describe('loginAuthenticationGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => loginAuthenticationGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
