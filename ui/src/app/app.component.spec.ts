import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideHttpClient()]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
  });

  it('creates the app', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the restaurant finder heading', () => {
    expect(fixture.nativeElement.querySelector('h1').textContent)
      .toContain('Find a great meal nearby');
  });

  it('shows only the selected restaurant view', () => {
    expect(fixture.nativeElement.querySelector('.card')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('app-nearby-restaurants')).toBeNull();

    fixture.componentInstance.showView('nearby');
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.card')).toBeNull();
    expect(fixture.nativeElement.querySelector('app-nearby-restaurants')).toBeTruthy();
  });
});
