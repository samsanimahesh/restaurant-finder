package com.example.restaurantlocation.restaurant;

import java.util.List;

import org.springframework.stereotype.Repository;

@Repository
public class RestaurantRepository {
    private final List<Restaurant> restaurants = List.of(
            new Restaurant(1, "Lakeview Bistro", "American", 41.8789, -87.6359),
            new Restaurant(2, "River North Pizza", "Italian", 41.8924, -87.6341),
            new Restaurant(3, "West Loop Tacos", "Mexican", 41.8846, -87.6441),
            new Restaurant(4, "Hyde Park Kitchen", "Soul Food", 41.7943, -87.5907),
            new Restaurant(5, "Wicker Park Curry", "Indian", 41.9088, -87.6796),
            new Restaurant(6, "Lakeside pizza and grill", "American", 33.154253, -96.947037));

    public List<Restaurant> findAll() {
        return restaurants;
    }
}
