import { TestBed } from '@angular/core/testing';
import { Galaxy } from '../../core/services/galaxy';
import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  beforeEach(() => localStorage.removeItem('galaxy-builder-v1'));
  it('shows statistics that follow the galaxy', async () => {
    const fixture = TestBed.createComponent(Dashboard);
    const galaxy = TestBed.inject(Galaxy);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const values = () => Array.from(element.querySelectorAll('.stat-card .value')).map((e) => e.textContent);

    expect(values()).toEqual(['4', '315', '1', '4']);

    galaxy.removePlanet(1);
    await fixture.whenStable();
    expect(values()).toEqual(['3', '215', '0', '3']);
  });
});
