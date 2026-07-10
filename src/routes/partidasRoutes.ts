import { Router } from "express";
import { index, porRodada } from "@/controllers/partidasController";

const partidasRoutes = Router();

partidasRoutes.get("/", index);
partidasRoutes.get("/rodada/:numero", porRodada);

export { partidasRoutes };