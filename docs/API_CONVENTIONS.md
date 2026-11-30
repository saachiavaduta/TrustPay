# TrustPay API Response Conventions

## Purpose
All TrustPay web and mobile clients should follow a consistent API response structure.

## Successful Responses

```json
{
  "success": true,
  "message": "Request completed successfully",
  "data": {},
  "timestamp": "ISO 8601 timestamp"
}
```

## Error Responses

```json
{
  "success": false,
  "message": "A readable error message",
  "error": {
    "code": "ERROR_CODE"
  },
  "timestamp": "ISO 8601 timestamp"
}
```

## Rules

1. Use `success: true` for successful requests.
2. Use `success: false` for failed requests.
3. Include a readable message.
4. Put successful response payloads inside `data`.
5. Use `error.code` to identify application errors.
6. Include timestamps in ISO 8601 format.
7. Use appropriate HTTP status codes.
8. Never expose passwords, tokens, secrets or stack traces.
9. Both web and mobile clients must follow the same convention.

## Existing Implementation

The current health endpoint returns:
- success
- message
- status
- timestamp

The current centralized error handler returns:
- success
- message

These existing responses remain compatible for now. New endpoints should follow the standard format above.

## Important Decision

The API response convention is shared across the TrustPay web, mobile and backend applications.