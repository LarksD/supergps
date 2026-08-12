/**
 * SuperGPS - Definições de Layouts de Supermercado e Topologia de Rotas
 */

const SUPERMARKET_LAYOUTS = {
  default: {
    id: 'default',
    name: 'Supermercado Padrão (5 Corredores + Perímetro)',
    description: 'Layout ideal com corredores centrais e setores de perecíveis nas extremidades.',
    svgWidth: 800,
    svgHeight: 520,
    // Ordem estrita de preservação e fluxo de circulação (0 a 10)
    sectors: [
      {
        id: 'entrance',
        name: 'Entrada / Início',
        shortName: 'Entrada',
        type: 'start',
        order: 0,
        x: 60,
        y: 460,
        color: '#3B82F6',
        icon: 'door-open',
        description: 'Ponto de partida. Pegue seu carrinho ou cesta.',
        packingAdvice: null,
        tip: 'Dica: Pegue um carrinho limpo e planeje suas sacolas no fundo.'
      },
      {
        id: 'corredor_1',
        name: 'Corredor 1: Higiene e Limpeza',
        shortName: 'Corredor 1 (Limpeza)',
        type: 'aisle',
        order: 1,
        x: 140,
        y: 340,
        pathCoords: [{x: 140, y: 440}, {x: 140, y: 160}],
        color: '#06B6D4',
        icon: 'sparkles',
        description: 'Produtos de limpeza doméstica, sabão, detergentes e higiene pessoal.',
        packingAdvice: 'Fundo do Carrinho - Isola produtos químicos de alimentos.',
        tip: 'Dica: Coloque produtos de limpeza no canto do carrinho e nunca junto a produtos de consumo direto.'
      },
      {
        id: 'corredor_2',
        name: 'Corredor 2: Enlatados, Molhos e Grãos (Arroz, Feijão)',
        shortName: 'Corredor 2 (Grãos & Molhos)',
        type: 'aisle',
        order: 2,
        x: 230,
        y: 200,
        pathCoords: [{x: 230, y: 160}, {x: 230, y: 440}],
        color: '#F59E0B',
        icon: 'package-check',
        description: 'Sacos de arroz, feijão, açúcar, óleo, enlatados e conservas.',
        packingAdvice: 'Fundo / Base do Carrinho - Produtos pesados sustentam o restante.',
        tip: 'Dica: Sacos pesados de 5kg devem ficar deitados no fundo do carrinho para dar estabilidade.'
      },
      {
        id: 'corredor_3',
        name: 'Corredor 3: Biscoitos, Doces e Matinais (Café, Achocolatados)',
        shortName: 'Corredor 3 (Biscoitos & Matinais)',
        type: 'aisle',
        order: 3,
        x: 320,
        y: 340,
        pathCoords: [{x: 320, y: 440}, {x: 320, y: 160}],
        color: '#EC4899',
        icon: 'cookie',
        description: 'Biscoitos, torrada, cereais, café em pó, chás e achocolatados.',
        packingAdvice: 'Camada Intermediária - Caixas e pacotes firmes.',
        tip: 'Dica: Agrupe pacotes de biscoito em pé para economizar espaço e evitar quebra.'
      },
      {
        id: 'corredor_4',
        name: 'Corredor 4: Bebidas, Sucos e Adega',
        shortName: 'Corredor 4 (Bebidas)',
        type: 'aisle',
        order: 4,
        x: 410,
        y: 200,
        pathCoords: [{x: 410, y: 160}, {x: 410, y: 440}],
        color: '#8B5CF6',
        icon: 'wine',
        description: 'Refrigerantes, sucos, águas, cervejas e vinhos.',
        packingAdvice: 'Base / Fundo do Carrinho - Garrafas pesadas ao lado dos grãos.',
        tip: 'Dica: Garrafas de vidro devem ficar em pé nos cantos para não rolares e quebrarem.'
      },
      {
        id: 'corredor_5',
        name: 'Corredor 5: Padaria e Confeitaria',
        shortName: 'Corredor 5 (Padaria)',
        type: 'aisle',
        order: 5,
        x: 500,
        y: 340,
        pathCoords: [{x: 500, y: 440}, {x: 500, y: 160}],
        color: '#D97706',
        icon: 'croissant',
        description: 'Pães embalados, torradas, bolos e itens da padaria.',
        packingAdvice: 'Camada Superior - Pães de forma e bolos nunca devem sofrer pressão.',
        tip: 'Dica: Se pedir pão francês quente na bancada, deixe a sacola entreaberta para não amolecer.'
      },
      {
        id: 'acougue_peixaria',
        name: 'Fundo da Loja: Açougue e Peixaria',
        shortName: 'Açougue & Peixaria',
        type: 'perimeter',
        order: 6,
        x: 400,
        y: 80,
        color: '#EF4444',
        icon: 'drumstick',
        description: 'Carnes bovinas, suínas, aves, peixes e frutos do mar frescos.',
        packingAdvice: 'Saco Plástico Protetor - Evita vazamento de sangue/sucos.',
        tip: '⚡ Dica de Ouro: O açougue costuma ter fila! Assim que chegar ao fundo da loja, retire sua senha no balcão antes de pegar o restante dos itens perecíveis.'
      },
      {
        id: 'frios_laticinios',
        name: 'Lateral Direita: Frios e Laticínios',
        shortName: 'Frios & Laticínios',
        type: 'perimeter',
        order: 7,
        x: 650,
        y: 180,
        color: '#10B981',
        icon: 'milk',
        description: 'Queijos, presuntos, iogurtes, leite, manteiga e requeijão.',
        packingAdvice: 'Zona Refrigerada - Manter agrupados em sacola térmica.',
        tip: 'Dica: Verifique a data de validade dos laticínios pegando os produtos mais ao fundo da prateleira.'
      },
      {
        id: 'hortifruti',
        name: 'Frente/Fundo: Hortifrúti (Frutas, Verduras e Legumes)',
        shortName: 'Hortifrúti',
        type: 'perimeter',
        order: 8,
        x: 680,
        y: 360,
        color: '#84CC16',
        icon: 'apple',
        description: 'Frutas, verduras, legumes e ervas frescas.',
        packingAdvice: 'Topo do Carrinho - Folhas e frutas delicadas ficam por cima de tudo.',
        tip: '⚡ Dica Operational: Pese os itens que exigem balança no próprio setor antes de ir para os caixas!'
      },
      {
        id: 'congelados',
        name: 'Área Final: Congelados',
        shortName: 'Congelados',
        type: 'perimeter',
        order: 9,
        x: 540,
        y: 440,
        color: '#38BDF8',
        icon: 'snowflake',
        description: 'Sorvetes, pizzas congeladas, pratos prontos, vegetais congelados e hambúrgueres.',
        packingAdvice: 'Topo do Carrinho / Sacola Térmica - Pegos por último para manter a cadeia de frio.',
        tip: '⚡ Preservação da Cadeia de Frio: Congelados são os últimos itens da lista antes do caixa para evitar descongelamento precoce.'
      },
      {
        id: 'checkout',
        name: 'Saída: Frente de Caixa / Self-Checkout',
        shortName: 'Caixas / Saída',
        type: 'end',
        order: 10,
        x: 300,
        y: 460,
        color: '#10B981',
        icon: 'receipt',
        description: 'Pagamento e embalagem dos produtos.',
        packingAdvice: 'Passe na esteira na mesma ordem: Pesados -> Embalagens rígidas -> Frios -> Frutas/Pães por último!',
        tip: 'Dica de Empacotamento: Coloque primeiro na esteira os grãos e garrafas; por último, pães, ovos e congelados.'
      }
    ]
  },

  hypermarket: {
    id: 'hypermarket',
    name: 'Hipermercado Grande Porte',
    description: 'Layout ampliado com corredores de utilidades e eletro antes dos alimentos.',
    svgWidth: 800,
    svgHeight: 520,
    sectors: [
      { id: 'entrance', name: 'Entrada Principais', shortName: 'Entrada', order: 0, x: 60, y: 460, color: '#3B82F6' },
      { id: 'corredor_1', name: 'Setor Bazar & Limpeza', shortName: 'Bazar & Limpeza', order: 1, x: 120, y: 300, color: '#06B6D4' },
      { id: 'corredor_2', name: 'Grãos, Cereais e Óleos', shortName: 'Grãos & Óleos', order: 2, x: 220, y: 300, color: '#F59E0B' },
      { id: 'corredor_3', name: 'Matinais e Enlatados', shortName: 'Matinais & Enlatados', order: 3, x: 320, y: 300, color: '#EC4899' },
      { id: 'corredor_4', name: 'Adega e Bebidas', shortName: 'Bebidas & Adega', order: 4, x: 420, y: 300, color: '#8B5CF6' },
      { id: 'corredor_5', name: 'Padaria e Sobremesas', shortName: 'Padaria', order: 5, x: 520, y: 300, color: '#D97706' },
      { id: 'acougue_peixaria', name: 'Balcão de Carnes e Peixes', shortName: 'Carnes & Peixes', order: 6, x: 400, y: 70, color: '#EF4444' },
      { id: 'frios_laticinios', name: 'Frios, Queijos e Embutidos', shortName: 'Frios & Queijos', order: 7, x: 670, y: 160, color: '#10B981' },
      { id: 'hortifruti', name: 'Hortifrúti Organico e Geral', shortName: 'Hortifrúti', order: 8, x: 680, y: 350, color: '#84CC16' },
      { id: 'congelados', name: 'Ilha de Congelados', shortName: 'Congelados', order: 9, x: 540, y: 440, color: '#38BDF8' },
      { id: 'checkout', name: 'Frente de Caixas Express / Geral', shortName: 'Caixas', order: 10, x: 300, y: 460, color: '#10B981' }
    ]
  }
};
