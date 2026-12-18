import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Galaxy } from '../../core/services/galaxy';
import { Import } from './import';

describe('Import', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] }),
  );

  it('loads planets over HTTP and adds them to the galaxy', async () => {
    const fixture = TestBed.createComponent(Import);
    const http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    await Promise.resolve();
    TestBed.tick();

    http.expectOne('extra-planets.json').flush([
      { name: 'Hoth', type: 'Ice', climate: 'Frozen', resources: 40, hasLife: false },
    ]);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Hoth');
    element.querySelector('button')!.click();
    expect(TestBed.inject(Galaxy).planetCount()).toBe(5);
  });

  it('shows an error when the request fails', async () => {
    const fixture = TestBed.createComponent(Import);
    const http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    await Promise.resolve();
    TestBed.tick();

    http.expectOne('extra-planets.json').flush('nope', { status: 500, statusText: 'Server Error' });
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Could not load');
  });
});
