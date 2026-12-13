import express from 'express';
import router from './routes/indexRouter.js';

const app = express();
app.use(express.json());
app.use(router);

app.get('/health', (req, res) => {
  res.status(200).json({status: 'OK',
    uptime: process.uptime(),
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

export default app;