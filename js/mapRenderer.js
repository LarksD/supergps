/**
 * SuperGPS - Renderizador Gráfico do Mapa 2D do Supermercado (SVG)
 */

class MapRenderer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.activeStepIndex = 0;
    this.currentRouteData = null;
    this.onNodeClickCallback = null;
  }

  /**
   * Renderiza o mapa base e sobrepõe a rota gerada
   */
  renderMap(routeData, activeStepIndex = 0) {
    if (!this.container) return;

    this.currentRouteData = routeData;
    this.activeStepIndex = activeStepIndex;

    const layout = (routeData && routeData.layout) ? routeData.layout : SUPERMARKET_LAYOUTS.default;
    const steps = (routeData && routeData.steps) ? routeData.steps : [];

    // Mapeia setores ativos que possuem paradas
    const activeSectorIdsMap = new Map();
    steps.forEach((step, idx) => {
      activeSectorIdsMap.set(step.sector.id, { stepNumber: step.stepNumber, stepIndex: idx, itemsCount: step.items.length });
    });

    let svgHtml = `
      <svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMid meet" class="supermarket-map-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <!-- Filtros de Glow Neon para a Rota -->
          <filter id="glow-route" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <filter id="glow-pin" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <linearGradient id="route-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#10B981" />
            <stop offset="50%" stop-color="#06B6D4" />
            <stop offset="100%" stop-color="#6366F1" />
          </linearGradient>
        </defs>

        <!-- Fundo e Paredes do Supermercado -->
        <rect x="20" y="20" width="760" height="480" rx="16" fill="#0F172A" stroke="#334155" stroke-width="3" />
        <rect x="30" y="30" width="740" height="460" rx="12" fill="#1E293B" opacity="0.6" />

        <!-- Grid de Piso Decorativo -->
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#334155" stroke-width="0.5" opacity="0.3"/>
        </pattern>
        <rect x="30" y="30" width="740" height="460" fill="url(#grid)" />

        <!-- DESENHO DOS ESTRUTURAIS FIXOS DA LOJA -->

        <!-- Entrada (Canto Inferior Esquerdo) -->
        <g class="store-structure">
          <rect x="40" y="420" width="80" height="60" rx="8" fill="#1E3A8A" opacity="0.4" stroke="#3B82F6" stroke-width="1.5"/>
          <text x="80" y="455" fill="#60A5FA" font-size="12" font-weight="bold" text-anchor="middle">ENTRADA</text>
        </g>

        <!-- Corredor 1 (Limpeza) -->
        <g class="store-aisle" data-sector="corredor_1">
          <rect x="120" y="150" width="40" height="260" rx="6" fill="#0E7490" opacity="0.3" stroke="#06B6D4" stroke-width="1.5"/>
          <text x="140" y="280" fill="#22D3EE" font-size="11" font-weight="bold" text-anchor="middle" transform="rotate(-90 140 280)">CORREDOR 1: LIMPEZA</text>
        </g>

        <!-- Corredor 2 (Grãos & Molhos) -->
        <g class="store-aisle" data-sector="corredor_2">
          <rect x="210" y="150" width="40" height="260" rx="6" fill="#B45309" opacity="0.3" stroke="#F59E0B" stroke-width="1.5"/>
          <text x="230" y="280" fill="#FBBF24" font-size="11" font-weight="bold" text-anchor="middle" transform="rotate(-90 230 280)">CORREDOR 2: GRÃOS E MOLHOS</text>
        </g>

        <!-- Corredor 3 (Biscoitos & Matinais) -->
        <g class="store-aisle" data-sector="corredor_3">
          <rect x="300" y="150" width="40" height="260" rx="6" fill="#BE185D" opacity="0.3" stroke="#EC4899" stroke-width="1.5"/>
          <text x="320" y="280" fill="#F472B6" font-size="11" font-weight="bold" text-anchor="middle" transform="rotate(-90 320 280)">CORREDOR 3: MATINAIS E DOCES</text>
        </g>

        <!-- Corredor 4 (Bebidas) -->
        <g class="store-aisle" data-sector="corredor_4">
          <rect x="390" y="150" width="40" height="260" rx="6" fill="#6D28D9" opacity="0.3" stroke="#8B5CF6" stroke-width="1.5"/>
          <text x="410" y="280" fill="#A78BFA" font-size="11" font-weight="bold" text-anchor="middle" transform="rotate(-90 410 280)">CORREDOR 4: BEBIDAS E ADEGA</text>
        </g>

        <!-- Corredor 5 (Padaria) -->
        <g class="store-aisle" data-sector="corredor_5">
          <rect x="480" y="150" width="40" height="260" rx="6" fill="#92400E" opacity="0.3" stroke="#D97706" stroke-width="1.5"/>
          <text x="500" y="280" fill="#FBBF24" font-size="11" font-weight="bold" text-anchor="middle" transform="rotate(-90 500 280)">CORREDOR 5: PADARIA</text>
        </g>

        <!-- Açougue e Peixaria (Fundo) -->
        <g class="store-perimeter" data-sector="acougue_peixaria">
          <rect x="140" y="50" width="420" height="65" rx="8" fill="#991B1B" opacity="0.3" stroke="#EF4444" stroke-width="1.5"/>
          <text x="350" y="88" fill="#FCA5A5" font-size="13" font-weight="bold" text-anchor="middle">FUNDO DA LOJA: AÇOUGUE & PEIXARIA FRESCA</text>
        </g>

        <!-- Frios e Laticínios (Lateral Direita Superior) -->
        <g class="store-perimeter" data-sector="frios_laticinios">
          <rect x="580" y="50" width="170" height="220" rx="8" fill="#065F46" opacity="0.3" stroke="#10B981" stroke-width="1.5"/>
          <text x="665" y="160" fill="#6EE7B7" font-size="12" font-weight="bold" text-anchor="middle">FRIOS & LATICÍNIOS</text>
        </g>

        <!-- Hortifrúti (Frente/Lateral Direita Inferior) -->
        <g class="store-perimeter" data-sector="hortifruti">
          <rect x="580" y="290" width="170" height="130" rx="8" fill="#3F6212" opacity="0.3" stroke="#84CC16" stroke-width="1.5"/>
          <text x="665" y="360" fill="#BEF264" font-size="12" font-weight="bold" text-anchor="middle">HORTIFRÚTI FRESCO</text>
        </g>

        <!-- Congelados (Área Inferior Próximo aos Caixas) -->
        <g class="store-perimeter" data-sector="congelados">
          <rect x="460" y="430" width="150" height="50" rx="8" fill="#075985" opacity="0.3" stroke="#38BDF8" stroke-width="1.5"/>
          <text x="535" y="460" fill="#7DD3FC" font-size="11" font-weight="bold" text-anchor="middle">ILHA DE CONGELADOS</text>
        </g>

        <!-- Saída / Frente de Caixa -->
        <g class="store-structure" data-sector="checkout">
          <rect x="180" y="440" width="250" height="40" rx="6" fill="#065F46" opacity="0.4" stroke="#10B981" stroke-width="1.5"/>
          <text x="305" y="465" fill="#34D399" font-size="12" font-weight="bold" text-anchor="middle">SAÍDA / FRENTE DE CAIXA</text>
        </g>
    `;

    // ----------------------------------------------------
    // DESENHO DA ROTA DINÂMICA INTELIGENTE (LINHA E PINS)
    // ----------------------------------------------------
    if (steps.length > 0) {
      let pathPointsStr = '';
      steps.forEach((step, idx) => {
        const x = step.sector.x;
        const y = step.sector.y;
        if (idx === 0) {
          pathPointsStr += `M ${x} ${y} `;
        } else {
          pathPointsStr += `L ${x} ${y} `;
        }
      });

      // Linha de Trajeto com Brilho Neon e Animação de Fluxo
      svgHtml += `
        <!-- Caminho Sombra Glow -->
        <path d="${pathPointsStr}" fill="none" stroke="#10B981" stroke-width="6" opacity="0.3" filter="url(#glow-route)" />

        <!-- Caminho Principal Gradiente -->
        <path d="${pathPointsStr}" fill="none" stroke="url(#route-gradient)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="8 6" class="animated-route-path" />
      `;

      // Renderização dos Pins de Parada Numerados
      steps.forEach((step, idx) => {
        const x = step.sector.x;
        const y = step.sector.y;
        const isActive = (idx === activeStepIndex);
        const isStart = (step.sector.type === 'start');
        const isEnd = (step.sector.type === 'end');

        let pinBgColor = '#1E293B';
        let pinStrokeColor = step.sector.color || '#3B82F6';
        let pinLabel = step.stepNumber;
        let radius = 16;

        if (isStart) {
          pinLabel = 'START';
          radius = 18;
          pinStrokeColor = '#3B82F6';
        } else if (isEnd) {
          pinLabel = 'FIM';
          radius = 18;
          pinStrokeColor = '#10B981';
        }

        if (isActive) {
          radius = 22;
          pinBgColor = pinStrokeColor;
        }

        svgHtml += `
          <g class="map-waypoint-pin ${isActive ? 'active-pin' : ''}" data-step-index="${idx}" style="cursor: pointer;">
            ${isActive ? `<circle cx="${x}" cy="${y}" r="32" fill="${pinStrokeColor}" opacity="0.25" class="pulse-ring" />` : ''}

            <circle cx="${x}" cy="${y}" r="${radius}" fill="${isActive ? '#FFFFFF' : pinBgColor}" stroke="${pinStrokeColor}" stroke-width="3" filter="url(#glow-pin)" />

            <text x="${x}" y="${y + (isStart || isEnd ? 4 : 5)}" fill="${isActive ? '#0F172A' : '#FFFFFF'}" font-size="${isStart || isEnd ? '10' : '13'}" font-weight="extrabold" text-anchor="middle">
              ${isStart ? '▶' : isEnd ? '🏁' : pinLabel}
            </text>

            <!-- Tooltip com o nome da parada ao passar o mouse -->
            <title>${step.title} (${step.items.length} itens)</title>
          </g>
        `;
      });
    }

    svgHtml += `</svg>`;

    this.container.innerHTML = svgHtml;

    // Adiciona ouvintes de evento para cliques nos pins da rota
    const pins = this.container.querySelectorAll('.map-waypoint-pin');
    pins.forEach(pin => {
      pin.addEventListener('click', (e) => {
        const stepIdx = parseInt(pin.getAttribute('data-step-index'), 10);
        if (this.onNodeClickCallback) {
          this.onNodeClickCallback(stepIdx);
        }
      });
    });
  }

  setNodeClickCallback(fn) {
    this.onNodeClickCallback = fn;
  }
}
