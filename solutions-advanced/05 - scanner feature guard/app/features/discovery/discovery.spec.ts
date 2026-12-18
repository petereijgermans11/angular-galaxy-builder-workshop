import { TestBed } from '@angular/core/testing';
import { Galaxy } from '../../core/services/galaxy';
import { Discovery } from './discovery';

describe('Discovery', () => {
  beforeEach(() => localStorage.removeItem('galaxy-builder-v1'));
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('adds a planet after the scan has finished', () => {
    const fixture = TestBed.createComponent(Discovery);
    const galaxy = TestBed.inject(Galaxy);
    const component = fixture.componentInstance as any;

    component.scan();
    expect(component.scanning()).toBe(true);
    expect(galaxy.planetCount()).toBe(4);

    vi.advanceTimersByTime(1500);
    expect(component.scanning()).toBe(false);
    expect(galaxy.planetCount()).toBe(5);
    expect(component.discoveries().length).toBe(1);
  });

  it('ignores a second click while scanning', () => {
    const fixture = TestBed.createComponent(Discovery);
    const galaxy = TestBed.inject(Galaxy);
    const component = fixture.componentInstance as any;

    component.scan();
    component.scan();
    vi.advanceTimersByTime(1500);
    expect(galaxy.planetCount()).toBe(5);
  });
});
