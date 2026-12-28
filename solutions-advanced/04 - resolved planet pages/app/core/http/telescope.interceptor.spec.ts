import { provideHttpClient, HttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { telescopeInterceptor } from './telescope.interceptor';

describe('telescopeInterceptor', () => {
  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    TestBed.configureTestingModule({
      providers: [provideHttpClient(withInterceptors([telescopeInterceptor])), provideHttpClientTesting()],
    });
  });
  afterEach(() => TestBed.inject(HttpTestingController).verify());
  afterEach(() => vi.restoreAllMocks());

  it('measures successful requests to any URL without changing them', () => {
    vi.spyOn(Date, 'now').mockReturnValueOnce(100).mockReturnValueOnce(145);
    TestBed.inject(HttpClient).get('/other-feed.json').subscribe();
    const request = TestBed.inject(HttpTestingController).expectOne('/other-feed.json');
    expect(request.request.headers.has('X-Telescope')).toBe(false);
    request.flush([]);
    expect(console.log).toHaveBeenCalledWith('📡 /other-feed.json: 45 ms');
  });

  it('logs duration while preserving HTTP errors', () => {
    vi.spyOn(Date, 'now').mockReturnValueOnce(100).mockReturnValueOnce(160);
    const error = vi.fn();
    TestBed.inject(HttpClient).get('extra-planets.json').subscribe({ error });
    TestBed.inject(HttpTestingController).expectOne('extra-planets.json')
      .flush('failed', { status: 500, statusText: 'Server Error' });
    expect(error).toHaveBeenCalledWith(expect.objectContaining({ status: 500 }));
    expect(console.log).toHaveBeenCalledWith('📡 extra-planets.json: 60 ms');
  });
});
