import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MissionPanel } from './mission-panel';

@Component({
  imports: [MissionPanel],
  template: `<app-mission-panel>
    <h2>Mission</h2>
    <p>Body</p>
    <button panelActions (click)="clicks = clicks + 1">Launch</button>
  </app-mission-panel>`,
})
class Host {
  clicks = 0;
}

describe('MissionPanel projection', () => {
  it('projects named and default slots and keeps events in the parent', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('header h2')?.textContent).toBe('Mission');
    expect(element.querySelector('section > div p')?.textContent).toBe('Body');
    element.querySelector<HTMLButtonElement>('footer button')!.click();
    expect(fixture.componentInstance.clicks).toBe(1);
  });
});
