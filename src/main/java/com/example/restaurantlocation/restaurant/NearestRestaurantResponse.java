package com.example.restaurantlocation.restaurant;

public record NearestRestaurantResponse(
        long id,
        String name,
        String cuisine,
        double latitude,
        double longitude,
        double distanceKm) {

    static NearestRestaurantResponse from(Restaurant restaurant, double distanceKm) {
        return new NearestRestaurantResponse(
                restaurant.id(), restaurant.name(), restaurant.cuisine(),
                restaurant.latitude(), restaurant.longitude(), distanceKm);
    }
}
