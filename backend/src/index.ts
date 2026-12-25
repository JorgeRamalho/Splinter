import cors from "cors";
import express from "express";
import { api } from "./routes/api.js";

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(cors());
app.use(express.json());
app.use("/api", api);

app.get("/", (_req, res) => {
  res.json({
    product: "Splinter",
    message: "API do mentor acadêmico inteligente. Use /api/health.",
  });
});

app.listen(port, () => {
  console.log(`Splinter API em http://localhost:${port}`);
});
