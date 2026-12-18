import { Component, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App implements OnInit {
  protected readonly title = signal('Galaxy Builder');
  protected readonly planets = signal<any[]>([]);

  ngOnInit(): void {
    this.planets.set([
      { id: 1, name: 'Earth', type: 'Terrestrial', climate: 'Temperate', resources: 100 },
      { id: 2, name: 'Mars', type: 'Desert', climate: 'Dry', resources: 50 },
      { id: 3, name: 'Neptune', type: 'Ice', climate: 'Frozen', resources: 75 },
      { id: 4, name: 'Jupiter', type: 'Gas Giant', climate: 'Stormy', resources: 90 },
    ]);
  }
}
