import { TestBed } from '@angular/core/testing';
import { Galaxy } from '../../core/services/galaxy';
import { Discovery } from './discovery';

describe('Discovery', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('adds a planet after the scan has finished', () => {
    const fixture = TestBed.createComponent(Discovery);
    const galaxy = TestBed.inject(Galaxy);
    const before = galaxy.planetCount();
    const component = fixture.componentInstance as any;

    component.scan();
    expect(component.scanning()).toBe(true);
    expect(galaxy.planetCount()).toBe(before);

    vi.advanceTimersByTime(1500);
    expect(component.scanning()).toBe(false);
    expect(galaxy.planetCount()).toBe(before + 1);
  });
});
