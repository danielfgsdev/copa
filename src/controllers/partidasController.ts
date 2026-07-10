import type { Request, Response } from "express";
import { prisma } from "@/database/prisma";

async function index(_request: Request, response: Response) {
  const partidas = await prisma.partida.findMany({
    include: { mandante: true, visitante: true },
    orderBy: { rodada: "asc" },
  });

  response.json(partidas);
}

async function porRodada(request: Request, response: Response) {
  const rodada = parseInt(request.params.numero);

  if (isNaN(rodada)) {
    response.status(400).json({ message: "Rodada inválida." });
    return;
  }

  const partidas = await prisma.partida.findMany({
    where: { rodada },
    include: { mandante: true, visitante: true },
    orderBy: { id: "asc" },
  });

  response.json(partidas);
}

export { index, porRodada };