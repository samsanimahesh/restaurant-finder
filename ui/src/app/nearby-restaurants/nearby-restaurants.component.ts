import { DecimalPipe } from '@angular/common';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface NearbyRestaurant {
  id: number;
  name: string;
  cuisine: string;
  latitude: number;
  longitude: number;
  distanceKm: number;
}

@Component({
  selector: 'app-nearby-restaurants',
  imports: [DecimalPipe, FormsModule],
  templateUrl: './nearby-restaurants.component.html',
  styleUrl: './nearby-restaurants.component.scss'
})
export class NearbyRestaurantsComponent {
  private readonly http = inject(HttpClient);

  radiusKm = 10;
  readonly loading = signal(false);
  readonly searched = signal(false);
  readonly errorMessage = signal('');
  readonly restaurants = signal<NearbyRestaurant[]>([]);

  findNearby(): void {
    this.errorMessage.set('');
    this.restaurants.set([]);
    this.searched.set(false);

    if (!navigator.geolocation) {
      this.errorMessage.set('Geolocation is not supported by this browser.');
      return;
    }

    if (!this.radiusKm || this.radiusKm <= 0) {
      this.errorMessage.set('Enter a search radius greater than zero.');
      return;
    }

    this.loading.set(true);
    navigator.geolocation.getCurrentPosition(
      (position) => this.loadRestaurants(position),
      (error) => this.locationFailed(error),
      { enableHighAccuracy: true, timeout: 10_000, maximumAge: 60_000 }
    );
  }

  private loadRestaurants(position: GeolocationPosition): void {
    const params = new HttpParams()
      .set('latitude', position.coords.latitude)
      .set('longitude', position.coords.longitude)
      .set('maxDistanceKm', this.radiusKm);

    this.http.get<NearbyRestaurant[]>('/api/restaurants/nearby', { params }).subscribe({
      next: (restaurants) => {
        this.restaurants.set(restaurants);
        this.searched.set(true);
        this.loading.set(false);
      },
      error: (_error: HttpErrorResponse) => {
        this.errorMessage.set('Could not load nearby restaurants. Please try again.');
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

    this.errorMessage.set(messages[error.code] ?? 'Could not get your current location.');
    this.loading.set(false);
  }
}
