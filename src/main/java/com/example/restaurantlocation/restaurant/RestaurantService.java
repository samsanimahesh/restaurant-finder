package com.example.restaurantlocation.restaurant;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

@Service
public class RestaurantService {
    private static final double EARTH_RADIUS_KM = 6371.0088;
    private final RestaurantRepository repository;

    public RestaurantService(RestaurantRepository repository) {
        this.repository = repository;
    }

    public Optional<NearestRestaurantResponse> findNearest(double latitude, double longitude, Double maxDistanceKm) {
        return repository.findAll().stream()
                .map(restaurant -> NearestRestaurantResponse.from(
                        restaurant, distanceKm(latitude, longitude, restaurant.latitude(), restaurant.longitude())))
                .filter(result -> maxDistanceKm == null || result.distanceKm() <= maxDistanceKm)
                .min(Comparator.comparingDouble(NearestRestaurantResponse::distanceKm));
    }

    public List<NearestRestaurantResponse> findNearby(double latitude, double longitude, double maxDistanceKm) {
        return repository.findAll().stream()
                .map(restaurant -> NearestRestaurantResponse.from(
                        restaurant, distanceKm(latitude, longitude, restaurant.latitude(), restaurant.longitude())))
                .filter(result -> result.distanceKm() <= maxDistanceKm)
                .sorted(Comparator.comparingDouble(NearestRestaurantResponse::distanceKm))
                .toList();
    }

    static double distanceKm(double latitude1, double longitude1, double latitude2, double longitude2) {
        double latitudeDelta = Math.toRadians(latitude2 - latitude1);
        double longitudeDelta = Math.toRadians(longitude2 - longitude1);
        double a = Math.pow(Math.sin(latitudeDelta / 2), 2)
                + Math.cos(Math.toRadians(latitude1)) * Math.cos(Math.toRadians(latitude2))
                * Math.pow(Math.sin(longitudeDelta / 2), 2);
        return EARTH_RADIUS_KM * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    }
}
