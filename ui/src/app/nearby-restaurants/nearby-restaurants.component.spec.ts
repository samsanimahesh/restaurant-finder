import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NearbyRestaurantsComponent } from './nearby-restaurants.component';

describe('NearbyRestaurantsComponent', () => {
  let fixture: ComponentFixture<NearbyRestaurantsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NearbyRestaurantsComponent],
      providers: [provideHttpClient()]
    }).compileComponents();

    fixture = TestBed.createComponent(NearbyRestaurantsComponent);
    fixture.detectChanges();
  });

  it('creates the component with a 10 km default radius', () => {
    expect(fixture.componentInstance).toBeTruthy();
    expect(fixture.componentInstance.radiusKm).toBe(10);
  });
});
