# Restaurant Location Service

A Maven-based Spring Boot REST service that finds the nearest restaurant to a latitude and longitude using the Haversine formula.

## Requirements

- Java 17+
- Maven 3.6.3+

## Run

```bash
mvn spring-boot:run
```

Then call:

```bash
curl "http://localhost:8080/api/restaurants/nearest?latitude=41.8830&longitude=-87.6440"
```

Or use the separate Angular UI in the `ui` directory:

```bash
# Terminal 1: start the API
mvn spring-boot:run

# Terminal 2: install and start the UI
cd ui
npm install
npm start
```

Open [http://localhost:4200](http://localhost:4200) and select **Use my current location**. The Angular development server proxies `/api` requests to the Spring Boot service on port 8080. The browser asks for location permission; `localhost` is accepted as a secure context by modern browsers, while a deployed version must normally use HTTPS.

Optionally restrict results to a radius in kilometers:

```bash
curl "http://localhost:8080/api/restaurants/nearest?latitude=41.8830&longitude=-87.6440&maxDistanceKm=5"
```

The API returns `404 Not Found` if no restaurant is inside the requested radius. Coordinates are validated: latitude must be from -90 to 90 and longitude from -180 to 180.

To return every restaurant within a radius, ordered nearest first:

```bash
curl "http://localhost:8080/api/restaurants/nearby?latitude=41.8830&longitude=-87.6440&maxDistanceKm=10"
```

## Test

```bash
mvn test
```

The sample restaurant catalog is in `RestaurantRepository`. Replace it with a database-backed repository for production use.
