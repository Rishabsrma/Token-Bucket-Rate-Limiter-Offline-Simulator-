export interface RateLimiterResult {
  t: number;
  allowed: boolean;
  tokens_after: number;
}

export function rateLimiter(
  capacity: number,
  refillRatePerSec: number,
  requests: number[]
): RateLimiterResult[] {
  if (!requests || requests.length === 0) {
    return [];
  }

  const results: RateLimiterResult[] = [];
  let currentTokens = capacity;
  let previousTime = requests[0];

  for (let i = 0; i < requests.length; i++) {
    const requestTime = requests[i];

    const timeElapsed = requestTime - previousTime;

    // Using Math.min to ensure we don't exceed capacity
    currentTokens = Math.min(
      capacity,
      currentTokens + timeElapsed * refillRatePerSec
    );

    let requestAllowed = false;
    if (currentTokens >= 1) {
      requestAllowed = true;
      currentTokens -= 1; // take one token
    }

    results.push({
      t: requestTime,
      allowed: requestAllowed,
      tokens_after: parseFloat(currentTokens.toFixed(1)), // Round to avoid floating point issues
    });

    // Update previous time for next iteration
    previousTime = requestTime;
  }

  return results;
}
