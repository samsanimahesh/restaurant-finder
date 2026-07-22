import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { DecimalPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NearbyRestaurantsComponent } from './nearby-restaurants/nearby-restaurants.component';
import { FooterComponent } from './footer/footer.component';
import { HeaderComponent } from './header/header.component';
import { RestaurantView } from './header/header.component';

interface NearestRestaurant {
  id: number;
  name: string;
  cuisine: string;
  latitude: number;
  longitude: number;
  distanceKm: number;
}

@Component({
  selector: 'app-root',
  imports: [DecimalPipe, FormsModule, FooterComponent, HeaderComponent, NearbyRestaurantsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  private readonly http = inject(HttpClient);

  maxDistanceKm: number | null = null;
  readonly loading = signal(false);
  readonly status = signal('Ready when you are.');
  readonly restaurant = signal<NearestRestaurant | null>(null);
  readonly activeView = signal<RestaurantView>('nearest');

  showView(view: RestaurantView): void {
    this.activeView.set(view);
  }

  findNearest(): void {
    this.restaurant.set(null);

    if (!navigator.geolocation) {
      this.status.set('Geolocation is not supported by this browser.');
      return;
    }

    this.loading.set(true);
    this.status.set('Getting your current location…');
    navigator.geolocation.getCurrentPosition(
      (position) => this.search(position),
      (error) => this.locationFailed(error),
      { enableHighAccuracy: true, timeout: 10_000, maximumAge: 60_000 }
    );
  }

  private search(position: GeolocationPosition): void {
    let params = new HttpParams()
      .set('latitude', position.coords.latitude)
      .set('longitude', position.coords.longitude);

    if (this.maxDistanceKm != null && this.maxDistanceKm > 0) {
      params = params.set('maxDistanceKm', this.maxDistanceKm);
    }

    this.status.set('Searching for the nearest restaurant…');
    this.http.get<NearestRestaurant>('/api/restaurants/nearest', { params }).subscribe({
      next: (restaurant) => {
        this.restaurant.set(restaurant);
        this.status.set(`Location found with about ${Math.round(position.coords.accuracy)} m accuracy.`);
        this.loading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.status.set(
          error.status === 404
            ? 'No restaurant was found within the requested distance.'
            : 'Could not search for restaurants. Please try again.'
        );
        this.loading.set(false);
      }
    });
  }

  private locationFailed(error: GeolocationPositionError): void {
    const messages: Record<number, string> = {
      [error.PERMISSION_DENIED]: 'Location permission was denied. Allow location access and try again.',
      [error.POSITION_UNAVAILABLE]: 'Your current location is unavailable.',
      [error.TIMEOUT]: 'Getting your location took too long. Please try again.'
    };

    this.status.set(messages[error.code] ?? 'Could not get your current location.');
    this.loading.set(false);
  }
}
