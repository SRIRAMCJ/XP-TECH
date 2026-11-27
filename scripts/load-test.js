/**
 * XP-Tech Platform Load & Stress Test Simulator
 * Tests endpoint latency, concurrency handling, and rate limit (HTTP 429) triggers.
 *
 * Usage: node scripts/load-test.js [baseUrl]
 */

const http = require('http');

const BASE_URL = process.argv[2] || 'http://localhost:3000';
const TOTAL_REQUESTS = 50;
const CONCURRENCY = 10;

console.log(`\n======================================================`);
console.log(`  XP-TECH PLATFORM STRESS & PERFORMANCE TEST SUITE`);
console.log(`======================================================`);
console.log(`Target Host: ${BASE_URL}`);
console.log(`Concurrent Workers: ${CONCURRENCY}`);
console.log(`Total Requests: ${TOTAL_REQUESTS}\n`);

async function makeRequest(path) {
  const start = Date.now();
  return new Promise((resolve) => {
    const url = new URL(path, BASE_URL);
    const req = http.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          duration: Date.now() - start,
          retryAfter: res.headers['retry-after'],
        });
      });
    });

    req.on('error', (err) => {
      resolve({
        statusCode: 0,
        duration: Date.now() - start,
        error: err.message,
      });
    });
  });
}

async function runBenchmark() {
  const endpoints = ['/api/health', '/api/events', '/api/opportunities', '/api/blog'];

  for (const endpoint of endpoints) {
    console.log(`[TESTING] ${endpoint} with ${TOTAL_REQUESTS} requests...`);
    const latencies = [];
    let successes = 0;
    let rateLimited = 0;
    let failures = 0;

    for (let i = 0; i < TOTAL_REQUESTS; i += CONCURRENCY) {
      const batch = [];
      for (let j = 0; j < CONCURRENCY && i + j < TOTAL_REQUESTS; j++) {
        batch.push(makeRequest(endpoint));
      }
      const results = await Promise.all(batch);

      for (const res of results) {
        latencies.push(res.duration);
        if (res.statusCode >= 200 && res.statusCode < 300) {
          successes++;
        } else if (res.statusCode === 429) {
          rateLimited++;
        } else {
          failures++;
        }
      }
    }

    const avgLatency = Math.round(latencies.reduce((a, b) => a + b, 0) / latencies.length);
    const minLatency = Math.min(...latencies);
    const maxLatency = Math.max(...latencies);

    console.log(`   -> Completed: ${TOTAL_REQUESTS}`);
    console.log(`   -> HTTP 200 OK: ${successes}`);
    console.log(`   -> HTTP 429 Rate Limited: ${rateLimited}`);
    console.log(`   -> Failures/Errors: ${failures}`);
    console.log(`   -> Latency: Avg ${avgLatency}ms | Min ${minLatency}ms | Max ${maxLatency}ms\n`);
  }

  console.log(`======================================================`);
  console.log(`  BENCHMARK VERIFICATION COMPLETED`);
  console.log(`======================================================\n`);
}

runBenchmark();
