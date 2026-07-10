const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "Central de Resultados — Copa do Mundo 2026",
    version: "1.0.0",
    description: "API para consulta de seleções, partidas e classificação da fase de grupos.",
  },
  servers: [
    {
      url: "http://localhost:3333",
      description: "Servidor local",
    },
  ],
  tags: [
    { name: "Seleções", description: "Endpoints relacionados às seleções" },
    { name: "Partidas", description: "Endpoints relacionados às partidas" },
  ],
  paths: {
    "/selecoes": {
      get: {
        tags: ["Seleções"],
        summary: "Lista todas as seleções",
        description: "Retorna todas as seleções ordenadas por grupo e nome.",
        responses: {
          200: {
            description: "Lista de seleções",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Selecao" },
                },
              },
            },
          },
        },
      },
    },
    "/selecoes/grupo/{letra}": {
      get: {
        tags: ["Seleções"],
        summary: "Seleções por grupo",
        description: "Retorna as seleções de um grupo específico.",
        parameters: [
          {
            name: "letra",
            in: "path",
            required: true,
            description: "Letra do grupo (ex: A, B, C...)",
            schema: { type: "string", example: "A" },
          },
        ],
        responses: {
          200: {
            description: "Seleções do grupo",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Selecao" },
                },
              },
            },
          },
          404: {
            description: "Grupo não encontrado",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Erro" },
              },
            },
          },
        },
      },
    },
    "/selecoes/classificacao/{grupo}": {
      get: {
        tags: ["Seleções"],
        summary: "Classificação do grupo",
        description: "Calcula e retorna a tabela de classificação de um grupo, ordenada por pontos, saldo de gols e gols pró.",
        parameters: [
          {
            name: "grupo",
            in: "path",
            required: true,
            description: "Letra do grupo (ex: A, B, C...)",
            schema: { type: "string", example: "C" },
          },
        ],
        responses: {
          200: {
            description: "Tabela de classificação",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Classificacao" },
              },
            },
          },
          404: {
            description: "Grupo não encontrado",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Erro" },
              },
            },
          },
        },
      },
    },
    "/partidas": {
      get: {
        tags: ["Partidas"],
        summary: "Lista todas as partidas",
        description: "Retorna todas as partidas com dados das seleções, ordenadas por rodada.",
        responses: {
          200: {
            description: "Lista de partidas",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Partida" },
                },
              },
            },
          },
        },
      },
    },
    "/partidas/rodada/{numero}": {
      get: {
        tags: ["Partidas"],
        summary: "Partidas por rodada",
        description: "Retorna as partidas de uma rodada específica.",
        parameters: [
          {
            name: "numero",
            in: "path",
            required: true,
            description: "Número da rodada (1, 2 ou 3)",
            schema: { type: "integer", example: 1 },
          },
        ],
        responses: {
          200: {
            description: "Partidas da rodada",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Partida" },
                },
              },
            },
          },
          400: {
            description: "Rodada inválida",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Erro" },
              },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      Selecao: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          nome: { type: "string", example: "Brasil" },
          sigla: { type: "string", example: "BRA" },
          grupo: { type: "string", example: "C" },
          bandeira: { type: "string", example: "https://flagcdn.com/br.svg" },
          createdAt: { type: "string", format: "date-time" },
        },
      },
      Partida: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          mandanteId: { type: "integer", example: 1 },
          visitanteId: { type: "integer", example: 2 },
          golsMandante: { type: "integer", example: 2 },
          golsVisitante: { type: "integer", example: 0 },
          fase: { type: "string", example: "Fase de Grupos" },
          rodada: { type: "integer", example: 1 },
          realizada: { type: "boolean", example: true },
          mandante: { $ref: "#/components/schemas/Selecao" },
          visitante: { $ref: "#/components/schemas/Selecao" },
          createdAt: { type: "string", format: "date-time" },
        },
      },
      ItemClassificacao: {
        type: "object",
        properties: {
          selecao: { type: "string", example: "Brasil" },
          sigla: { type: "string", example: "BRA" },
          bandeira: { type: "string", example: "https://flagcdn.com/br.svg" },
          jogos: { type: "integer", example: 3 },
          pontos: { type: "integer", example: 7 },
          vitorias: { type: "integer", example: 2 },
          empates: { type: "integer", example: 1 },
          derrotas: { type: "integer", example: 0 },
          golsPro: { type: "integer", example: 7 },
          golsContra: { type: "integer", example: 1 },
          saldoGols: { type: "integer", example: 6 },
        },
      },
      Classificacao: {
        type: "object",
        properties: {
          grupo: { type: "string", example: "C" },
          tabela: {
            type: "array",
            items: { $ref: "#/components/schemas/ItemClassificacao" },
          },
        },
      },
      Erro: {
        type: "object",
        properties: {
          message: { type: "string", example: "Grupo não encontrado." },
        },
      },
    },
  },
};

export { swaggerDocument };