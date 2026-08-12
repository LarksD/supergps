/**
 * SuperGPS - Motor de Otimização de Rotas sem Backtracking
 */

class RouteSolver {
  constructor(layout = SUPERMARKET_LAYOUTS.default) {
    this.layout = layout;
  }

  setLayout(layout) {
    this.layout = layout;
  }

  /**
   * Processa a lista de itens brutos digitada pelo usuário e gera a rota otimizada.
   * @param {Array<string>} rawItemsList - Array de strings com nomes/itens digitados
   * @returns {Object} Rota estruturada contendo etapas, mapa de itens por setor, estimativas e dicas.
   */
  solveRoute(rawItemsList) {
    if (!rawItemsList || rawItemsList.length === 0) {
      return {
        steps: [],
        pathSummaryString: '',
        totalItemsCount: 0,
        estimatedTimeMinutes: 0,
        estimatedDistanceMeters: 0,
        packingLayers: { bottom: [], middle: [], top: [] }
      };
    }

    // 1. Mapeia e categoriza cada item da lista do usuário
    const categorizedItems = rawItemsList
      .map(itemStr => categorizeItem(itemStr))
      .filter(item => item !== null);

    // 2. Agrupa itens por id do setor
    const itemsBySectorMap = new Map();
    categorizedItems.forEach(item => {
      if (!itemsBySectorMap.has(item.sectorId)) {
        itemsBySectorMap.set(item.sectorId, []);
      }
      itemsBySectorMap.get(item.sectorId).push(item);
    });

    // 3. Ordena os setores ativos de acordo com a ordem topo-lógica estrita (no-backtracking)
    const sortedSectors = [...this.layout.sectors].sort((a, b) => a.order - b.order);

    const activeSteps = [];
    let stepNumber = 1;

    // Etapa 0: Início / Entrada
    const entranceSector = sortedSectors.find(s => s.type === 'start') || sortedSectors[0];
    activeSteps.push({
      stepIndex: 0,
      stepNumber: 0,
      sector: entranceSector,
      items: [],
      title: 'Ponto de Partida',
      subtitle: entranceSector.name,
      tip: entranceSector.tip,
      packingAdvice: entranceSector.packingAdvice
    });

    // Percorre os setores na ordem sequencial
    sortedSectors.forEach(sector => {
      if (sector.type === 'start' || sector.type === 'end') return;

      const sectorItems = itemsBySectorMap.get(sector.id);
      if (sectorItems && sectorItems.length > 0) {
        // Ordena itens dentro do setor: pesados primeiro, delicados por último
        sectorItems.sort((a, b) => {
          if (a.weight === 'heavy' && b.weight !== 'heavy') return -1;
          if (a.weight !== 'heavy' && b.weight === 'heavy') return 1;
          if (a.fragile && !b.fragile) return 1;
          if (!a.fragile && b.fragile) return -1;
          return 0;
        });

        activeSteps.push({
          stepIndex: activeSteps.length,
          stepNumber: stepNumber++,
          sector: sector,
          items: sectorItems,
          title: `Passo ${stepNumber - 1}: ${sector.shortName}`,
          subtitle: sector.name,
          tip: sector.tip,
          packingAdvice: sector.packingAdvice
        });
      }
    });

    // Etapa Final: Caixas / Saída
    const checkoutSector = sortedSectors.find(s => s.type === 'end') || sortedSectors[sortedSectors.length - 1];
    activeSteps.push({
      stepIndex: activeSteps.length,
      stepNumber: stepNumber,
      sector: checkoutSector,
      items: [],
      title: 'Finalização',
      subtitle: checkoutSector.name,
      tip: checkoutSector.tip,
      packingAdvice: checkoutSector.packingAdvice
    });

    // 4. Constrói o Resumo Esquematico Visual do Caminho (ex: Início ➔ Corredor 1 ➔ Corredor 4 ➔ Açougue ➔ Caixas)
    const pathNames = activeSteps.map(step => step.sector.shortName);
    const pathSummaryString = pathNames.join('  ➔  ');

    // 5. Agrupa conselhos de empacotamento do carrinho em 3 camadas (Fundo, Meio, Topo)
    const packingLayers = {
      bottom: [], // Pesados e Limpeza
      middle: [], // Mercearia, Matinais, Embalagens firmes
      top: []     // Pães, Folhas, Frutas delicadas e Congelados
    };

    categorizedItems.forEach(item => {
      if (item.sectorId === 'corredor_1' || item.weight === 'heavy') {
        packingLayers.bottom.push(item.matchedName);
      } else if (item.fragile || item.sectorId === 'corredor_5' || item.sectorId === 'hortifruti' || item.sectorId === 'congelados') {
        packingLayers.top.push(item.matchedName);
      } else {
        packingLayers.middle.push(item.matchedName);
      }
    });

    // 6. Estimativa de Tempo e Distância
    const visitedSectorsCount = activeSteps.length - 2; // Descuenta entrada e saída
    const estimatedDistanceMeters = Math.max(80, visitedSectorsCount * 45 + 50);
    const estimatedTimeMinutes = Math.max(5, Math.ceil(categorizedItems.length * 1.5 + visitedSectorsCount * 2));

    return {
      steps: activeSteps,
      pathSummaryString,
      totalItemsCount: categorizedItems.length,
      visitedSectorsCount: Math.max(1, visitedSectorsCount),
      estimatedTimeMinutes,
      estimatedDistanceMeters,
      packingLayers,
      categorizedItems
    };
  }
}
