// Idempotency and Duplicate request

// Definition:
// Indempotency means, requesting the same logical operation does not create any side effects.
// It matters because clients gateways and worker retry when responses are lost or timeout even when the original operation succeed.
 

// Key points to keep in mind:

// 1) Use unique key / Idempotency key for each request.
// 2) Server stores the key + response
// 3) If the same key comes again return original response.
// 4) Prevents duplicate payments, orders, emails etc.

