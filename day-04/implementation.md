# Day 4 – Express Middleware & Validation

## Objective
Build an Express API for an inventory manager with request logging, input validation, and centralized error handling.

## Features Implemented

1. **JSON Middleware:** Parses incoming JSON request bodies.
2. **Custom Request Logger:** Generates a unique request ID for every request, logs the HTTP method and URL, and adds the `X-Request-ID` response header.
3. **GET /inventory:** Returns all inventory items.
4. **POST /inventory:** Adds a new inventory item after validating the product name, supplier, stock, and threshold.
5. **Validation Middleware:** Rejects missing fields, invalid text, negative numbers, and non-integer stock values.
6. **Centralized Error Handler:** Handles validation errors in one place and returns appropriate HTTP status codes.
7. **Stock Replenishment Check:** Recommends contacting the supplier when stock falls below the threshold.

## Testing Performed

| Test | Expected Result | Status |
|---|---|---|
| GET inventory | 200 OK | Passed |
| Valid POST request | 201 Created | Passed |
| Negative stock | 400 Bad Request | Passed |
| Missing supplier | 400 Bad Request | Passed |
| Stock equals threshold | No replenishment required | Passed |
| Request ID logging | ID appears in terminal | Passed |
| Response header | X-Request-ID present | Passed |

## Edge Case

When stock is exactly equal to the threshold (10 = 10), the API returns `needsReplenishment: false` because the current condition checks whether stock is strictly less than the threshold.

## Conclusion

Successfully implemented and tested an Express inventory API using custom middleware, input validation, and centralized error handling.
