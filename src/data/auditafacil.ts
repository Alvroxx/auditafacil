export const AUDITAFACIL_LINKS = {
  portalLogin: "https://admin.auditafacil.ai/",
  revenda: "https://www.auditafacil.ai/revenda/",
  instagram: "https://www.instagram.com/auditafacil.ai/",
  whatsappNumber: "5585994539402",
  whatsappDisplay: "(85) 99453-9402",
  whatsappBase:
    "https://wa.me/5585994539402?text=Ol%C3%A1%2C%20gostaria%20de%20conhecer%20o%20AuditaF%C3%A1cil.AI",
  whatsappFaq:
    "https://wa.me/5585994539402?text=Ol%C3%A1!%20Tenho%20uma%20d%C3%BAvida%20sobre%20o%20AuditaF%C3%A1cil.",
};

export const METRICS = [
  { value: "+40 mil", label: "Auditorias realizadas", detail: "com registro fotográfico e GPS" },
  { value: "+230 mil", label: "Fotos de evidência", detail: "comprimidas e auditáveis no campo" },
  { value: "+90", label: "Empresas atendidas", detail: "restaurantes, supermercados e redes" },
  { value: "Ilimitados", label: "Usuários em todos os planos", detail: "sem cobrança por assento ou módulo" },
];

export type SegmentKey = "restaurante" | "supermercado" | "lanchonete" | "clinica";

export interface SimCheckItem {
  id: string;
  label: string;
  critical?: boolean;
  failValue: string;
  actionTitle: string;
  actionOwner: string;
}

export interface SegmentSimulation {
  key: SegmentKey;
  label: string;
  checklistName: string;
  unitName: string;
  items: SimCheckItem[];
}

export const SEGMENT_SIMULATIONS: SegmentSimulation[] = [
  {
    key: "restaurante",
    label: "Restaurante",
    checklistName: "Fechamento da cozinha",
    unitName: "Unidade Centro",
    items: [
      {
        id: "r1",
        label: "Fogões e chapas desligados",
        failValue: "Chapa lateral ligada após expediente",
        actionTitle: "Revisar rotina de desligamento com plantonista",
        actionOwner: "Chef de Cozinha",
      },
      {
        id: "r2",
        label: "Câmara fria até 4 °C",
        critical: true,
        failValue: "8,4 °C — fora da faixa segura",
        actionTitle: "Trocar borracha da câmara fria e revisar termostato",
        actionOwner: "Gerente da Unidade",
      },
      {
        id: "r3",
        label: "Bancadas e utensílios higienizados",
        failValue: "Bancada de preparo sem sanitização",
        actionTitle: "Reforçar checklist de sanitização pós-turno",
        actionOwner: "Líder de Turno",
      },
      {
        id: "r4",
        label: "Gás fechado",
        critical: true,
        failValue: "Registro principal parcialmente aberto",
        actionTitle: "Instalar trava visual no registro de gás",
        actionOwner: "Manutenção",
      },
      {
        id: "r5",
        label: "Lixo retirado e lixeiras limpas",
        failValue: "Resíduo orgânico mantido na cozinha",
        actionTitle: "Descartar resíduos e higienizar lixeiras",
        actionOwner: "Auxiliar de Limpeza",
      },
    ],
  },
  {
    key: "supermercado",
    label: "Supermercado",
    checklistName: "Abertura de loja & perecíveis",
    unitName: "Loja Shopping",
    items: [
      {
        id: "s1",
        label: "Balcão do açougue entre 0 °C e 4 °C",
        critical: true,
        failValue: "7,2 °C no balcão central",
        actionTitle: "Acionar refrigeração e remanejar cortes",
        actionOwner: "Encarregado Açougue",
      },
      {
        id: "s2",
        label: "Validade dos laticínios conferida (PVPS)",
        critical: true,
        failValue: "3 lotes vencendo hoje na gôndola",
        actionTitle: "Retirar lotes críticos e aplicar etiqueta de giro",
        actionOwner: "Líder de Frios",
      },
      {
        id: "s3",
        label: "Hortifrúti sem itens avariados",
        failValue: "Caixas com frutas amassadas expostas",
        actionTitle: "Fazer triagem imediata da banca",
        actionOwner: "Repositor Hortifrúti",
      },
      {
        id: "s4",
        label: "Piso limpo, seco e sinalizado",
        failValue: "Acúmulo de água próximo ao corredor 4",
        actionTitle: "Secar corredor e posicionar cone de aviso",
        actionOwner: "Equipe de Limpeza",
      },
      {
        id: "s5",
        label: "Fundo de troco e PDVs conferidos",
        failValue: "Caixa 3 sem bobina reserva",
        actionTitle: "Repor bobinas nos PDVs antes da abertura",
        actionOwner: "Fiscal de Caixa",
      },
    ],
  },
  {
    key: "lanchonete",
    label: "Lanchonete",
    checklistName: "Início de turno & salão",
    unitName: "Unidade Bairro",
    items: [
      {
        id: "l1",
        label: "Óleo da fritadeira dentro do padrão",
        critical: true,
        failValue: "Óleo escurecido acima do limite",
        actionTitle: "Realizar troca completa do óleo e filtrar cuba",
        actionOwner: "Operador de Chapa",
      },
      {
        id: "l2",
        label: "Geladeira de bebidas a 2 °C",
        failValue: "6,5 °C — porta com vedação frouxa",
        actionTitle: "Ajustar dobradiça da expositora",
        actionOwner: "Gerente de Turno",
      },
      {
        id: "l3",
        label: "Molhos e insumos etiquetados com validade",
        critical: true,
        failValue: "Bisnagas sem etiqueta de abertura",
        actionTitle: "Descartar sem rastreio e reetiquetar lote",
        actionOwner: "Líder de Cozinha",
      },
      {
        id: "l4",
        label: "Vitrine e balcão padronizados",
        failValue: "Vitrine com iluminação desligada",
        actionTitle: "Substituir fita LED da vitrine",
        actionOwner: "Manutenção",
      },
      {
        id: "l5",
        label: "Uniformes e EPIs completos na equipe",
        failValue: "1 atendente sem touca descartável",
        actionTitle: "Fornecer kit EPI no vestiário",
        actionOwner: "Supervisor",
      },
    ],
  },
  {
    key: "clinica",
    label: "Clínica",
    checklistName: "Conformidade & esterilização",
    unitName: "Unidade Jardins",
    items: [
      {
        id: "c1",
        label: "Geladeira de vacinas entre 2 °C e 8 °C",
        critical: true,
        failValue: "9,1 °C — pico térmico detectado",
        actionTitle: "Acionar contingência térmica e técnico de frio",
        actionOwner: "Resp. Técnica",
      },
      {
        id: "c2",
        label: "Autoclave com ciclo e teste biológico ok",
        critical: true,
        failValue: "Registro do ciclo da manhã pendente",
        actionTitle: "Validar teste biológico antes de liberar kit",
        actionOwner: "Enfermagem",
      },
      {
        id: "c3",
        label: "Descarte de perfurocortantes dentro do limite",
        failValue: "Caixa Descarpack acima da linha tracejada",
        actionTitle: "Lacrar caixa e substituir imediatamente",
        actionOwner: "Auxiliar de Sala",
      },
      {
        id: "c4",
        label: "Recepção higienizada e álcool abastecido",
        failValue: "Dispenser da entrada vazio",
        actionTitle: "Reabastecer dispensers da recepção",
        actionOwner: "Recepção",
      },
      {
        id: "c5",
        label: "Consultórios prontos com kit descartável",
        failValue: "Sala 2 sem lençol de papel reserva",
        actionTitle: "Repor insumos nos consultórios",
        actionOwner: "Apoio Clínico",
      },
    ],
  },
];

export const PAIN_COMPARISONS = [
  {
    problemTitle: "Checklist no papel ou na planilha",
    problemDesc: "Folhas que somem e planilhas que ninguém consolida.",
    solutionDesc: "Checklist no celular e relatório pronto ao salvar.",
  },
  {
    problemTitle: "Fotos soltas no grupo do WhatsApp",
    problemDesc: "Informação perdida no meio da conversa; ninguém sabe o que ficou para trás.",
    solutionDesc: "Cada foto fica na auditoria, e o alerta crítico chega ao gerente certo.",
  },
  {
    problemTitle: "A “auditoria de gaveta”",
    problemDesc: "Checklist marcado sem ninguém ter passado na loja.",
    solutionDesc: "O GPS confere se a auditoria foi feita dentro do raio da loja.",
  },
  {
    problemTitle: "Medo da fiscalização",
    problemDesc: "Produto vencido, temperatura fora do limite, padrão diferente em cada unidade.",
    solutionDesc: "Histórico imutável, com fotos, pronto para a Vigilância.",
  },
];

export const THREE_STEPS = [
  {
    num: "01",
    title: "Configure",
    description:
      "Cadastre as unidades (pelo CEP e CNPJ), defina o raio de geofencing de cada loja e monte seus checklists — ou parta de um modelo pronto.",
  },
  {
    num: "02",
    title: "Execute",
    description:
      "A equipe recebe as tarefas do dia no celular e realiza o checklist na loja com câmera própria, foto de evidência e GPS — mesmo sem internet.",
  },
  {
    num: "03",
    title: "Decida",
    description:
      "Alertas críticos na hora no WhatsApp, resumo às 8h, planos de ação 5W2H andando no Kanban e a saúde de cada unidade em tempo real no painel.",
  },
];

export const PORTAL_SCREENS = [
  {
    id: "dashboard",
    label: "Painel Executivo",
    title: "A saúde da rede inteira em um olhar",
    description:
      "Total de aplicações, taxa de adesão, tarefas atrasadas e velocímetro de conformidade por período, unidade, departamento e template.",
    image: "/assets/portal-dashboard.webp",
    highlight: "Taxa de adesão 100% · Nota média 79,9%",
  },
  {
    id: "operacional",
    label: "Operacional",
    title: "A operação do dia, loja por loja",
    description:
      "Acompanhe em tempo real o que já foi concluído, o que está no prazo e o que atrasou em cada setor, com semáforo de notas e versão para imprimir.",
    image: "/assets/portal-operacional.webp",
    highlight: "Visão em tempo real · Semáforo por setor",
  },
  {
    id: "evolucao",
    label: "Evolução",
    title: "Tendência de conformidade e ranking entre unidades",
    description:
      "Compare a evolução da nota média e da taxa de adesão ao longo do mês para identificar gargalos antes que virem prejuízo ou autuação.",
    image: "/assets/portal-dashboard-graficos.webp",
    highlight: "Histórico comparativo · Decisão baseada em dados",
  },
];

export const ROLE_PROFILES = [
  {
    id: "dono",
    label: "Dono ou diretor",
    quote: "“Quero saber como estão todas as lojas sem ligar para cada gerente.”",
    bullets: [
      "Painel com a saúde de toda a rede em tempo real",
      "Ranking comparativo entre unidades e setores",
      "Resumo diário às 8h no WhatsApp com o placar de cada loja",
      "Histórico imutável com fotos pronto para fiscalizações e franquias",
    ],
  },
  {
    id: "gerente",
    label: "Gerente",
    quote: "“Preciso ser avisado no instante em que algo crítico foge do padrão.”",
    bullets: [
      "Alerta crítico instantâneo no WhatsApp com relato e foto da loja",
      "Não conformidades viram plano de ação 5W2H em 1 clique",
      "Kanban com controle de SLA que esquenta de cor perto do prazo",
      "Acompanhamento de tarefas pendentes e atrasadas sem cobrar no grupo",
    ],
  },
  {
    id: "campo",
    label: "Equipe de campo",
    quote: "“Preciso de um app rápido que não trave e funcione até no subsolo.”",
    bullets: [
      "Funciona 100% sem internet na loja e sincroniza ao voltar o sinal",
      "Câmera própria leve que comprime fotos na hora sem travar o celular",
      "8 tipos de resposta, de foto a temperatura e valor em R$",
      "Lembretes antes do prazo para nada ficar esquecido no turno",
    ],
  },
];

export const SEGMENTS_LIST = [
  "Restaurantes e bares",
  "Supermercados",
  "Franquias",
  "Varejo",
  "Indústria de alimentos",
  "Clínicas",
];

export const NON_NEGOTIABLE_RULES = [
  {
    title: "Isolamento total",
    description:
      "Dados, fotos e relatórios de cada empresa ficam completamente isolados e nunca se misturam com os de outro cliente.",
    badge: "Segurança Multi-Tenant",
  },
  {
    title: "Veracidade geográfica",
    description:
      "Cada auditoria registra exatamente onde foi feita via geofencing. Fim definitivo do checklist marcado de longe.",
    badge: "Geofencing GPS",
  },
  {
    title: "Memória imutável",
    description:
      "Auditoria concluída vira documento somente leitura. Mudar um modelo hoje jamais reescreve o passado.",
    badge: "Pronto para Vigilância & ISO",
  },
];

export const PLAN_TIERS = [
  {
    name: "Até 5 lojas",
    badge: "Início Estruturado",
    description:
      "Para quem quer tirar o checklist do papel e padronizar as primeiras unidades com rigor operacional.",
    priceLabel: "Sob consulta",
    featured: false,
  },
  {
    name: "De 6 a 10 lojas",
    badge: "Mais Procurado",
    description:
      "Para redes em crescimento que precisam comparar unidades, acompanhar adesão e cobrar correções com SLA.",
    priceLabel: "Sob consulta",
    featured: true,
  },
  {
    name: "Mais de 10 lojas",
    badge: "Redes & Franquias",
    description:
      "Para grandes operações, redes e franqueadoras. Condições combinadas diretamente com o nosso time.",
    priceLabel: "Sob consulta",
    featured: false,
  },
];

export const INCLUDED_FEATURES = [
  {
    group: "Auditoria em campo",
    items: [
      "Checklists com 8 tipos de resposta",
      "Recorrentes ou esporádicos, sob demanda",
      "“Não se aplica” com justificativa obrigatória",
      "Fotos de evidência e GPS (geofencing) da loja",
      "Funciona sem internet na loja",
    ],
  },
  {
    group: "Gestão da rede",
    items: [
      "Tarefas delegadas à loja ou ao setor",
      "Lembretes antes do prazo e alerta de atraso",
      "Painel, ranking e filtros por loja",
      "Exportação em PDF (com sua marca), Excel e CSV",
      "Histórico imutável somente leitura",
    ],
  },
  {
    group: "Ação e comunicação",
    items: [
      "Alertas críticos e resumo diário no WhatsApp",
      "Plano de ação 5W2H e Kanban com SLA",
      "Usuários ilimitados, por convite",
      "Cadastro de loja pelo CEP e CNPJ",
      "Audy, o copiloto de IA, para tirar dúvidas",
      "Análise dos resultados pelo Audy (Em breve)",
    ],
  },
];

export const FAQ_ITEMS = [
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
    a: "Não precisa. Os avisos saem de um número oficial do AuditaFácil. Quando um item crítico é reprovado, o gerente da unidade recebe na hora o relato com a foto — respeitando inclusive o horário de quem opera de madrugada.",
  },
  {
    q: "Os recursos mudam conforme o plano?",
    a: "Não. Todos os recursos e os usuários ilimitados estão em todas as faixas. O que muda é apenas o número de lojas que você contrata.",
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
    a: "Depende do número de lojas e do período contratado (mensal, semestral ou anual). Solicite uma demonstração e receba uma proposta para a sua operação.",
  },
];

export const AUDY_DEMO_QA = [
  {
    prompt: "Funciona sem internet na loja?",
    answer:
      "Sim! O app carrega todas as tarefas do dia e permite preencher o checklist completo — inclusive tirando fotos — mesmo em subsolos ou câmaras sem sinal. Assim que o celular reconectar ao Wi-Fi ou 4G, tudo sincroniza automaticamente.",
  },
  {
    prompt: "Monte um checklist para restaurante",
    answer:
      "Criei um modelo pronto de Abertura & Fechamento de Cozinha: 1) Câmara fria até 4 °C [Crítico], 2) Registro de gás fechado [Crítico], 3) Fogões e chapas desligados, 4) Bancadas higienizadas com foto obrigatória, 5) Descarte de resíduos. Quer que eu adicione controle de validade PVPS?",
  },
  {
    prompt: "Como evita a auditoria de gaveta?",
    answer:
      "Com Geofencing GPS! Ao iniciar e salvar cada auditoria, o AuditaFácil cruza a coordenada do aparelho com o raio configurado da loja. Qualquer resposta enviada fora da unidade é marcada automaticamente como “Fora do perímetro” no relatório.",
  },
  {
    prompt: "Quantos usuários posso cadastrar?",
    answer:
      "Usuários ilimitados em todos os planos! Você pode convidar donos, diretores, gerentes, auditores e toda a equipe de campo sem pagar nada a mais por usuário.",
  },
];
