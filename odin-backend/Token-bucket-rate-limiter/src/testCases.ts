import { rateLimiter } from './rateLimiter';

function runTestCases() {
  console.log('Running test cases for token bucket rate limiter...\n');

  // Test case 1:
  const testCase1 = {
    name: 'Assignment Example',
    input: {
      capacity: 5,
      refill_rate_per_sec: 2,
      requests: [0.0, 0.1, 0.2, 1.5, 1.6, 1.7, 3.9, 4.0],
    },
    expected: [
      { t: 0.0, allowed: true, tokens_after: 4.0 },
      { t: 0.1, allowed: true, tokens_after: 3.2 },
      { t: 0.2, allowed: true, tokens_after: 2.4 },
      { t: 1.5, allowed: true, tokens_after: 4.0 }, // 2.4 + (1.3 * 2) = 5.0, capped at 5, then -1 = 4.0
      { t: 1.6, allowed: true, tokens_after: 3.2 }, // 4.0 + (0.1 * 2) = 4.2, then -1 = 3.2
      { t: 1.7, allowed: true, tokens_after: 2.4 }, // 3.2 + (0.1 * 2) = 3.4, then -1 = 2.4
      { t: 3.9, allowed: true, tokens_after: 4.0 }, // 2.4 + (2.2 * 2) = 6.8, capped at 5, then -1 = 4.0
      { t: 4.0, allowed: true, tokens_after: 3.2 }, // 4.0 + (0.1 * 2) = 4.2, then -1 = 3.2
    ],
  };

  // Test case 2:
  const testCase2 = {
    name: 'Simple Refill Rate',
    input: {
      capacity: 3,
      refill_rate_per_sec: 1,
      requests: [0.0, 1.0, 2.0, 3.0, 4.0],
    },
    expected: [
      { t: 0.0, allowed: true, tokens_after: 2.0 }, // Start with 3, use 1 = 2
      { t: 1.0, allowed: true, tokens_after: 2.0 }, // 2 + 1 = 3, use 1 = 2
      { t: 2.0, allowed: true, tokens_after: 2.0 }, // 2 + 1 = 3, use 1 = 2
      { t: 3.0, allowed: true, tokens_after: 2.0 }, // 2 + 1 = 3, use 1 = 2
      { t: 4.0, allowed: true, tokens_after: 2.0 }, // 2 + 1 = 3, use 1 = 2
    ],
  };

  // Test case 3:
  const testCase3 = {
    name: 'Rate Limiting in Action',
    input: {
      capacity: 1,
      refill_rate_per_sec: 0.5,
      requests: [0.0, 1.0, 2.0, 3.0],
    },
    expected: [
      { t: 0.0, allowed: true, tokens_after: 0.0 }, // Start with 1, use 1 = 0
      { t: 1.0, allowed: false, tokens_after: 0.5 }, // 0 + (1 * 0.5) = 0.5, can't use (need 1)
      { t: 2.0, allowed: true, tokens_after: 0.0 }, // 0.5 + (1 * 0.5) = 1.0, use 1 = 0
      { t: 3.0, allowed: false, tokens_after: 0.5 }, // 0 + (1 * 0.5) = 0.5, can't use
    ],
  };

  const testCases = [testCase1, testCase2, testCase3];

  testCases.forEach((testCase, index) => {
    console.log(`Test Case ${index + 1}: ${testCase.name}`);
    const result = rateLimiter(
      testCase.input.capacity,
      testCase.input.refill_rate_per_sec,
      testCase.input.requests
    );

    // Compare results
    let passed = true;
    if (result.length !== testCase.expected.length) {
      passed = false;
    } else {
      for (let i = 0; i < result.length; i++) {
        if (
          result[i].t !== testCase.expected[i].t ||
          result[i].allowed !== testCase.expected[i].allowed ||
          Math.abs(result[i].tokens_after - testCase.expected[i].tokens_after) >
            0.01
        ) {
          passed = false;
          break;
        }
      }
    }

    if (passed) {
      console.log('✅ PASSED\n');
    } else {
      console.log('❌ FAILED');
      console.log('Expected:', JSON.stringify(testCase.expected, null, 2));
      console.log('Got:     ', JSON.stringify(result, null, 2));
      console.log('');
    }
  });
}

// Run tests when this file is executed directly
if (require.main === module) {
  runTestCases();
}

export { runTestCases };
