import { Service, signal } from '@angular/core';

@Service()
export class MissionControl {
  readonly discoveryEnabled = signal(true);
}
