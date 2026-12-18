import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  it('should render the title and the planets', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('h1')?.textContent).toContain('Galaxy Builder');
    expect(element.querySelectorAll('.planet-card').length).toBe(4);
  });
});
