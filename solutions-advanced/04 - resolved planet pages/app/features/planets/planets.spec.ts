import { DeferBlockBehavior, DeferBlockState, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Planets } from './planets';

describe('Planets', () => {
  beforeEach(() => localStorage.removeItem('galaxy-builder-v1'));
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter([])] }));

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

  it('should show details of the selected planet', async () => {
    TestBed.configureTestingModule({ deferBlockBehavior: DeferBlockBehavior.Manual });
    const fixture = TestBed.createComponent(Planets);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('app-planet-detail')).toBeNull();
    element.querySelector<HTMLButtonElement>('.actions button.secondary')?.click();
    await fixture.whenStable();
    expect(element.textContent).toContain('Scroll here');
    expect(element.querySelector('app-planet-detail')).toBeNull();
    const [block] = await fixture.getDeferBlocks();
    await block.render(DeferBlockState.Complete);
    expect(element.querySelector('app-planet-detail')?.textContent).toContain('Earth');
  });

});
