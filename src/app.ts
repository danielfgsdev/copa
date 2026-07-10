import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { swaggerDocument } from "@/docs/swagger";
import { selecoesRoutes } from "@/routes/selecoesRoutes";
import { partidasRoutes } from "@/routes/partidasRoutes";
import { errorHandler } from "@/middleware/errorHandler";

const app = express();

const corsOrigin = process.env.CORS_ORIGIN ?? "*";
const allowedOrigins = corsOrigin.split(",").map((origin) => origin.trim());

app.use(
  cors({
    origin: corsOrigin === "*" ? "*" : allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use("/selecoes", selecoesRoutes);
app.use("/partidas", partidasRoutes);

app.get("/", (_req, res) => {
  res.json({ status: "ok", mensagem: "Central de Resultados API" });
});

app.use(errorHandler);

export { app };
