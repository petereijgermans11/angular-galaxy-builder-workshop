import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PLANET_EMOJI } from '../../core/models/planet.model';
import { Galaxy } from '../../core/services/galaxy';

@Component({
  selector: 'app-orbit',
  imports: [RouterLink],
  template: `
    <h2>Mission reward: your galaxy in motion</h2>
    <p>Select a planet to set course for its detail page.</p>
    @let planets = galaxy.planets();
    <div class="space" role="group" aria-label="Orbiting planets">
      <span class="sun" aria-label="Sun">☀️</span>
      @for (planet of planets; track planet.id; let i = $index) {
        <div class="orbit"
             [style.width.%]="(i + 1) * 90 / (planets.length + 1)"
             [style.animation-duration.s]="6 + i * 3">
          <a class="planet"
             [routerLink]="['/planets', planet.id]"
             [title]="planet.name"
             [attr.aria-label]="'View planet ' + planet.name"
             [style.animation-duration.s]="6 + i * 3">{{ emoji[planet.type] }}</a>
        </div>
      }
    </div>
    @if (planets.length === 0) {
      <p>No planets yet. Create one to start your galaxy.</p>
    }
  `,
  styles: `
    .space {
      position: relative; width: min(100%, 500px); aspect-ratio: 1;
      margin: 1rem auto; background: #050816; border-radius: 16px;
    }
    .sun, .planet {
      position: absolute; width: 32px; height: 32px; font-size: 24px;
      line-height: 32px; text-align: center;
    }
    .sun { top: 50%; left: 50%; transform: translate(-50%, -50%); }
    .orbit {
      position: absolute; top: 50%; left: 50%; aspect-ratio: 1;
      border: 1px solid #ffffff33; border-radius: 50%;
      animation: orbit linear infinite;
    }
    .planet {
      top: 0; left: 50%; text-decoration: none;
      animation: counter-orbit linear infinite;
    }
    .planet:focus-visible { outline: 2px solid #22d3ee; border-radius: 50%; }
    @keyframes orbit {
      from { transform: translate(-50%, -50%) rotate(0turn); }
      to { transform: translate(-50%, -50%) rotate(1turn); }
    }
    @keyframes counter-orbit {
      from { transform: translate(-50%, -50%) rotate(0turn); }
      to { transform: translate(-50%, -50%) rotate(-1turn); }
    }
    @media (prefers-reduced-motion: reduce) {
      .orbit { animation: none; transform: translate(-50%, -50%); }
      .planet { animation: none; transform: translate(-50%, -50%); }
    }
  `,
})
export class Orbit {
  protected galaxy = inject(Galaxy);
  protected emoji = PLANET_EMOJI;
}
