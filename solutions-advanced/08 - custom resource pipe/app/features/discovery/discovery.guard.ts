import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { MissionControl } from '../../core/services/mission-control';

// A UI feature flag, not server-side authorization.
export const discoveryEnabled: CanMatchFn = () =>
  inject(MissionControl).discoveryEnabled()
    ? true
    : inject(Router).createUrlTree(['/dashboard']);
