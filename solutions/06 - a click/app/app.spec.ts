import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  it('should render the title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Galaxy Builder');
  });

  it('should show the planet name', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelector('h2')?.textContent).toContain('Mars');
  });

  it('should change the planet when the button is clicked', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    element.querySelector('button')?.click();
    await fixture.whenStable();
    expect(element.querySelector('h2')?.textContent).toContain('Jupiter');
  });
});
