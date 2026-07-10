import { PrismaClient } from "@prisma/client";

type TeamSeed = { nome: string; sigla: string; bandeira: string };
type MatchSeed = {
  mandante: string;
  visitante: string;
  golsMandante: number;
  golsVisitante: number;
  rodada: number;
  realizada: boolean;
  fase: string;
};

const team = (nome: string, sigla: string, countryCode: string): TeamSeed => ({
  nome,
  sigla,
  bandeira: `https://flagcdn.com/${countryCode}.svg`,
});

const match = (
  mandante: string,
  visitante: string,
  golsMandante: number,
  golsVisitante: number,
  rodada: number,
  fase = "Fase de Grupos",
  realizada = true,
): MatchSeed => ({
  mandante,
  visitante,
  golsMandante,
  golsVisitante,
  rodada,
  fase,
  realizada,
});

const grupos = [
  {
    letra: "A",
    selecoes: [team("México", "MEX", "mx"), team("África do Sul", "RSA", "za"), team("Coreia do Sul", "KOR", "kr"), team("Tchéquia", "CZE", "cz")],
    partidas: [match("MEX", "RSA", 2, 0, 1), match("KOR", "CZE", 2, 1, 1), match("CZE", "RSA", 1, 1, 2), match("MEX", "KOR", 1, 0, 2), match("RSA", "KOR", 1, 0, 3), match("CZE", "MEX", 0, 3, 3)],
  },
  {
    letra: "B",
    selecoes: [team("Canadá", "CAN", "ca"), team("Catar", "QAT", "qa"), team("Suíça", "SUI", "ch"), team("Bósnia e Herzegovina", "BIH", "ba")],
    partidas: [match("CAN", "BIH", 1, 1, 1), match("QAT", "SUI", 1, 1, 1), match("SUI", "BIH", 4, 1, 2), match("CAN", "QAT", 6, 0, 2), match("BIH", "QAT", 3, 1, 3), match("SUI", "CAN", 2, 1, 3)],
  },
  {
    letra: "C",
    selecoes: [team("Brasil", "BRA", "br"), team("Marrocos", "MAR", "ma"), team("Haiti", "HAI", "ht"), team("Escócia", "SCO", "gb-sct")],
    partidas: [match("HAI", "SCO", 0, 1, 1), match("BRA", "MAR", 1, 1, 1), match("SCO", "MAR", 0, 1, 2), match("BRA", "HAI", 3, 0, 2), match("MAR", "HAI", 4, 2, 3), match("SCO", "BRA", 0, 3, 3)],
  },
  {
    letra: "D",
    selecoes: [team("Estados Unidos", "USA", "us"), team("Paraguai", "PAR", "py"), team("Austrália", "AUS", "au"), team("Turquia", "TUR", "tr")],
    partidas: [match("USA", "PAR", 4, 1, 1), match("AUS", "TUR", 2, 0, 1), match("USA", "AUS", 2, 0, 2), match("TUR", "PAR", 0, 1, 2), match("PAR", "AUS", 0, 0, 3), match("TUR", "USA", 3, 2, 3)],
  },
  {
    letra: "E",
    selecoes: [team("Alemanha", "GER", "de"), team("Curaçao", "CUW", "cw"), team("Costa do Marfim", "CIV", "ci"), team("Equador", "ECU", "ec")],
    partidas: [match("CIV", "ECU", 1, 0, 1), match("GER", "CUW", 7, 1, 1), match("GER", "CIV", 2, 1, 2), match("ECU", "CUW", 0, 0, 2), match("CUW", "CIV", 0, 2, 3), match("ECU", "GER", 2, 1, 3)],
  },
  {
    letra: "F",
    selecoes: [team("Países Baixos", "NED", "nl"), team("Japão", "JPN", "jp"), team("Tunísia", "TUN", "tn"), team("Suécia", "SWE", "se")],
    partidas: [match("NED", "JPN", 2, 2, 1), match("SWE", "TUN", 5, 1, 1), match("NED", "SWE", 5, 1, 2), match("TUN", "JPN", 0, 4, 2), match("TUN", "NED", 1, 3, 3), match("JPN", "SWE", 1, 1, 3)],
  },
  {
    letra: "G",
    selecoes: [team("Bélgica", "BEL", "be"), team("Egito", "EGY", "eg"), team("Irã", "IRN", "ir"), team("Nova Zelândia", "NZL", "nz")],
    partidas: [match("BEL", "EGY", 1, 1, 1), match("IRN", "NZL", 2, 2, 1), match("BEL", "IRN", 0, 0, 2), match("NZL", "EGY", 1, 3, 2), match("NZL", "BEL", 1, 5, 3), match("EGY", "IRN", 1, 1, 3)],
  },
  {
    letra: "H",
    selecoes: [team("Espanha", "ESP", "es"), team("Cabo Verde", "CPV", "cv"), team("Arábia Saudita", "KSA", "sa"), team("Uruguai", "URU", "uy")],
    partidas: [match("ESP", "CPV", 0, 0, 1), match("KSA", "URU", 1, 1, 1), match("ESP", "KSA", 4, 0, 2), match("URU", "CPV", 2, 2, 2), match("URU", "ESP", 0, 1, 3), match("CPV", "KSA", 0, 0, 3)],
  },
  {
    letra: "I",
    selecoes: [team("França", "FRA", "fr"), team("Senegal", "SEN", "sn"), team("Noruega", "NOR", "no"), team("Iraque", "IRQ", "iq")],
    partidas: [match("FRA", "SEN", 3, 1, 1), match("IRQ", "NOR", 1, 4, 1), match("FRA", "IRQ", 3, 0, 2), match("NOR", "SEN", 3, 2, 2), match("SEN", "IRQ", 5, 0, 3), match("NOR", "FRA", 1, 4, 3)],
  },
  {
    letra: "J",
    selecoes: [team("Argentina", "ARG", "ar"), team("Argélia", "ALG", "dz"), team("Áustria", "AUT", "at"), team("Jordânia", "JOR", "jo")],
    partidas: [match("ARG", "ALG", 3, 0, 1), match("AUT", "JOR", 3, 1, 1), match("ARG", "AUT", 2, 0, 2), match("JOR", "ALG", 1, 2, 2), match("JOR", "ARG", 1, 3, 3), match("ALG", "AUT", 3, 3, 3)],
  },
  {
    letra: "K",
    selecoes: [team("Portugal", "POR", "pt"), team("Uzbequistão", "UZB", "uz"), team("Colômbia", "COL", "co"), team("República Democrática do Congo", "COD", "cd")],
    partidas: [match("POR", "COD", 1, 1, 1), match("UZB", "COL", 1, 3, 1), match("POR", "UZB", 5, 0, 2), match("COL", "COD", 1, 0, 2), match("COD", "UZB", 3, 1, 3), match("COL", "POR", 0, 0, 3)],
  },
  {
    letra: "L",
    selecoes: [team("Inglaterra", "ENG", "gb-eng"), team("Croácia", "CRO", "hr"), team("Gana", "GHA", "gh"), team("Panamá", "PAN", "pa")],
    partidas: [match("ENG", "CRO", 4, 2, 1), match("GHA", "PAN", 1, 0, 1), match("ENG", "GHA", 0, 0, 2), match("PAN", "CRO", 0, 1, 2), match("PAN", "ENG", 0, 2, 3), match("CRO", "GHA", 2, 1, 3)],
  },
];

const prisma = new PrismaClient();

async function main() {
  console.log("Limpando banco...");
  await prisma.partida.deleteMany();
  await prisma.selecao.deleteMany();

  console.log("Inserindo 48 seleções...");
  for (const grupo of grupos) {
    await prisma.selecao.createMany({
      data: grupo.selecoes.map((selecao) => ({ ...selecao, grupo: grupo.letra })),
    });
  }

  const selecoes = await prisma.selecao.findMany({ select: { id: true, sigla: true } });
  const ids = new Map(selecoes.map((selecao) => [selecao.sigla, selecao.id]));
  const partidas = grupos.flatMap((grupo) => grupo.partidas);

  console.log(`Inserindo ${partidas.length} partidas...`);
  await prisma.partida.createMany({
    data: partidas.map(({ mandante, visitante, ...partida }) => {
      const mandanteId = ids.get(mandante);
      const visitanteId = ids.get(visitante);
      if (!mandanteId || !visitanteId) {
        throw new Error(`Seleção não encontrada: ${mandante} x ${visitante}`);
      }
      return { ...partida, mandanteId, visitanteId };
    }),
  });

  console.log("Seed da Copa do Mundo 2026 concluída.");
}

main()
  .catch((error: unknown) => {
    console.error("Erro ao executar seed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });