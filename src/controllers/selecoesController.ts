import type { Request, Response } from "express";
import { prisma } from "@/database/prisma";

async function index(request: Request, response: Response) {
  const selecoes = await prisma.selecao.findMany({
    orderBy: [{ grupo: "asc" }, { nome: "asc" }],
  });

  response.json(selecoes);
}

async function porGrupo(request: Request, response: Response) {
  const { letra } = request.params;

  const selecoes = await prisma.selecao.findMany({
    where: { grupo: letra.toUpperCase() },
    orderBy: { nome: "asc" },
  });

  if (selecoes.length === 0) {
    response.status(404).json({ message: "Grupo não encontrado." });
    return;
  }

  response.json(selecoes);
}

async function classificacao(request: Request, response: Response) {
  const { grupo } = request.params;

  const selecoes = await prisma.selecao.findMany({
    where: { grupo: grupo.toUpperCase() },
  });

  if (selecoes.length === 0) {
    response.status(404).json({ message: "Grupo não encontrado." });
    return;
  }

  const ids = selecoes.map((s) => s.id);

  const partidas = await prisma.partida.findMany({
    where: {
      realizada: true,
      OR: [{ mandanteId: { in: ids } }, { visitanteId: { in: ids } }],
    },
  });

  const tabela = selecoes.map((selecao) => {
    let jogos = 0, vitorias = 0, empates = 0, derrotas = 0;
    let golsPro = 0, golsContra = 0;

    for (const partida of partidas) {
      const ehMandante = partida.mandanteId === selecao.id;
      const ehVisitante = partida.visitanteId === selecao.id;

      if (!ehMandante && !ehVisitante) continue;

      jogos++;

      const meuGols = ehMandante ? partida.golsMandante : partida.golsVisitante;
      const golsAdversario = ehMandante ? partida.golsVisitante : partida.golsMandante;

      golsPro += meuGols;
      golsContra += golsAdversario;

      if (meuGols > golsAdversario) vitorias++;
      else if (meuGols === golsAdversario) empates++;
      else derrotas++;
    }

    return {
      selecao: selecao.nome,
      sigla: selecao.sigla,
      bandeira: selecao.bandeira,
      jogos,
      pontos: vitorias * 3 + empates,
      vitorias,
      empates,
      derrotas,
      golsPro,
      golsContra,
      saldoGols: golsPro - golsContra,
    };
  });

  tabela.sort((a, b) =>
    b.pontos - a.pontos ||
    b.saldoGols - a.saldoGols ||
    b.golsPro - a.golsPro
  );

  response.json({ grupo: grupo.toUpperCase(), tabela });
}

export { index, porGrupo, classificacao };