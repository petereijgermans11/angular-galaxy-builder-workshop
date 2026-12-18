import { TestBed } from '@angular/core/testing';
import { Planets } from './planets';

describe('Planets', () => {
  it('should render a card for every planet', async () => {
    const fixture = TestBed.createComponent(Planets);
    await fixture.whenStable();
    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('.planet-card');
    expect(cards.length).toBe(4);
  });

  it('should remove a planet when Remove is clicked', async () => {
    const fixture = TestBed.createComponent(Planets);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('.actions button.danger')?.click();
    await fixture.whenStable();
    expect(element.querySelectorAll('.planet-card').length).toBe(3);
  });

  it('should update the statistics when a planet is removed', async () => {
    const fixture = TestBed.createComponent(Planets);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const values = () => Array.from(element.querySelectorAll('.stat-card .value')).map((e) => e.textContent);
    expect(values()).toEqual(['4', '315', '1']);

    element.querySelector<HTMLButtonElement>('.actions button.danger')?.click();
    await fixture.whenStable();
    expect(values()).toEqual(['3', '215', '0']);
  });

  it('should filter planets by search term and type', async () => {
    const fixture = TestBed.createComponent(Planets);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const cards = () => element.querySelectorAll('.planet-card').length;

    const search = element.querySelector<HTMLInputElement>('.toolbar input')!;
    search.value = 'mar';
    search.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(cards()).toBe(1);

    search.value = '';
    search.dispatchEvent(new Event('input'));
    const select = element.querySelector<HTMLSelectElement>('.toolbar select')!;
    select.value = 'Ice';
    select.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(cards()).toBe(1);
  });

  it('should add a planet created with the form', async () => {
    const fixture = TestBed.createComponent(Planets);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const name = element.querySelector<HTMLInputElement>('#name')!;
    name.value = 'Zorion';
    name.dispatchEvent(new Event('input'));
    element.querySelector<HTMLButtonElement>('form button')?.click();
    await fixture.whenStable();
    expect(element.querySelectorAll('.planet-card').length).toBe(5);
  });

  it('should show details of the selected planet', async () => {
    const fixture = TestBed.createComponent(Planets);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('app-planet-detail')).toBeNull();
    element.querySelector<HTMLButtonElement>('.actions button.secondary')?.click();
    await fixture.whenStable();
    expect(element.querySelector('app-planet-detail')?.textContent).toContain('Earth');
  });

  it('should show a discovered planet after the delay', async () => {
    vi.useFakeTimers();
    try {
      const fixture = TestBed.createComponent(Planets);
      fixture.detectChanges();
      const element = fixture.nativeElement as HTMLElement;
      element.querySelector<HTMLButtonElement>('.toolbar button')?.click();
      vi.advanceTimersByTime(1500);
      fixture.detectChanges();
      expect(element.querySelectorAll('.planet-card').length).toBe(5);
    } finally {
      vi.useRealTimers();
    }
  });
});
