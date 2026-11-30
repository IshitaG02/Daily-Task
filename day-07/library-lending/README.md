
# Day 7 – Docker Compose & Dependencies
## Library Lending System

### 1. Project Overview
This project demonstrates containerization of a Library Lending API using Docker Compose.

The application uses Node.js, Express, MongoDB, and Mongoose to manage library books.

### 2. Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- Docker
- Docker Compose

### 3. Project Architecture
The project contains two services:

- **App:** Runs the Express Library Lending API on port 5000.
- **MongoDB:** Runs the database on port 27017.

Docker Compose manages both services through a shared network.

### 4. Docker Compose Features

- Environment variables configure the application.
- A named volume (`library_mongo_data`) stores MongoDB data.
- MongoDB health check verifies database readiness.
- `depends_on` with `service_healthy` ensures the application starts after MongoDB becomes healthy.
- Restart policies help restart services when required.

### 5. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /health | Check application health |
| GET | /books | Retrieve all books |
| POST | /books | Add a new book |

### 6. Running the Project

Build and start services:

```bash
docker compose up --build -d
```

Check container status:

```bash
docker compose ps
```

Stop and remove containers:

```bash
docker compose down
```

### 7. Verification and Testing

The following tests were completed:

1. Docker images built successfully.
2. MongoDB container started and passed its health check.
3. Express application started successfully.
4. Health endpoint returned HTTP 200.
5. POST request successfully added a book.
6. GET request successfully retrieved the book.
7. Containers were removed and recreated.
8. Previously stored book data remained available after recreation.

### 8. Data Persistence

MongoDB uses the named volume `library_mongo_data`, mounted at `/data/db`.

The persistence test confirmed that database records survived container removal and recreation.

The volume was preserved by using `docker compose down` without the `-v` option.

### 9. Trade-off

Using a local MongoDB container makes development and testing reproducible and reduces dependency on an externally hosted database.

However, a local single-node database does not provide production-level high availability or managed backups. Production deployments should use appropriate database backups, security controls, and a managed database service where needed.

### 10. Evidence

Screenshots are available in the `evidence/` folder:

- `docker-compose-status.png`
- `persistence-test.png`
