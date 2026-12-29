import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('creates the app with default items', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
    expect(app.items.length).toBeGreaterThan(0);
  });

  it('adds, toggles, and deletes items', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    app.ngOnInit();

    const initialCount = app.items.length;
    app.onItemAdded('Leer 20 minutos');
    expect(app.items.length).toBe(initialCount + 1);

    const added = app.items[app.items.length - 1];
    app.onItemToggled(added.id);
    expect(app.items.find((i) => i.id === added.id)?.completed).toBe(true);

    app.onItemDeleted(added.id);
    expect(app.items.length).toBe(initialCount);
  });
});
