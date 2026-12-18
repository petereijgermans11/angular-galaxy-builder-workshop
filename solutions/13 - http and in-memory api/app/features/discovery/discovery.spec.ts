import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Galaxy } from '../../core/services/galaxy';
import { Discovery } from './discovery';

describe('Discovery', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('adds a planet after the scan has finished', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    const http = TestBed.inject(HttpTestingController);
    const galaxy = TestBed.inject(Galaxy);
    http.expectOne('api/planets').flush([]);

    const component = TestBed.createComponent(Discovery).componentInstance as any;

    component.scan();
    expect(component.scanning()).toBe(true);

    vi.advanceTimersByTime(1500);
    const request = http.expectOne({ method: 'POST', url: 'api/planets' });
    request.flush({ ...request.request.body, id: 1 });

    expect(component.scanning()).toBe(false);
    expect(galaxy.planetCount()).toBe(1);
    expect(component.discoveries().length).toBe(1);
  });
});
