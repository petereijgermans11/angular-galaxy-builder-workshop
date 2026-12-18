import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Galaxy } from './core/services/galaxy';
import { MissionControl } from './core/services/mission-control';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected title = 'Galaxy Builder';
  protected galaxy = inject(Galaxy);
  protected mission = inject(MissionControl);
}
