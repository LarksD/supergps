/**
 * SuperGPS - Catálogo de Produtos e Motor de Correspondência Inteligente
 */

const ITEM_CATALOG = [
  // --- CORREDOR 1: HIGIENE E LIMPEZA ---
  { keywords: ['detergente', 'detergente liquido'], name: 'Detergente Líquido', sectorId: 'corredor_1', weight: 'medium', category: 'Limpeza' },
  { keywords: ['sabão em pó', 'sabao em po', 'sabao po', 'omu', 'omo', 'tixan'], name: 'Sabão em Pó / Líquido', sectorId: 'corredor_1', weight: 'heavy', category: 'Limpeza' },
  { keywords: ['amaciante', 'comfort', 'downy', 'ypê', 'ype'], name: 'Amaciante de Roupas', sectorId: 'corredor_1', weight: 'heavy', category: 'Limpeza' },
  { keywords: ['agua sanitaria', 'água sanitária', 'kboa', 'qboa', 'cloro'], name: 'Água Sanitária / Cloro', sectorId: 'corredor_1', weight: 'heavy', category: 'Limpeza' },
  { keywords: ['desinfetante', 'pinho sol', 'lysoform'], name: 'Desinfetante', sectorId: 'corredor_1', weight: 'medium', category: 'Limpeza' },
  { keywords: ['papel higienico', 'papel higiênico', 'neve', 'personal'], name: 'Papel Higiênico', sectorId: 'corredor_1', weight: 'light', category: 'Higiene' },
  { keywords: ['papel toalha', 'toalha de papel'], name: 'Papel Toalha', sectorId: 'corredor_1', weight: 'light', category: 'Limpeza' },
  { keywords: ['sabonete', 'sabonete liquido', 'dove', 'lux', 'rexona'], name: 'Sabonete', sectorId: 'corredor_1', weight: 'light', category: 'Higiene' },
  { keywords: ['shampoo', 'xampu', 'condicionador'], name: 'Shampoo / Condicionador', sectorId: 'corredor_1', weight: 'medium', category: 'Higiene' },
  { keywords: ['pasta de dente', 'creme dental', 'colgate', 'oral b'], name: 'Creme Dental', sectorId: 'corredor_1', weight: 'light', category: 'Higiene' },
  { keywords: ['esponja', 'esponja de aco', 'bombril', 'assolan'], name: 'Esponja de Limpeza', sectorId: 'corredor_1', weight: 'light', category: 'Limpeza' },
  { keywords: ['saco de lixo', 'sacolas de lixo', 'saco lixo'], name: 'Saco de Lixo', sectorId: 'corredor_1', weight: 'light', category: 'Limpeza' },

  // --- CORREDOR 2: ENLATADOS, MOLHOS E GRÃOS ---
  { keywords: ['arroz', 'arroz 5kg', 'arroz 1kg', 'arroz branco', 'arroz integral'], name: 'Arroz', sectorId: 'corredor_2', weight: 'heavy', category: 'Grãos' },
  { keywords: ['feijao', 'feijão', 'feijao preto', 'feijao carioca'], name: 'Feijão', sectorId: 'corredor_2', weight: 'heavy', category: 'Grãos' },
  { keywords: ['açucar', 'açúcar', 'acucar', 'uniao'], name: 'Açúcar', sectorId: 'corredor_2', weight: 'heavy', category: 'Grãos' },
  { keywords: ['oleo', 'óleo', 'oleo de soja', 'liza', 'soya'], name: 'Óleo de Soja / Girassol', sectorId: 'corredor_2', weight: 'medium', category: 'Mercearia' },
  { keywords: ['azeite', 'azeite de oliva', 'gallo', 'andorinha'], name: 'Azeite de Oliva', sectorId: 'corredor_2', weight: 'medium', category: 'Mercearia' },
  { keywords: ['macarrao', 'macarrão', 'espaguete', 'penne', 'massa'], name: 'Macarrão / Massas', sectorId: 'corredor_2', weight: 'medium', category: 'Mercearia' },
  { keywords: ['molho de tomate', 'extrato de tomate', 'pomarola'], name: 'Molho de Tomate', sectorId: 'corredor_2', weight: 'medium', category: 'Enlatados' },
  { keywords: ['milho', 'milho verde', 'ervilha', 'milho e ervilha'], name: 'Milho / Ervilha em Lata', sectorId: 'corredor_2', weight: 'medium', category: 'Enlatados' },
  { keywords: ['atun', 'atum', 'sardinha', 'peixe em lata'], name: 'Atum / Sardinha em Lata', sectorId: 'corredor_2', weight: 'light', category: 'Enlatados' },
  { keywords: ['farinha', 'farinha de trigo', 'farinha de mandioca', 'fubá', 'fuba'], name: 'Farinha (Trigo / Mandioca)', sectorId: 'corredor_2', weight: 'heavy', category: 'Grãos' },
  { keywords: ['maionese', 'ketchup', 'mostarda', 'heinz', 'hellmanns'], name: 'Maionese / Ketchup', sectorId: 'corredor_2', weight: 'medium', category: 'Molhos' },

  // --- CORREDOR 3: BISCOITOS, DOCES E MATINAIS ---
  { keywords: ['cafe', 'café', 'cafe em po', 'pilao', 'tres coracoes'], name: 'Café em Pó / Cápsulas', sectorId: 'corredor_3', weight: 'medium', category: 'Matinais' },
  { keywords: ['achocolatado', 'nescau', 'toddy', 'chocolatto'], name: 'Achocolatado em Pó', sectorId: 'corredor_3', weight: 'medium', category: 'Matinais' },
  { keywords: ['biscoito', 'bolacha', 'biscoito recheado', 'passatempo', 'club social'], name: 'Biscoitos / Bolachas', sectorId: 'corredor_3', weight: 'light', category: 'Doces & Snacks' },
  { keywords: ['torrada', 'torradas', 'bauducco'], name: 'Torradas', sectorId: 'corredor_3', weight: 'light', category: 'Matinais' },
  { keywords: ['cereal', 'sucrilhos', 'aveia', 'nestle'], name: 'Cereal / Aveia', sectorId: 'corredor_3', weight: 'light', category: 'Matinais' },
  { keywords: ['chocolate', 'barra de chocolate', 'lacta', 'nestle', 'garoto'], name: 'Chocolates / Bombons', sectorId: 'corredor_3', weight: 'light', category: 'Doces' },
  { keywords: ['salgadinho', 'cheetos', 'doritos', 'lays', 'ruffles'], name: 'Salgadinhos / Chips', sectorId: 'corredor_3', weight: 'light', category: 'Snacks' },

  // --- CORREDOR 4: BEBIDAS E ADEGA ---
  { keywords: ['cerveja', 'cervejas', 'heineken', 'stella', 'brahma', 'skol', 'amstel', 'latão'], name: 'Cervejas (Lata / Garrafa)', sectorId: 'corredor_4', weight: 'heavy', category: 'Bebidas' },
  { keywords: ['refrigerante', 'coca cola', 'coca-cola', 'guarana', 'fanta', 'sprite'], name: 'Refrigerantes', sectorId: 'corredor_4', weight: 'heavy', category: 'Bebidas' },
  { keywords: ['suco', 'suco de caixinha', 'del valle', 'maguary', 'integral'], name: 'Sucos (Caixa / Garrafa)', sectorId: 'corredor_4', weight: 'heavy', category: 'Bebidas' },
  { keywords: ['agua', 'água', 'agua mineral', 'galão de agua'], name: 'Água Mineral', sectorId: 'corredor_4', weight: 'heavy', category: 'Bebidas' },
  { keywords: ['vinho', 'vinhos', 'tinto', 'cabernet', 'chalise', 'periquita'], name: 'Vinhos / Bebidas Finas', sectorId: 'corredor_4', weight: 'medium', category: 'Adega' },
  { keywords: ['energetico', 'energético', 'red bull', 'monster'], name: 'Energético', sectorId: 'corredor_4', weight: 'medium', category: 'Bebidas' },

  // --- CORREDOR 5: PADARIA E CONFEITARIA ---
  { keywords: ['pao de forma', 'pão de forma', 'pao de fôrma', 'wickbold', 'pullman'], name: 'Pão de Forma', sectorId: 'corredor_5', weight: 'light', category: 'Padaria', fragile: true },
  { keywords: ['pao frances', 'pão francês', 'pao cacetinho', 'pao de sal'], name: 'Pão Francês', sectorId: 'corredor_5', weight: 'light', category: 'Padaria', fragile: true },
  { keywords: ['bolo', 'bolo de cenoura', 'bolo recheado', 'cuque'], name: 'Bolo da Padaria', sectorId: 'corredor_5', weight: 'light', category: 'Padaria', fragile: true },
  { keywords: ['pao de queijo', 'pão de queijo quentinho'], name: 'Pão de Queijo Pronto', sectorId: 'corredor_5', weight: 'light', category: 'Padaria' },
  { keywords: ['brioche', 'croissant', 'pao de hambúrguer', 'pao de hot dog'], name: 'Pães Especiais / Hambúrguer', sectorId: 'corredor_5', weight: 'light', category: 'Padaria', fragile: true },

  // --- FUNDO: AÇOUGUE E PEIXARIA ---
  { keywords: ['picanha', 'carne bovina', 'alcatra', 'contra file', 'contrafilé', 'maminha', 'costela', 'carne moída', 'carne moida'], name: 'Carne Bovina (Cortes Frescos)', sectorId: 'acougue_peixaria', weight: 'medium', category: 'Açougue' },
  { keywords: ['linguiça', 'linguica', 'toscana', 'calabresa', 'linguiça churrasco'], name: 'Linguiça para Churrasco / Calabresa', sectorId: 'acougue_peixaria', weight: 'medium', category: 'Açougue' },
  { keywords: ['frango', 'peito de frango', 'coxa de frango', 'sassami', 'asa de frango'], name: 'Frango / Aves Frescas', sectorId: 'acougue_peixaria', weight: 'medium', category: 'Açougue' },
  { keywords: ['carne de porco', 'lombo', 'bisteca', 'pernil'], name: 'Carne Suína', sectorId: 'acougue_peixaria', weight: 'medium', category: 'Açougue' },
  { keywords: ['peixe', 'salmão', 'salmao', 'tilapia', 'tilápia', 'camarão', 'camarao'], name: 'Peixes & Frutos do Mar Frescos', sectorId: 'acougue_peixaria', weight: 'medium', category: 'Peixaria' },

  // --- LATERAL DIREITA: FRIOS E LATICÍNIOS ---
  { keywords: ['queijo', 'queijo mussarela', 'queijo prato', 'mussarela', 'queijo ralado'], name: 'Queijo (Mussarela / Prato)', sectorId: 'frios_laticinios', weight: 'medium', category: 'Frios' },
  { keywords: ['presunto', 'presunto fatiado', 'apresuntado', 'peito de peru'], name: 'Presunto / Peito de Peru', sectorId: 'frios_laticinios', weight: 'light', category: 'Frios' },
  { keywords: ['leite', 'leite integral', 'leite desnatado', 'leite de caixinha', 'itambe', 'piracanjuba'], name: 'Leite (Caixa / Saco)', sectorId: 'frios_laticinios', weight: 'heavy', category: 'Laticínios' },
  { keywords: ['manteiga', 'margarina', 'qualyp', 'doriana', 'aviacao'], name: 'Manteiga / Margarina', sectorId: 'frios_laticinios', weight: 'light', category: 'Laticínios' },
  { keywords: ['iogurte', 'danone', 'iogurte grego', 'yakult', 'leite fermentado'], name: 'Iogurtes / Leite Fermentado', sectorId: 'frios_laticinios', weight: 'medium', category: 'Laticínios' },
  { keywords: ['requeijao', 'requeijão', 'catupiry'], name: 'Requeijão', sectorId: 'frios_laticinios', weight: 'light', category: 'Laticínios' },
  { keywords: ['creme de leite', 'leite condensado', 'moça'], name: 'Creme de Leite / Leite Condensado', sectorId: 'frios_laticinios', weight: 'medium', category: 'Laticínios' },

  // --- HORTIFRÚTI ---
  { keywords: ['maçã', 'maca', 'macas', 'maçãs'], name: 'Maçã', sectorId: 'hortifruti', weight: 'light', category: 'Hortifrúti', fragile: true },
  { keywords: ['banana', 'bananas', 'banana prata', 'banana caturra'], name: 'Banana', sectorId: 'hortifruti', weight: 'medium', category: 'Hortifrúti', fragile: true },
  { keywords: ['tomate', 'tomates', 'tomate saladete'], name: 'Tomate', sectorId: 'hortifruti', weight: 'medium', category: 'Hortifrúti', fragile: true },
  { keywords: ['cebola', 'cebolas'], name: 'Cebola', sectorId: 'hortifruti', weight: 'medium', category: 'Hortifrúti' },
  { keywords: ['batata', 'batatas', 'batata inglesa', 'batata doce'], name: 'Batata', sectorId: 'hortifruti', weight: 'heavy', category: 'Hortifrúti' },
  { keywords: ['alface', 'alface crespa', 'rucula', 'rúcula', 'couve', 'espinafre'], name: 'Verduras e Folhas (Alface/Couve)', sectorId: 'hortifruti', weight: 'light', category: 'Hortifrúti', fragile: true },
  { keywords: ['laranja', 'limão', 'limao', 'mexerica', 'tangerina'], name: 'Frutas Cítricas (Laranja / Limão)', sectorId: 'hortifruti', weight: 'heavy', category: 'Hortifrúti' },
  { keywords: ['ovos', 'ovo', 'dúzia de ovos', 'duzia de ovos'], name: 'Ovos de Galinha', sectorId: 'hortifruti', weight: 'light', category: 'Hortifrúti', fragile: true },

  // --- CONGELADOS ---
  { keywords: ['sorvete', 'kibon', 'picolé', 'picole', 'açai', 'açaí'], name: 'Sorvete / Açaí', sectorId: 'congelados', weight: 'medium', category: 'Congelados', temperature: 'frozen' },
  { keywords: ['pizza congelada', 'pizza sadia', 'pizza perdigão'], name: 'Pizza Congelada', sectorId: 'congelados', weight: 'medium', category: 'Congelados', temperature: 'frozen' },
  { keywords: ['hamburguer', 'hambúrguer', 'nuggets', 'empanados'], name: 'Hambúrguer / Nuggets Congelados', sectorId: 'congelados', weight: 'medium', category: 'Congelados', temperature: 'frozen' },
  { keywords: ['batata frita congelada', 'batata congelada', 'mccain'], name: 'Batata Pré-Frita Congelada', sectorId: 'congelados', weight: 'medium', category: 'Congelados', temperature: 'frozen' },
  { keywords: ['pao de queijo congelado', 'pão de queijo congelado'], name: 'Pão de Queijo Congelado', sectorId: 'congelados', weight: 'medium', category: 'Congelados', temperature: 'frozen' }
];

// Listas Pré-definidas Rápidas
const PRESET_LISTS = [
  {
    id: 'churrasco',
    title: '🔥 Churrasco de Fim de Semana',
    icon: 'flame',
    items: ['Picanha 1.5kg', 'Linguiça Toscana', 'Cerveja Latão', 'Carvão 5kg', 'Pão de Alho', 'Refrigerante 2L', 'Farofa Pronta', 'Sal Grosso', 'Gelo', 'Queijo Coalho']
  },
  {
    id: 'compras_mes',
    title: '🛒 Compras do Mês (Essenciais)',
    icon: 'shopping-cart',
    items: ['Arroz 5kg', 'Feijão Carioca 1kg', 'Açúcar 2kg', 'Óleo de Soja', 'Café em Pó 500g', 'Detergente Líquido', 'Sabão em Pó', 'Papel Higiênico', 'Leite Integral 1L', 'Picanha', 'Queijo Mussarela', 'Maçã', 'Sorvete']
  },
  {
    id: 'limpeza_casa',
    title: '🧹 Faxina e Limpeza da Casa',
    icon: 'sparkles',
    items: ['Sabão em Pó', 'Amaciante de Roupas', 'Água Sanitária', 'Desinfetante Pinho', 'Detergente Líquido', 'Esponja de Limpeza', 'Saco de Lixo 50L', 'Papel Toalha']
  },
  {
    id: 'cafe_lanche',
    title: '☕ Café da Manhã e Lanches',
    icon: 'coffee',
    items: ['Café em Pó', 'Leite Integral', 'Pão de Forma', 'Presunto Fatiado', 'Queijo Mussarela', 'Manteiga', 'Biscoito Recheado', 'Achocolatado em Pó', 'Banana', 'Iogurte']
  }
];

/**
 * Normaliza texto para busca (remove acentos, pontuação e converte para minúsculas)
 */
function normalizeText(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .trim();
}

/**
 * Identifica o setor e atributos de um produto com base no texto livre digitado pelo usuário.
 */
function categorizeItem(userTextInput) {
  const cleanInput = normalizeText(userTextInput);
  if (!cleanInput) return null;

  // Busca exata ou por palavra-chave no catálogo
  for (const catalogItem of ITEM_CATALOG) {
    for (const kw of catalogItem.keywords) {
      const cleanKw = normalizeText(kw);
      if (cleanInput.includes(cleanKw) || cleanKw.includes(cleanInput)) {
        return {
          rawInput: userTextInput.trim(),
          matchedName: catalogItem.name,
          sectorId: catalogItem.sectorId,
          weight: catalogItem.weight || 'medium',
          category: catalogItem.category || 'Geral',
          fragile: !!catalogItem.fragile,
          temperature: catalogItem.temperature || 'room'
        };
      }
    }
  }

  // Regras Heurísticas Fallback se não estiver no catálogo explícito:
  let fallbackSector = 'corredor_2'; // Mercearia geral por padrão
  let fallbackWeight = 'medium';
  let isFragile = false;

  if (cleanInput.match(/limpeza|detergente|sabao|amaciante|cloro|desinfetante|lixo|higiene|shampoo|sabonete|pasta|papel/)) {
    fallbackSector = 'corredor_1';
  } else if (cleanInput.match(/arroz|feijao|acucar|grao|farinha|massa|macarrao|oleo|azeite|molho|lata/)) {
    fallbackSector = 'corredor_2';
    if (cleanInput.match(/arroz|feijao|acucar|5kg|10kg/)) fallbackWeight = 'heavy';
  } else if (cleanInput.match(/cafe|biscoito|bolacha|doce|chocolate|snack|cereal|achocolatado/)) {
    fallbackSector = 'corredor_3';
  } else if (cleanInput.match(/cerveja|chopp|refrigerante|suco|agua|vinho|whisky|vodka|bebida/)) {
    fallbackSector = 'corredor_4';
    fallbackWeight = 'heavy';
  } else if (cleanInput.match(/pao|bolo|torrada|croissant|padaria/)) {
    fallbackSector = 'corredor_5';
    isFragile = true;
  } else if (cleanInput.match(/carne|picanha|bife|costela|linguica|frango|peixe|salmao|camarao|acougue|peixaria/)) {
    fallbackSector = 'acougue_peixaria';
  } else if (cleanInput.match(/queijo|presunto|frios|leite|manteiga|iogurte|requeijao|nata|creme/)) {
    fallbackSector = 'frios_laticinios';
  } else if (cleanInput.match(/maca|banana|tomate|cebola|batata|fruta|verdura|legume|alface|ovo|hortifruti/)) {
    fallbackSector = 'hortifruti';
    isFragile = cleanInput.match(/maca|banana|tomate|alface|ovo/);
  } else if (cleanInput.match(/sorvete|gelado|congelado|pizza|hamburguer|nugget/)) {
    fallbackSector = 'congelados';
  }

  return {
    rawInput: userTextInput.trim(),
    matchedName: userTextInput.trim(),
    sectorId: fallbackSector,
    weight: fallbackWeight,
    category: 'Outros',
    fragile: isFragile,
    temperature: 'room'
  };
}
