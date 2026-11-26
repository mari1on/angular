import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Events } from './events';

describe('Events', () => {
  let component: Events;
  let fixture: ComponentFixture<Events>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Events],
    }).compileComponents();

    fixture = TestBed.createComponent(Events);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the event titles in cards', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelectorAll('.event-card')).toHaveLength(3);
    expect(compiled.textContent).toContain('Angular');
    expect(compiled.textContent).toContain('React');
    expect(compiled.textContent).toContain('Vue.js');
  });

  it('should count repeated likes and reservations until sold out', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const favoriteButton = compiled.querySelector('.favorite-button') as HTMLButtonElement;
    const reserveButton = compiled.querySelector('.reserve-button') as HTMLButtonElement;
    const counts = compiled.querySelector('.event-counts') as HTMLElement;

    expect(counts.textContent).toContain('Places disponibles : 10');
    expect(counts.textContent).toContain('Likes : 0');
    favoriteButton.click();
    favoriteButton.click();
    favoriteButton.click();
    fixture.detectChanges();
    expect(counts.textContent).toContain('Likes : 3');

    reserveButton.click();
    reserveButton.click();
    fixture.detectChanges();
    expect(counts.textContent).toContain('Places disponibles : 8');

    for (let i = 0; i < 8; i++) {
      reserveButton.click();
    }
    fixture.detectChanges();
    expect(counts.textContent).toContain('Places disponibles : 0');
    expect(reserveButton.disabled).toBe(true);
    reserveButton.click();
    fixture.detectChanges();
    expect(counts.textContent).toContain('Places disponibles : 0');
  });
});
