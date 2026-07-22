package com.example.restaurantlocation.restaurant;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(RestaurantController.class)
@Import({RestaurantService.class, RestaurantRepository.class})
class RestaurantControllerTest {
    @Autowired
    private MockMvc mockMvc;

    @Test
    void returnsNearestRestaurant() throws Exception {
        mockMvc.perform(get("/api/restaurants/nearest")
                        .param("latitude", "41.8830")
                        .param("longitude", "-87.6440"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("West Loop Tacos"))
                .andExpect(jsonPath("$.distanceKm").isNumber());
    }

    @Test
    void rejectsInvalidCoordinates() throws Exception {
        mockMvc.perform(get("/api/restaurants/nearest")
                        .param("latitude", "91")
                        .param("longitude", "-87.6440"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void returnsNotFoundWhenNoRestaurantIsWithinRange() throws Exception {
        mockMvc.perform(get("/api/restaurants/nearest")
                        .param("latitude", "40.7128")
                        .param("longitude", "-74.0060")
                        .param("maxDistanceKm", "5"))
                .andExpect(status().isNotFound());
    }

    @Test
    void returnsAllNearbyRestaurantsOrderedByDistance() throws Exception {
        mockMvc.perform(get("/api/restaurants/nearby")
                        .param("latitude", "41.8830")
                        .param("longitude", "-87.6440")
                        .param("maxDistanceKm", "5"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(3))
                .andExpect(jsonPath("$[0].name").value("West Loop Tacos"))
                .andExpect(jsonPath("$[1].name").value("Lakeview Bistro"))
                .andExpect(jsonPath("$[2].name").value("River North Pizza"));
    }
}
