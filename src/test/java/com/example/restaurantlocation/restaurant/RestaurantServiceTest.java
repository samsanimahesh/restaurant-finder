package com.example.restaurantlocation.restaurant;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;

class RestaurantServiceTest {
    private final RestaurantService service = new RestaurantService(new RestaurantRepository());

    @Test
    void findsNearestRestaurant() {
        var result = service.findNearest(41.8830, -87.6440, null);

        assertThat(result).isPresent();
        assertThat(result.orElseThrow().name()).isEqualTo("West Loop Tacos");
    }

    @Test
    void returnsEmptyWhenNoneAreInsideMaximumDistance() {
        assertThat(service.findNearest(40.7128, -74.0060, 10.0)).isEmpty();
    }

    @Test
    void returnsNearbyRestaurantsOrderedByDistance() {
        var results = service.findNearby(41.8830, -87.6440, 5.0);

        assertThat(results).extracting(NearestRestaurantResponse::name)
                .containsExactly("West Loop Tacos", "Lakeview Bistro", "River North Pizza");
        assertThat(results).extracting(NearestRestaurantResponse::distanceKm).isSorted();
    }

    @Test
    void calculatesKnownDistance() {
        assertThat(RestaurantService.distanceKm(41.8781, -87.6298, 40.7128, -74.0060))
                .isBetween(1140.0, 1150.0);
    }
}
