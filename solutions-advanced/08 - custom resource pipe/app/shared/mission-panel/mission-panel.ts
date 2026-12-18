import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-mission-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './mission-panel.html',
})
export class MissionPanel {}
