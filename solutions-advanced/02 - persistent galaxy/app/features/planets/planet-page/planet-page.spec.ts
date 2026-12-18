import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PlanetPage } from './planet-page';

describe('PlanetPage', () => {
  beforeEach(() => localStorage.removeItem('galaxy-builder-v1'));
  function render(id: string) {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(PlanetPage);
    fixture.componentRef.setInput('id', id);
    return fixture;
  }

  it('shows the planet that belongs to the id', async () => {
    const fixture = render('2');
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Mars');
  });

  it('shows a message when the planet does not exist', async () => {
    const fixture = render('99');
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Planet not found');
  });
});
