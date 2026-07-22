import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HeaderComponent] }).compileComponents();
    fixture = TestBed.createComponent(HeaderComponent);
    fixture.detectChanges();
  });

  it('renders the application brand', () => {
    expect(fixture.nativeElement.querySelector('.brand').textContent).toContain('Nearby');
  });

  it('highlights nearest by default', () => {
    const activeButton: HTMLButtonElement = fixture.nativeElement.querySelector('nav .active');
    expect(activeButton.textContent).toContain('Nearest');
    expect(activeButton.getAttribute('aria-current')).toBe('page');
  });
});
