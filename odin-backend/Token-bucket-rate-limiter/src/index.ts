import { rateLimiter } from './rateLimiter';

function main() {
  let inputData = '';

  process.stdin.setEncoding('utf8');

  process.stdin.on('data', (chunk) => {
    inputData += chunk;
  });

  process.stdin.on('end', () => {
    try {
      const input = JSON.parse(inputData.trim());

      if (
        typeof input.capacity !== 'number' ||
        typeof input.refill_rate_per_sec !== 'number' ||
        !Array.isArray(input.requests)
      ) {
        console.error(
          'Error: Invalid input format. Expected JSON with capacity, refill_rate_per_sec, and requests array.'
        );
        process.exit(1);
      }

      // Run the rate limiter simulation
      const results = rateLimiter(
        input.capacity,
        input.refill_rate_per_sec,
        input.requests
      );
      console.log(JSON.stringify(results, null, 2));
    } catch (error) {
      console.error('Error: Invalid JSON input');
      process.exit(1);
    }
  });

  process.stdin.on('error', () => {
    console.error('Error: No input provided');
    process.exit(1);
  });
}

if (require.main === module) {
  main();
}
