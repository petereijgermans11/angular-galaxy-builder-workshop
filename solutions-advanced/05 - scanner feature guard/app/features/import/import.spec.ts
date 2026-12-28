import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Galaxy } from '../../core/services/galaxy';
import { Import } from './import';
import { telescopeInterceptor } from '../../core/http/telescope.interceptor';

describe('Import', () => {
  beforeEach(() => localStorage.removeItem('galaxy-builder-v1'));
  beforeEach(() => vi.spyOn(console, 'log').mockImplementation(() => {}));
  beforeEach(() =>
    TestBed.configureTestingModule({
      providers: [provideHttpClient(withInterceptors([telescopeInterceptor])), provideHttpClientTesting()],
    }),
  );
  afterEach(() => TestBed.inject(HttpTestingController).verify());
  afterEach(() => vi.restoreAllMocks());

  it('loads planets over HTTP and adds them to the galaxy', async () => {
    const fixture = TestBed.createComponent(Import);
    const http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    await Promise.resolve();
    TestBed.tick();

    const request = http.expectOne('extra-planets.json');
    expect(request.request.headers.has('X-Telescope')).toBe(false);
    request.flush([
      { name: 'Hoth', type: 'Ice', climate: 'Frozen', resources: 40, hasLife: false },
    ]);
    await fixture.whenStable();
    expect(console.log).toHaveBeenCalledWith(expect.stringMatching(/^📡 extra-planets\.json: \d+ ms$/));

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
    expect(console.log).toHaveBeenCalledTimes(1);

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Could not load');
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('button')?.textContent).toContain('Try again');
    element.querySelector('button')!.click();
    fixture.detectChanges();
    await Promise.resolve();
    TestBed.tick();
    expect(element.textContent).toContain('Loading');
    http.expectOne('extra-planets.json').flush([
      { name: 'Hoth', type: 'Ice', climate: 'Frozen', resources: 40, hasLife: false },
    ]);
    await fixture.whenStable();
    expect(element.querySelector('.error')).toBeNull();
    expect(element.textContent).toContain('Hoth');
    expect(console.log).toHaveBeenCalledTimes(2);
  });
});
