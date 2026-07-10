import { Router } from "express";
import { index, porGrupo, classificacao } from "@/controllers/selecoesController";

const selecoesRoutes = Router();

selecoesRoutes.get("/", index);
selecoesRoutes.get("/grupo/:letra", porGrupo);
selecoesRoutes.get("/classificacao/:grupo", classificacao);

export { selecoesRoutes };