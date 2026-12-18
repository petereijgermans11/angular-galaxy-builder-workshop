import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected title = 'Galaxy Builder';
  protected planetName = 'Mars';
  protected planetType = 'Desert';
  protected climate = 'Dry';
  protected resources = 50;
  protected hasLife = false;

  protected changePlanet(): void {
    this.planetName = 'Jupiter';
    this.planetType = 'Gas Giant';
    this.climate = 'Stormy';
    this.resources = 90;
    this.hasLife = true;
  }
}
