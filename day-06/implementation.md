# Day 6 – Authentication & Authorization

## Project Context
Weather-Aware Gardening Tool

## 1. Objective
Implemented a JWT-based authentication and authorization system for a weather-aware gardening application. The system allows gardeners to register, log in, access personalized gardening recommendations, and receive notifications securely.

## 2. Technologies Used
- Node.js
- Express.js
- bcryptjs – Password hashing
- jsonwebtoken – JWT authentication
- dotenv – Environment variable management
- Bruno – API testing

## 3. Authentication Flow

1. A gardener registers using their name, email, and password.
2. The password is hashed using bcrypt with 10 salt rounds before storage.
3. During login, the submitted password is compared with the stored hash.
4. If credentials are correct, the server generates a JWT.
5. The JWT expires after 1 hour.
6. Protected routes verify the JWT before allowing access.

## 4. Authorization

### Protected Routes
- GET `/gardens/:ownerId/recommendations`
- GET `/gardens/:ownerId/notifications`

Only authenticated users can access these routes.

### Ownership Check
A gardener can access only their own garden. If they try to access another user's garden, the server returns 403 Forbidden.

### Role-Based Access
- GET `/gardens/admin`

Only users with the admin role can access this route. Normal gardeners are denied access.

## 5. Assumptions
- The application has two roles: user and admin.
- Public registration assigns the user role by default.
- User data is stored in an in-memory array for demonstration purposes.
- User data resets whenever the server restarts.
- Gardening recommendations are sample responses; a real weather API can be integrated later.

## 6. Testing Performed

| Test | Expected Result | Actual Result |
|---|---|---|
| Register a gardener | 201 Created | Passed |
| Login with valid credentials | 200 OK | Passed |
| Access recommendations with valid JWT | 200 OK | Passed |
| Access protected route without token | 401 Unauthorized | Passed |
| Access another user's garden | 403 Forbidden | Passed |
| Normal user accesses admin route | 403 Forbidden | Passed |

All the above tests were performed using Bruno.

## 7. Failure Case
When a user attempts to access a protected gardening route without providing a JWT, the server returns:

`401 Unauthorized`

This prevents unauthenticated users from accessing private gardening information.

## 8. Security and Threat Note
- Passwords are never stored as plain text; bcrypt hashing is used.
- JWT secrets are stored in the `.env` file and excluded from Git using `.gitignore`.
- Tokens expire after one hour.
- Protected routes verify tokens before granting access.
- Role and ownership checks prevent unauthorized access.
- In a production application, HTTPS, login rate limiting, secure token storage, and a persistent database should also be implemented.

## 9. Conclusion
Successfully implemented and tested JWT authentication, password hashing, token expiry, protected routes, role-based authorization, and garden ownership checks for the weather-aware gardening application.