import express from 'express';
import router from './routes/indexRouter.js';
import swaggerUi from "swagger-ui-express";
import YAML from 'yamljs';

const app = express();
app.use(express.json());

const swaggerDocument = YAML.load("./src/docs/openapi.yaml");

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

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