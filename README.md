
### `README.md` — *Performance Testing with k6*

````md
# Performance Testing with k6

This guide demonstrates how to use [k6](https://k6.io/) for performance and load testing in modern web applications. We'll cover installation, test script creation, test types, CLI output interpretation, and how to visualize results for decision-making.

---

## Why Performance Testing Matters

Performance testing ensures your application behaves reliably under expected (and unexpected) traffic loads. It helps:

- Identify bottlenecks early
- Prevent outages during high traffic
- Guide infrastructure scaling decisions
- Validate SLAs before release

---

## Installation

Install k6 via package manager or download the binary:

```bash
# macOS with Homebrew
brew install k6

# Ubuntu/Debian
sudo apt install k6

# Windows (via Chocolatey)
# Run PowerShell as Administrator first
choco install k6
````

> You can also use Docker: `docker run -i grafana/k6 run -`

---

## 🧪 Writing a Basic Test Script

Create a file called `test.js` (already included here and pointing to a local API by default):

```javascript
import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  vus: 10, // virtual users
  duration: '30s',
};
const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

export default function () {
  let res = http.get(`${BASE_URL}/health`);
  check(res, { 'status is 200': (r) => r.status === 200 });
  sleep(1);
}
```

Run the test:

```bash
k6 run test.js
```

> 📷 **Figure 1**: CLI output from `k6 run` showing test duration, status codes, and latency percentiles
> *(Insert screenshot here)*

---

## Local Dummy API (Dockerized)

This repo includes a simple Express API under `api-server/` with endpoints `/health`, `/slow?ms=...`, `/error?code=...`, and `/echo`.

Run it with Docker:

```powershell
cd api-server
docker build -t k6-demo-api .
docker run --rm -p 3000:3000 --name k6-demo-api k6-demo-api
```

Then point k6 to it:

```powershell
k6 run --env BASE_URL=http://localhost:3000 test.js
```

Optional richer run:

```powershell
k6 run --env BASE_URL=http://localhost:3000 soak-test.js
```

---

## Docker Compose (optional)

You can start the dummy API with Docker Compose from the repo root:

```powershell
docker compose up --build
# API on http://localhost:3000
```

Run k6 using Docker (no local k6 install required):

```powershell
# Mount the current folder so k6 can read scripts
docker run --rm -i -v ${PWD}:/scripts -w /scripts grafana/k6 run --env BASE_URL=http://host.docker.internal:3000 test.js
```

If `host.docker.internal` doesn’t resolve in your environment, use the container’s network appropriately or expose the API port and point k6 to `http://localhost:3000`.

---

## 📈 Understanding Test Types

| Test Type       | Purpose                                                                     |
| --------------- | --------------------------------------------------------------------------- |
| **Smoke Test**  | Fast, low load test to check basic responsiveness                           |
| **Load Test**   | Simulates expected user traffic to identify bottlenecks                     |
| **Stress Test** | Pushes system beyond normal limits to see where it breaks                   |
| **Soak Test**   | Runs over extended periods to check for memory leaks or resource exhaustion |

---

## 🧮 Interpreting CLI Output

k6 provides built-in metrics:

* `http_req_duration`: Total time for request
* `vus`: Active virtual users
* `checks`: Number of passed/failed assertions
* Percentiles: 95th/99th latency values for outlier detection

> 📷 **Figure 2**: Summary metrics with 95th and 99th percentile latency
> *(Insert screenshot here)*

---

## 📊 Visualizing Results (Optional)

You can integrate with:

* **k6 Cloud** for dashboards (free tier available)
* **InfluxDB + Grafana** for self-hosted metrics
* **CSV output** for custom charting

```bash
k6 run --out csv=results.csv test.js
```

> 📷 **Figure 3**: Load graph showing RPS (requests per second) during peak traffic
> *(Insert chart screenshot here)*

---

## Cleanup and Best Practices

* Use environment variables or config files for sensitive data
* Store scripts under version control with meaningful names
* Use tags and thresholds in larger test suites
* Integrate into CI/CD pipeline if feasible

---

## Repo Structure

```
/k6-guide
├── api-server/         # Dockerized dummy API (Express)
│   ├── Dockerfile
│   ├── package.json
│   ├── src/
│   └── README.md
├── docker-compose.yml  # Optional: start API easily
├── test.js             # Basic test script
├── soak-test.js        # Optional extended test
├── results.csv         # Optional CSV output
├── screenshots/        # Add your visuals here
└── README.md           # This guide
```

---

## Further Reading

* [k6 Docs](https://k6.io/docs/)
* [k6 Cloud](https://app.k6.io/)
* [k6 Examples](https://github.com/grafana/k6-examples)