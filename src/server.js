import express from "express";
import router from "./routes/indexRouter.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(router);

app.listen(PORT, () => {
  console.log(`el Servidor Express esta corriendo en: http://localhost:${PORT}`);
});