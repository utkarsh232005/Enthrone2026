import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { EventStateService } from '../services/event-state.service';

export const authGuard: CanActivateFn = (route, state) => {
  const eventStateService = inject(EventStateService);
  const router = inject(Router);

  if (eventStateService.isAuthenticated()) {
    return true;
  }

  const secretKey = prompt('Please enter the admin secret key:');

  if (secretKey && eventStateService.login(secretKey)) {
    return true;
  } else {
    alert('Invalid secret key. Access denied.');
    router.navigate(['/']);
    return false;
  }
};
