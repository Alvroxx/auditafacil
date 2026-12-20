export const WHATSAPP_NUMBER = "5585994539402";
export const WHATSAPP_DISPLAY = "(85) 99453-9402";
export const INSTAGRAM_URL = "https://www.instagram.com/auditafacil.ai/";
export const ADMIN_LOGIN_URL = "https://admin.auditafacil.ai";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface DemoItem {
  t: string;
  crit?: boolean;
  bad?: string;
  fix?: string;
}

export interface DemoSegment {
  id: string;
  label: string;
  demoSelectValue: string;
  unit: string;
  title: string;
  items: DemoItem[];
}

export const DEMO_SEGMENTS: DemoSegment[] = [
  {
    id: "restaurante",
    label: "Restaurante",
    demoSelectValue: "restaurante",
    unit: "Unidade Centro",
    title: "Fechamento da cozinha",
    items: [
      { t: "Fogões e chapas desligados" },
      {
        t: "Câmara fria até 4 °C",
        crit: true,
        bad: "lido 9,8 °C",
        fix: "Verificar vedação e compressor da câmara fria",
      },
      { t: "Bancadas e utensílios higienizados" },
      {
        t: "Gás fechado",
        crit: true,
        bad: "registro aberto",
        fix: "Fechar o registro e revisar o procedimento de fechamento",
      },
      { t: "Lixo retirado e lixeiras limpas" },
    ],
  },
  {
    id: "supermercado",
    label: "Supermercado",
    demoSelectValue: "supermercado",
    unit: "Loja Aldeota",
    title: "Ronda de abertura",
    items: [
      {
        t: "Vencidos retirados da gôndola",
        crit: true,
        bad: "3 itens vencidos no laticínio",
        fix: "Retirar lotes vencidos e revisar o giro de estoque",
      },
      { t: "Etiquetas de preço conferidas" },
      {
        t: "Ilha de congelados até -18 °C",
        crit: true,
        bad: "lido -8 °C",
        fix: "Acionar a manutenção da ilha de congelados",
      },
      { t: "Corredores livres e limpos" },
      { t: "Extintores no lugar e sinalizados" },
    ],
  },
  {
    id: "lanchonete",
    label: "Lanchonete",
    demoSelectValue: "restaurante",
    unit: "Unidade Shopping",
    title: "Fechamento da lanchonete",
    items: [
      { t: "Chapa e fritadeira desligadas" },
      {
        t: "Óleo da fritadeira no padrão",
        crit: true,
        bad: "óleo escurecido",
        fix: "Trocar o óleo e registrar a data",
      },
      { t: "Balcão e vitrine higienizados" },
      {
        t: "Freezer fechado e na temperatura",
        crit: true,
        bad: "porta mal vedada",
        fix: "Trocar a borracha da porta do freezer",
      },
      { t: "Caixa conferido e fechado" },
    ],
  },
  {
    id: "clinica",
    label: "Clínica",
    demoSelectValue: "saude",
    unit: "Unidade Sul",
    title: "Abertura da clínica",
    items: [
      { t: "Recepção limpa e organizada" },
      {
        t: "Geladeira de vacinas de 2 a 8 °C",
        crit: true,
        bad: "lido 10,2 °C",
        fix: "Transferir as vacinas e acionar a manutenção",
      },
      { t: "Banheiros limpos e abastecidos" },
      {
        t: "Coletor de perfurocortantes no limite",
        crit: true,
        bad: "coletor acima do limite",
        fix: "Substituir o coletor e agendar a coleta",
      },
      { t: "Ar-condicionado funcionando" },
    ],
  },
];

export const DEMO_STEPS = ["Checklist", "Alerta", "Correção"] as const;
export const DEMO_OWNERS = [
  "Gerente da unidade",
  "Líder de turno",
  "Manutenção",
] as const;

export interface PortalTab {
  id: string;
  tabId: string;
  panelId: string;
  label: string;
  image: string;
  alt: string;
  captionTitle: string;
  captionText: string;
}

export const PORTAL_TABS: PortalTab[] = [
  {
    id: "painel",
    tabId: "tsPainel",
    panelId: "psPainel",
    label: "Painel",
    image: "/assets/portal-dashboard.webp",
    alt: "Painel do AuditaFácil com total de aplicações, tarefas concluídas, taxa de adesão de 100% e velocímetro de nota em 79,9%",
    captionTitle: "Visão global da rede:",
    captionText:
      "acompanhe aplicações, taxa de adesão, pendências do dia e velocímetro de conformidade em tempo real.",
  },
  {
    id: "operacional",
    tabId: "tsOper",
    panelId: "psOper",
    label: "Operacional",
    image: "/assets/portal-operacional.webp",
    alt: "Tela Operacional com cinco checklists concluídos na Matriz, adesão de 100% e conformidade média de 81%",
    captionTitle: "Acompanhamento loja por loja:",
    captionText:
      "veja o que já foi executado, o que está no prazo e a conformidade de cada setor da unidade.",
  },
  {
    id: "evolucao",
    tabId: "tsEvol",
    panelId: "psEvol",
    label: "Evolução",
    image: "/assets/portal-dashboard-graficos.webp",
    alt: "Gráficos de evolução da nota média e da taxa de adesão dos checklists ao longo do mês",
    captionTitle: "Histórico e tendência:",
    captionText:
      "compare a evolução da nota média e da adesão ao longo do mês para identificar padrões e agir cedo.",
  },
];

export interface OpsStoreSnapshot {
  id: string;
  label: string;
  adherence: string;
  avgScore: string;
  alerts: number;
  rows: Array<{
    name: string;
    status: string;
    score: string;
    tone: "ok" | "warn" | "bad";
  }>;
}

export const OPS_STORE_SNAPSHOTS: OpsStoreSnapshot[] = [
  {
    id: "matriz",
    label: "Matriz",
    adherence: "100%",
    avgScore: "81%",
    alerts: 0,
    rows: [
      { name: "Início de turno", status: "✓ Concluído", score: "93%", tone: "ok" },
      { name: "Açougue", status: "✓ Concluído", score: "70%", tone: "warn" },
      { name: "Hortifrúti", status: "✓ Concluído", score: "71%", tone: "warn" },
      { name: "Laticínios", status: "✓ Concluído", score: "100%", tone: "ok" },
    ],
  },
  {
    id: "centro",
    label: "Centro",
    adherence: "100%",
    avgScore: "93%",
    alerts: 1,
    rows: [
      { name: "Abertura de loja", status: "✓ Concluído", score: "96%", tone: "ok" },
      { name: "Câmara fria", status: "⚠ Alerta crítico", score: "62%", tone: "bad" },
      { name: "Salão e caixa", status: "✓ Concluído", score: "98%", tone: "ok" },
      { name: "Fechamento", status: "✓ Concluído", score: "94%", tone: "ok" },
    ],
  },
  {
    id: "shopping",
    label: "Shopping",
    adherence: "92%",
    avgScore: "76%",
    alerts: 0,
    rows: [
      { name: "Abertura", status: "✓ Concluído", score: "88%", tone: "ok" },
      { name: "Cozinha quente", status: "✓ Concluído", score: "72%", tone: "warn" },
      { name: "Vitrine e balcão", status: "✓ Concluído", score: "84%", tone: "ok" },
      { name: "Estoque seco", status: "✓ Concluído", score: "79%", tone: "warn" },
    ],
  },
];

export interface PricingTier {
  id: string;
  title: string;
  description: string;
  unitsRangeValue: string;
  ctaLabel: string;
  minUnits: number;
  maxUnits: number;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "ate-5",
    title: "Até 5 lojas",
    description:
      "Para quem quer tirar o checklist do papel e padronizar as primeiras unidades.",
    unitsRangeValue: "2-5",
    ctaLabel: "Pedir proposta para até 5 lojas",
    minUnits: 1,
    maxUnits: 5,
  },
  {
    id: "6-a-10",
    title: "De 6 a 10 lojas",
    description:
      "Para redes em crescimento que precisam comparar unidades e cobrar correções.",
    unitsRangeValue: "6-10",
    ctaLabel: "Pedir proposta para 6 a 10 lojas",
    minUnits: 6,
    maxUnits: 10,
  },
  {
    id: "mais-de-10",
    title: "Mais de 10 lojas",
    description:
      "Para redes e franquias. Condições combinadas com o nosso time.",
    unitsRangeValue: "11-50",
    ctaLabel: "Falar sobre +10 lojas",
    minUnits: 11,
    maxUnits: 999,
  },
];

export interface FaqItem {
  q: string;
  a: string;
  hasDemoLink?: boolean;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "Como funciona a demonstração?",
    a: "Uma pessoa do nosso time mostra o AuditaFácil com checklists do seu segmento e responde às suas dúvidas. Basta preencher o formulário: respondemos em até 1 dia útil.",
  },
  {
    q: "Preciso de internet na loja para fazer o checklist?",
    a: "Não. O app carrega as tarefas no início do dia e permite fazer o checklist completo, com fotos, sem conexão. Quando o celular volta ao Wi-Fi ou 4G, tudo sincroniza sozinho.",
  },
  {
    q: "Como sei que o auditor realmente esteve na loja?",
    a: "Pelo geofencing. No momento da auditoria, o app cruza o GPS do celular com o raio cadastrado da unidade. Se estiver fora, o relatório mostra “fora do perímetro”.",
  },
  {
    q: "Como funcionam os alertas no WhatsApp? Preciso conectar meu número?",
    a: "Não precisa. Os avisos saem de um número oficial do AuditaFácil. Quando um item crítico é reprovado, o gerente da unidade recebe na hora o relato com a foto.",
  },
  {
    q: "Os recursos mudam conforme o plano?",
    a: "Não. Todos os recursos e os usuários ilimitados estão em todas as faixas. O que muda é o número de lojas que você contrata.",
  },
  {
    q: "Existe teste grátis?",
    a: "Não temos período de teste. Em vez disso, fazemos uma demonstração gratuita com checklists do seu segmento, para você ver o AuditaFácil funcionando antes de contratar.",
  },
  {
    q: "Os celulares mais simples da equipe vão travar com tantas fotos?",
    a: "Não. O app tem câmera própria, que não abre o aplicativo pesado de câmera do celular, e comprime as fotos na hora. Funciona leve mesmo em aparelhos de entrada.",
  },
  {
    q: "O que acontece depois que aparece uma não conformidade?",
    a: "Ela pode virar na hora um plano de ação 5W2H, com responsável e prazo. Você acompanha a correção num Kanban em que o cartão muda de cor conforme o prazo se aproxima.",
  },
  {
    q: "Se eu atrasar uma fatura, perco meus dados?",
    a: "Não. Há 15 dias de carência com avisos para regularizar. Mesmo com o acesso suspenso, histórico, fotos e relatórios ficam preservados.",
  },
  {
    q: "Posso cancelar quando quiser?",
    a: "Sim. No plano mensal não há fidelidade: você cancela quando quiser, com aviso prévio de 30 dias, e tudo continua funcionando até lá. Nos planos semestral e anual, as condições valem pelo período contratado; para não renovar, basta avisar com 30 dias de antecedência.",
  },
  {
    q: "Consigo levar meus dados se cancelar?",
    a: "Sim, seus dados são seus. Você pode exportar históricos e relatórios de auditoria a qualquer momento, inclusive durante o aviso de cancelamento, e o nosso time ajuda se precisar.",
  },
  {
    q: "Quanto custa?",
    a: "Depende do número de lojas e do período contratado. Solicite uma demonstração e receba uma proposta para a sua operação.",
    hasDemoLink: true,
  },
];

export interface AudyAnswer {
  paragraphs: string[];
  bullets?: string[];
  source: string;
  action?: {
    type: "demo" | "whatsapp" | "section";
    label: string;
    href: string;
  };
}

export const AUDY_SUGGESTIONS = [
  "Como funciona a demonstração?",
  "Como funciona o GPS anti-fraude?",
  "Quais planos existem?",
  "Sugerir checklist para restaurante",
];

export function answerAudyQuestion(rawQuestion: string): AudyAnswer {
  const q = rawQuestion
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  if (
    q.includes("checklist") &&
    (q.includes("restaurante") ||
      q.includes("cozinha") ||
      q.includes("bar") ||
      q.includes("lanchonete"))
  ) {
    return {
      paragraphs: [
        "Posso te sugerir uma base real de **Abertura e Fechamento de Cozinha** usada no AuditaFácil:",
      ],
      bullets: [
        "Temperatura de câmaras frias e freezers (item crítico com foto obrigatória)",
        "Higienização de bancadas, coifa e utensílios antes do turno",
        "Validade e etiquetagem PVPS de insumos abertos",
        "Fechamento de registro de gás e desligamento de chapas (item crítico)",
        "Retirada de lixo e controle de estoque de limpeza",
      ],
      source: "Audy · Modelos de Checklists por Segmento",
      action: {
        type: "demo",
        label: "Ver rodando no meu restaurante",
        href: "#demo",
      },
    };
  }

  if (
    q.includes("checklist") &&
    (q.includes("supermercado") ||
      q.includes("mercado") ||
      q.includes("varejo") ||
      q.includes("loja"))
  ) {
    return {
      paragraphs: [
        "Para **Supermercados e Varejo**, os checklists mais usados cobrem abertura, perecíveis e prevenção de perdas:",
      ],
      bullets: [
        "Ronda de vencidos em laticínios, açougue e padaria (item crítico)",
        "Temperatura de ilhas de congelados (-18 °C) e resfriados com foto",
        "Conferência de etiquetas de preço e rupturas em gôndola",
        "Limpeza de corredores, frente de caixa e sinalização de extintores",
      ],
      source: "Audy · Modelos para Supermercados e Varejo",
      action: {
        type: "demo",
        label: "Ver demo para supermercados",
        href: "#demo",
      },
    };
  }

  if (
    q.includes("checklist") &&
    (q.includes("clinica") || q.includes("hospital") || q.includes("saude"))
  ) {
    return {
      paragraphs: [
        "Para **Clínicas e Saúde**, o foco é rastreabilidade sanitária e histórico imutável:",
      ],
      bullets: [
        "Controle de temperatura da geladeira de vacinas (2 °C a 8 °C — crítico)",
        "Nível dos coletores de perfurocortantes e descarte de resíduos",
        "Esterilização de salas e validade de materiais",
        "Higienização de recepção, banheiros e climatização",
      ],
      source: "Audy · Modelos para Clínicas",
      action: {
        type: "demo",
        label: "Solicitar demonstração",
        href: "#demo",
      },
    };
  }

  if (
    q.includes("gps") ||
    q.includes("geofenc") ||
    q.includes("fraude") ||
    q.includes("gaveta") ||
    q.includes("perimetro")
  ) {
    return {
      paragraphs: [
        "O AuditaFácil usa **geofencing** para garantir que a auditoria foi realmente feita dentro da unidade.",
        "No momento da resposta, o app cruza o GPS do celular com o raio cadastrado da loja. Se o auditor estiver fora do raio, o relatório sinaliza automaticamente **“fora do perímetro”** — eliminando a auditoria de gaveta.",
      ],
      source: "Documentação · Veracidade Geográfica e GPS",
      action: {
        type: "section",
        label: "Ver GPS na página",
        href: "#recursos",
      },
    };
  }

  if (
    q.includes("offline") ||
    q.includes("internet") ||
    q.includes("sinal") ||
    q.includes("celular") ||
    q.includes("trava") ||
    q.includes("camera")
  ) {
    return {
      paragraphs: [
        "O app funciona **100% sem internet**. Ele baixa as tarefas do dia no celular e permite preencher todo o checklist com fotos mesmo em subsolos ou câmaras frias sem sinal.",
        "Quando o aparelho volta ao Wi-Fi ou 4G, tudo sincroniza sozinho. Além disso, usamos **câmera própria leve** que comprime as fotos na hora para não travar celulares simples.",
      ],
      source: "Documentação · App de Campo Offline",
      action: {
        type: "demo",
        label: "Solicitar demonstração",
        href: "#demo",
      },
    };
  }

  if (
    q.includes("whatsapp") ||
    q.includes("alerta") ||
    q.includes("resumo") ||
    q.includes("numero")
  ) {
    return {
      paragraphs: [
        "Você **não precisa conectar o seu número** de WhatsApp. Os avisos saem diretamente de uma conta comercial oficial do AuditaFácil.",
        "Quando um item crítico é reprovado, o gerente certo recebe o relato com a foto **na hora**. Todo dia às 8h, a diretoria também recebe o resumo com a nota de cada unidade.",
      ],
      source: "Documentação · Alertas Críticos e Resumo Diário",
      action: {
        type: "demo",
        label: "Ver isso na demonstração",
        href: "#demo",
      },
    };
  }

  if (
    q.includes("plano") ||
    q.includes("preco") ||
    q.includes("valor") ||
    q.includes("custa") ||
    q.includes("usuario") ||
    q.includes("loja")
  ) {
    return {
      paragraphs: [
        "Você contrata pelo **número de lojas**, com planos **mensal, semestral ou anual**. Todos os recursos e **usuários ilimitados** estão incluídos em todas as faixas — sem módulo cobrado à parte.",
      ],
      bullets: [
        "Até 5 lojas (sob consulta)",
        "De 6 a 10 lojas (sob consulta)",
        "Mais de 10 lojas / redes e franquias (condições sob medida)",
      ],
      source: "Documentação · Planos e Limites",
      action: {
        type: "demo",
        label: "Receber proposta para minhas lojas",
        href: "#demo",
      },
    };
  }

  if (
    q.includes("demonstracao") ||
    q.includes("demo") ||
    q.includes("teste") ||
    q.includes("trial") ||
    q.includes("gratis")
  ) {
    return {
      paragraphs: [
        "Não trabalhamos com teste grátis solto — em vez disso, fazemos uma **demonstração gratuita e personalizada** com checklists do seu segmento para você ver o app e o painel funcionando na prática.",
        "Basta preencher o formulário na página e nosso time retorna em até **1 dia útil**.",
      ],
      source: "Documentação · Demonstração Gratuita",
      action: {
        type: "demo",
        label: "Solicitar demonstração grátis",
        href: "#demo",
      },
    };
  }

  if (
    q.includes("cancel") ||
    q.includes("fidelidade") ||
    q.includes("dado") ||
    q.includes("export") ||
    q.includes("seguranca") ||
    q.includes("imutavel")
  ) {
    return {
      paragraphs: [
        "No plano mensal **não há fidelidade** (apenas aviso prévio de 30 dias). Seus dados ficam isolados por empresa em **servidores no Brasil** e você pode exportar históricos e relatórios em PDF, Excel e CSV a qualquer momento.",
        "Toda auditoria concluída vira documento **somente leitura** (histórico imutável), pronto para Vigilância Sanitária, ISO ou franquias.",
      ],
      source: "Documentação · Segurança e Contratação",
      action: {
        type: "section",
        label: "Ver regras de segurança",
        href: "#seguranca",
      },
    };
  }

  if (
    q.includes("5w2h") ||
    q.includes("kanban") ||
    q.includes("acao") ||
    q.includes("sla") ||
    q.includes("nao conformidade")
  ) {
    return {
      paragraphs: [
        "Toda não conformidade pode virar imediatamente um **plano de ação 5W2H** com responsável, prazo e controle de SLA.",
        "Você acompanha tudo num **Kanban visual** (*A fazer → Fazendo → Feito*) onde o cartão muda de cor conforme o prazo se aproxima do vencimento.",
      ],
      source: "Documentação · Plano de Ação 5W2H",
      action: {
        type: "section",
        label: "Ver Kanban na página",
        href: "#recursos",
      },
    };
  }

  if (q.includes("revend") || q.includes("parceir")) {
    return {
      paragraphs: [
        "Temos um programa dedicado para quem atende **varejo, restaurantes, supermercados ou franquias** e quer levar o AuditaFácil para sua carteira de clientes.",
      ],
      source: "Documentação · Programa de Revendas",
      action: {
        type: "whatsapp",
        label: "Falar sobre revenda no WhatsApp",
        href: buildWhatsAppUrl(
          "Olá! Conversei com o Audy no site e quero saber sobre o programa de revenda do AuditaFácil.AI."
        ),
      },
    };
  }

  return {
    paragraphs: [
      "O **AuditaFácil.AI** reúne checklists com foto e GPS (mesmo sem internet), alertas críticos no WhatsApp, planos de ação 5W2H em Kanban e painel de conformidade para todas as suas lojas — com **usuários ilimitados**.",
      "Quer que eu te sugira um checklist para o seu segmento ou prefere agendar uma demonstração rápida com nosso time?",
    ],
    source: "Documentação Oficial · AuditaFácil.AI",
    action: {
      type: "whatsapp",
      label: "Falar com Vendas no WhatsApp",
      href: buildWhatsAppUrl(
        `Olá! Estava falando com o Audy no site sobre: "${rawQuestion.slice(0, 140)}" e quero saber mais.`
      ),
    },
  };
}
