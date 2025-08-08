import express from 'express';
import morgan from 'morgan';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(morgan('dev'));

// Health endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Slow endpoint to simulate latency
app.get('/slow', async (req, res) => {
  const ms = Number(req.query.ms || 500);
  await new Promise((r) => setTimeout(r, Math.max(0, ms)));
  res.json({ status: 'ok', delayedMs: ms });
});

// Error endpoint to simulate failures
app.get('/error', (req, res) => {
  const code = Number(req.query.code || 500);
  res.status(code).json({ error: `Simulated error with status ${code}` });
});

// Echo endpoint for POST payloads
app.post('/echo', (req, res) => {
  res.json({ received: req.body, headers: req.headers });
});

app.listen(PORT, () => {
  console.log(`API server listening on port ${PORT}`);
});
