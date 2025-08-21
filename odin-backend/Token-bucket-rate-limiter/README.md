# Token Bucket Rate Limiter

A simple offline simulator for token-bucket rate limiting algorithm. Built for a coding assignment.

## How to run it

First, make sure you have Node.js installed. Then:

```bash
# Install dependencies (just TypeScript and Node types)
npm install

# Run the test cases to see it working
npm test

# Or use it as a CLI tool
echo '{"capacity": 5, "refill_rate_per_sec": 2, "requests": [0.0, 0.1, 0.2]}' | npm start
```

## Input format

The program expects JSON input with these fields:

- `capacity` - max tokens the bucket can hold
- `refill_rate_per_sec` - how many tokens get added per second (can be fractional)
- `requests` - array of timestamps when requests arrive (must be in order)

## Example

Input:

```json
{
  "capacity": 5,
  "refill_rate_per_sec": 2,
  "requests": [0.0, 0.1, 0.2, 1.5, 1.6, 1.7, 3.9, 4.0]
}
```

Output:

```json
[
  { "t": 0.0, "allowed": true, "tokens_after": 4.0 },
  { "t": 0.1, "allowed": true, "tokens_after": 3.2 },
  { "t": 0.2, "allowed": true, "tokens_after": 2.4 },
  { "t": 1.5, "allowed": true, "tokens_after": 4.0 },
  { "t": 1.6, "allowed": true, "tokens_after": 3.2 },
  { "t": 1.7, "allowed": true, "tokens_after": 2.4 },
  { "t": 3.9, "allowed": true, "tokens_after": 4.0 },
  { "t": 4.0, "allowed": true, "tokens_after": 3.2 }
]
```

## How it works

1. Bucket starts full (tokens = capacity)
2. For each request:
   - Calculate time elapsed since last request
   - Add `elapsed * refill_rate_per_sec` tokens (capped at capacity)
   - If tokens >= 1: allow request and subtract 1 token
   - Otherwise: deny request
   - Record the decision and remaining tokens
