import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PlanetPage } from './planet-page';

describe('PlanetPage', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });

  async function render(id: string) {
    const fixture = TestBed.createComponent(PlanetPage);
    fixture.componentRef.setInput('id', id);
    http.expectOne('api/planets').flush([
      { id: 2, name: 'Mars', type: 'Desert', climate: 'Dry', resources: 50, hasLife: false },
    ]);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('shows the planet that belongs to the id', async () => {
    const element = await render('2');
    expect(element.textContent).toContain('Mars');
  });

  it('shows a message when the planet does not exist', async () => {
    const element = await render('99');
    expect(element.textContent).toContain('Planet not found');
  });
});
