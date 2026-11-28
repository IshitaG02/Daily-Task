# Fleet Maintenance Tracker API

## 1. Project Overview

The Fleet Maintenance Tracker is a REST API designed to manage vehicle health, service due dates, and maintenance records.

It helps fleet managers track vehicles, monitor their condition, and maintain service history.

## 2. Technologies Used

- Node.js
- Express.js
- Bruno for API testing

## 3. Project Setup

### Prerequisites
- Node.js installed
- npm installed

### Installation

1. Clone or download the repository.
2. Open the project folder in the terminal.
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

The server runs at:

`http://localhost:5000`

## 4. REST API Endpoints

### 1. Get All Vehicles

**Method:** GET

**Endpoint:** `/vehicles`

**Success Status:** 200 OK

Returns all registered vehicles with their health details and service records.

### 2. Get Vehicle by ID

**Method:** GET

**Endpoint:** `/vehicles/:id`

**Success Status:** 200 OK

Returns details of a specific vehicle.

**Error Status:** 404 Not Found

Returned when the vehicle ID does not exist.

### 3. Add New Vehicle

**Method:** POST

**Endpoint:** `/vehicles`

**Success Status:** 201 Created

**Request Body:**

```json
{
  "registrationNumber": "RJ14EF9012",
  "model": "Hyundai Creta",
  "vehicleType": "SUV",
  "healthStatus": "Good",
  "mileage": 12000,
  "serviceDueDate": "2027-01-15"
}
```

### 4. Add Service Record

**Method:** POST

**Endpoint:** `/vehicles/:id/service-records`

**Success Status:** 201 Created

**Request Body:**

```json
{
  "serviceDate": "2026-11-28",
  "description": "Engine oil change and brake inspection",
  "cost": 3500,
  "odometer": 26000
}
```

## 5. Validation Rules

- All required vehicle fields must be provided.
- Mileage must be a non-negative number.
- Health status must be Good, Needs Attention, or Critical.
- Vehicle registration numbers must be unique.
- A service record must include its date, description, cost, and odometer reading.
- Service cost must be non-negative.
- Service odometer reading cannot be lower than the vehicle's current mileage.

## 6. HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 400 | Invalid request data |
| 404 | Vehicle not found |
| 409 | Duplicate registration number |

## 7. Design Decisions and Assumptions

- Vehicle information is stored in an in-memory JavaScript array.
- Each vehicle has a unique numeric ID.
- Service records are stored inside their associated vehicle.
- The API uses JSON for requests and responses.
- Data is temporary and resets when the server restarts.
- Authentication and database integration can be added in future versions.

## 8. Error Response Example

When a vehicle is not found:

```json
{
  "error": "Vehicle not found"
}
```

When invalid mileage is provided:

```json
{
  "error": "Mileage must be a non-negative number"
}
```

## 9. Testing

All four endpoints were tested using Bruno.

The following cases were verified:

- Fetching all vehicles.
- Fetching a vehicle by ID.
- Adding a new vehicle.
- Adding a service record.
- Rejecting negative mileage.
- Rejecting duplicate vehicle registration numbers.
- Returning 404 for an unknown vehicle.

Screenshots of API testing results are available in the `day-02/evidence` folder.

## 10. Conclusion

The Fleet Maintenance Tracker API successfully demonstrates REST API design and implementation using Express.js, including HTTP methods, request validation, status codes, JSON responses, and error handling.