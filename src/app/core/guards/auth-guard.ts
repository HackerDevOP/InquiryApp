import { CanActivateFn, Router } from '@angular/router';
import { extractUserFromStorage } from '../../shared/utils/extract-user';
import { StorageKeys } from '../const/api-consts';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const loggedInUser = extractUserFromStorage(StorageKeys.loggedInUser);
  const router  = inject(Router);
  if (loggedInUser) {
    return true; // User is authenticated, allow access    
  } else {
    router.navigateByUrl('/home');
    return false; // User is not authenticated, deny access    
  }
};