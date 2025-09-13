import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';

const users = new SharedArray('users', function () {
  return open('./users.csv').split('\n').slice(1).map(line => {
    const [user, passwd] = line.split(',');
    return { user, passwd };
  });
});

export const options = {
  scenarios: {
    constant_request_rate: {
      executor: 'constant-arrival-rate',
      rate: 20,
      timeUnit: '1s',
      duration: '5m',
      preAllocatedVUs: 50,
      maxVUs: 140,
    },
  },
  thresholds: {
    http_req_duration: ['p(95)<1500'],
    http_req_failed:   ['rate<0.03'],
  },
};

export default function () {
  const u = users[Math.floor(Math.random() * users.length)];
  const res = http.post(
    'https://fakestoreapi.com/auth/login',
    JSON.stringify({ username: u.user, password: u.passwd }),
    { headers: { 'Content-Type': 'application/json' } }
  );
  check(res, {
    'status 200': (r) => r.status === 200,
  });
  sleep(0.5);
}
