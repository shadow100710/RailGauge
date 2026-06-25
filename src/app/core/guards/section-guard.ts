import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const SectionGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);

  const section = localStorage.getItem('section');

  if (!section) {
    return router.parseUrl('/section-selection');
  }

  return true;
};