import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  it('should render the title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Galaxy Builder');
  });

  it('should render a card for every planet', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('.planet-card');
    expect(cards.length).toBe(4);
  });

  it('should remove a planet when Remove is clicked', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('.planet-card button')?.click();
    await fixture.whenStable();
    expect(element.querySelectorAll('.planet-card').length).toBe(3);
  });
});
