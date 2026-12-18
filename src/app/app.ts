import { Component } from '@angular/core';
import { Planets } from './features/planets/planets';

@Component({
  imports: [Planets],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected title = 'Galaxy Builder';
}
