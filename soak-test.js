import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  vus: 5,
  duration: '10m',
  thresholds: {
    http_req_duration: ['p(95)<800'],
    checks: ['rate>0.99'],
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

export default function () {
  // Rotate between a few endpoints
  let res = http.get(`${BASE_URL}/health`);
  check(res, { 'health 200': (r) => r.status === 200 });

  res = http.get(`${BASE_URL}/slow?ms=250`);
  check(res, { 'slow 200': (r) => r.status === 200 });

  const echo = http.post(`${BASE_URL}/echo`, JSON.stringify({ now: Date.now() }), {
    headers: { 'Content-Type': 'application/json' },
  });
  check(echo, { 'echo 200': (r) => r.status === 200 });

  sleep(1);
}
