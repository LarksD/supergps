/**
 * SuperGPS - Aplicação Principal e Interatividade UI
 */

document.addEventListener('DOMContentLoaded', () => {
  // Instâncias dos Módulos Principais
  const routeSolver = new RouteSolver(SUPERMARKET_LAYOUTS.default);
  const mapRenderer = new MapRenderer('map-container');
  const liveNav = new LiveNavigation();

  // Estado Global
  let currentRawItems = [];
  let currentRouteData = null;

  // Elementos do DOM
  const rawListInput = document.getElementById('raw-list-input');
  const addSingleItemBtn = document.getElementById('add-single-item-btn');
  const singleItemInput = document.getElementById('single-item-input');
  const itemsBadgesContainer = document.getElementById('items-badges-container');
  const clearListBtn = document.getElementById('clear-list-btn');
  const generateRouteBtn = document.getElementById('generate-route-btn');
  const presetButtons = document.querySelectorAll('.preset-btn');
  const layoutSelect = document.getElementById('layout-select');

  // Elementos de Exibição do Resultado
  const routeResultSection = document.getElementById('route-result-section');
  const pathSummaryBox = document.getElementById('path-summary-box');
  const stepsTimelineContainer = document.getElementById('steps-timeline-container');
  const totalItemsCountElem = document.getElementById('total-items-count');
  const visitedSectorsCountElem = document.getElementById('visited-sectors-count');
  const estimatedTimeElem = document.getElementById('estimated-time');
  const estimatedDistanceElem = document.getElementById('estimated-distance');
  const startLiveNavBtn = document.getElementById('start-live-nav-btn');
  const exportWhatsappBtn = document.getElementById('export-whatsapp-btn');
  const printRouteBtn = document.getElementById('print-route-btn');

  // Camadas de Empacotamento do Carrinho
  const layerBottomItems = document.getElementById('layer-bottom-items');
  const layerMiddleItems = document.getElementById('layer-middle-items');
  const layerTopItems = document.getElementById('layer-top-items');

  // Elementos do Modo Navegação ao Vivo
  const liveNavModal = document.getElementById('live-nav-modal');
  const closeLiveNavBtn = document.getElementById('close-live-nav-btn');
  const liveStepTitle = document.getElementById('live-step-title');
  const liveStepSubtitle = document.getElementById('live-step-subtitle');
  const liveStepTip = document.getElementById('live-step-tip');
  const liveStepItemsList = document.getElementById('live-step-items-list');
  const livePrevBtn = document.getElementById('live-prev-btn');
  const liveNextBtn = document.getElementById('live-next-btn');
  const liveProgressFill = document.getElementById('live-progress-fill');
  const liveProgressText = document.getElementById('live-progress-text');
  const toggleVoiceBtn = document.getElementById('toggle-voice-btn');

  // Speech Recognition (Entrada por Voz na busca)
  const voiceSearchBtn = document.getElementById('voice-search-btn');

  // ----------------------------------------------------
  // INICIALIZAÇÃO
  // ----------------------------------------------------
  
  // Rota Inicial de Exemplo com os itens padrão
  const defaultSampleItems = ['Detergente', 'Sabão em pó', 'Arroz 5kg', 'Feijão', 'Cerveja Latão', 'Picanha 1kg', 'Queijo Mussarela', 'Pão de Forma', 'Maçã', 'Sorvete de Creme'];
  currentRawItems = [...defaultSampleItems];
  renderItemBadges();
  processAndDisplayRoute();

  // Callback ao clicar em nós do mapa SVG
  mapRenderer.setNodeClickCallback((stepIdx) => {
    highlightStepInUI(stepIdx);
    if (liveNavModal.classList.contains('active')) {
      liveNav.goToStep(stepIdx);
      updateLiveNavModal();
    }
  });

  // ----------------------------------------------------
  // EVENTOS DE MANIPULAÇÃO DA LISTA DE COMPRAS
  // ----------------------------------------------------

  // Adicionar item individual
  function handleAddSingleItem() {
    const val = singleItemInput.value.trim();
    if (val) {
      currentRawItems.push(val);
      singleItemInput.value = '';
      renderItemBadges();
      processAndDisplayRoute();
    }
  }

  addSingleItemBtn.addEventListener('click', handleAddSingleItem);
  singleItemInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleAddSingleItem();
  });

  // Processar área de texto colar em lote
  rawListInput.addEventListener('input', () => {
    const text = rawListInput.value;
    if (!text.trim()) return;

    // Separa por quebra de linha ou vírgula
    const parsed = text
      .split(/[\n,]/)
      .map(s => s.trim())
      .filter(s => s.length > 0);

    if (parsed.length > 0) {
      currentRawItems = parsed;
      renderItemBadges();
      processAndDisplayRoute();
    }
  });

  // Limpar Lista
  clearListBtn.addEventListener('click', () => {
    currentRawItems = [];
    rawListInput.value = '';
    renderItemBadges();
    processAndDisplayRoute();
  });

  // Carregar Presets Rápidos
  presetButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const presetId = btn.getAttribute('data-preset');
      const presetObj = PRESET_LISTS.find(p => p.id === presetId);
      if (presetObj) {
        currentRawItems = [...presetObj.items];
        rawListInput.value = presetObj.items.join('\n');
        renderItemBadges();
        processAndDisplayRoute();
      }
    });
  });

  // Alterar Layout do Supermercado
  layoutSelect.addEventListener('change', () => {
    const layoutKey = layoutSelect.value;
    const selectedLayout = SUPERMARKET_LAYOUTS[layoutKey] || SUPERMARKET_LAYOUTS.default;
    routeSolver.setLayout(selectedLayout);
    processAndDisplayRoute();
  });

  // Botão Gerar Rota
  generateRouteBtn.addEventListener('click', () => {
    processAndDisplayRoute();
  });

  // Reconhecimento de Voz (Web Speech API)
  if (voiceSearchBtn) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.lang = 'pt-BR';
      recognition.continuous = false;

      voiceSearchBtn.addEventListener('click', () => {
        voiceSearchBtn.classList.add('recording');
        voiceSearchBtn.title = 'Ouvindo... Fale os itens da sua lista';
        recognition.start();
      });

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        singleItemInput.value = transcript;
        handleAddSingleItem();
        voiceSearchBtn.classList.remove('recording');
      };

      recognition.onerror = () => {
        voiceSearchBtn.classList.remove('recording');
      };

      recognition.onend = () => {
        voiceSearchBtn.classList.remove('recording');
      };
    } else {
      voiceSearchBtn.style.display = 'none';
    }
  }

  // ----------------------------------------------------
  // RENDERIZAÇÃO DAS BADGES E PROCESSAMENTO DA ROTA
  // ----------------------------------------------------

  function renderItemBadges() {
    if (currentRawItems.length === 0) {
      itemsBadgesContainer.innerHTML = `<span class="empty-list-msg">Sua lista está vazia. Adicione itens acima ou escolha um preset.</span>`;
      return;
    }

    itemsBadgesContainer.innerHTML = currentRawItems.map((item, idx) => {
      const cat = categorizeItem(item);
      const sectorId = cat ? cat.sectorId : 'corredor_2';
      return `
        <div class="item-badge sector-badge-${sectorId}">
          <span class="item-name">${item}</span>
          <button class="remove-item-btn" data-index="${idx}" title="Remover item">&times;</button>
        </div>
      `;
    }).join('');

    // Eventos para remover itens individualmente
    const removeBtns = itemsBadgesContainer.querySelectorAll('.remove-item-btn');
    removeBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        currentRawItems.splice(idx, 1);
        renderItemBadges();
        processAndDisplayRoute();
      });
    });
  }

  function processAndDisplayRoute() {
    currentRouteData = routeSolver.solveRoute(currentRawItems);
    
    // Atualiza indicadores de métrica
    totalItemsCountElem.textContent = currentRouteData.totalItemsCount;
    visitedSectorsCountElem.textContent = currentRouteData.visitedSectorsCount;
    estimatedTimeElem.textContent = `${currentRouteData.estimatedTimeMinutes} min`;
    estimatedDistanceElem.textContent = `${currentRouteData.estimatedDistanceMeters}m`;

    // Atualiza Resumo Esquematico do Caminho (ex: Início ➔ Corredor 1 ➔ Corredor 4...)
    pathSummaryBox.innerHTML = `
      <div class="path-summary-content">
        <span class="path-label">ESTIMATIVA VISUAL DO CAMINHO INTELIGENTE:</span>
        <div class="path-flow">${currentRouteData.pathSummaryString || 'Nenhum item na lista'}</div>
      </div>
    `;

    // Renderiza Linha do Tempo de Passos Numerados
    renderStepsTimeline(currentRouteData.steps);

    // Renderiza Guias de Empacotamento do Carrinho (Fundo, Meio, Topo)
    renderPackingLayers(currentRouteData.packingLayers);

    // Renderiza o Mapa 2D SVG
    mapRenderer.renderMap(currentRouteData, 0);
  }

  function renderStepsTimeline(steps) {
    if (!steps || steps.length === 0) {
      stepsTimelineContainer.innerHTML = `<div class="empty-steps-msg">Adicione itens para visualizar o trajeto sequencial.</div>`;
      return;
    }

    stepsTimelineContainer.innerHTML = steps.map((step, idx) => {
      const isStart = step.sector.type === 'start';
      const isEnd = step.sector.type === 'end';
      const hasItems = step.items && step.items.length > 0;

      return `
        <div class="step-card ${isStart ? 'step-start' : ''} ${isEnd ? 'step-end' : ''}" id="step-card-${idx}">
          <div class="step-header">
            <div class="step-number-badge" style="background-color: ${step.sector.color}">
              ${isStart ? '▶' : isEnd ? '🏁' : step.stepNumber}
            </div>
            <div class="step-titles">
              <h4 class="step-title">${step.subtitle}</h4>
              <span class="step-sector-type">${step.sector.description || ''}</span>
            </div>
          </div>

          ${hasItems ? `
            <div class="step-items-list">
              <div class="items-header font-weight-bold">PRODUTOS A PEGAR NESTE SETOR:</div>
              <ul class="items-ul">
                ${step.items.map(item => `
                  <li class="item-li">
                    <span class="bullet" style="color: ${step.sector.color}">•</span>
                    <strong class="item-text">${item.matchedName}</strong>
                    ${item.rawInput !== item.matchedName ? `<span class="raw-text">(${item.rawInput})</span>` : ''}
                    ${item.weight === 'heavy' ? `<span class="tag tag-heavy">Heavy / Fundo</span>` : ''}
                    ${item.fragile ? `<span class="tag tag-fragile">Delicado / Topo</span>` : ''}
                  </li>
                `).join('')}
              </ul>
            </div>
          ` : ''}

          ${step.packingAdvice ? `
            <div class="step-packing-advice">
              <span class="advice-icon">📦</span> <strong>Carrinho:</strong> ${step.packingAdvice}
            </div>
          ` : ''}

          ${step.tip ? `
            <div class="step-tip-box">
              <span class="tip-icon">⚡</span> <strong>Dica Operacional:</strong> ${step.tip}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  }

  function renderPackingLayers(layers) {
    if (!layers) return;

    layerBottomItems.innerHTML = layers.bottom.length > 0
      ? layers.bottom.map(item => `<span class="layer-pill pill-bottom">${item}</span>`).join('')
      : `<span class="empty-layer">Nenhum produto de fundo</span>`;

    layerMiddleItems.innerHTML = layers.middle.length > 0
      ? layers.middle.map(item => `<span class="layer-pill pill-middle">${item}</span>`).join('')
      : `<span class="empty-layer">Nenhum produto intermediário</span>`;

    layerTopItems.innerHTML = layers.top.length > 0
      ? layers.top.map(item => `<span class="layer-pill pill-top">${item}</span>`).join('')
      : `<span class="empty-layer">Nenhum produto delicado</span>`;
  }

  function highlightStepInUI(stepIdx) {
    const cards = document.querySelectorAll('.step-card');
    cards.forEach((card, idx) => {
      if (idx === stepIdx) {
        card.classList.add('highlighted');
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        card.classList.remove('highlighted');
      }
    });
    mapRenderer.renderMap(currentRouteData, stepIdx);
  }

  // ----------------------------------------------------
  // NAVEGAÇÃO AO VIVO / MODAL FULLSCREEN
  // ----------------------------------------------------

  startLiveNavBtn.addEventListener('click', () => {
    if (!currentRouteData || currentRouteData.steps.length === 0) return;
    liveNavModal.classList.add('active');
    liveNav.startNavigation(currentRouteData);
    updateLiveNavModal();
  });

  closeLiveNavBtn.addEventListener('click', () => {
    liveNavModal.classList.remove('active');
    liveNav.stopNavigation();
  });

  livePrevBtn.addEventListener('click', () => {
    liveNav.previousStep();
    updateLiveNavModal();
  });

  liveNextBtn.addEventListener('click', () => {
    liveNav.nextStep();
    updateLiveNavModal();
  });

  toggleVoiceBtn.addEventListener('click', () => {
    const enabled = liveNav.toggleVoice();
    toggleVoiceBtn.classList.toggle('active', enabled);
    toggleVoiceBtn.querySelector('.voice-status').textContent = enabled ? 'Voz Ativada' : 'Voz Muta';
  });

  function updateLiveNavModal() {
    const step = liveNav.getCurrentStep();
    if (!step) return;

    liveStepTitle.textContent = step.title;
    liveStepSubtitle.textContent = step.subtitle;
    
    if (step.tip) {
      liveStepTip.innerHTML = `<strong>Dica de Eficiência:</strong> ${step.tip}`;
      liveStepTip.style.display = 'block';
    } else {
      liveStepTip.style.display = 'none';
    }

    // Itens com Checkbox para o usuário marcar na loja
    if (step.items && step.items.length > 0) {
      liveStepItemsList.innerHTML = step.items.map((item, idx) => {
        const itemKey = `${step.sector.id}_${idx}_${item.matchedName}`;
        const isChecked = liveNav.isItemChecked(itemKey);
        return `
          <label class="live-item-checkbox ${isChecked ? 'checked' : ''}">
            <input type="checkbox" data-item-key="${itemKey}" ${isChecked ? 'checked' : ''} />
            <span class="custom-checkbox"></span>
            <div class="item-info">
              <span class="item-title">${item.matchedName}</span>
              ${item.weight === 'heavy' ? `<span class="badge badge-heavy">Fundo do carrinho</span>` : ''}
              ${item.fragile ? `<span class="badge badge-fragile">Topo do carrinho</span>` : ''}
            </div>
          </label>
        `;
      }).join('');

      const checkboxes = liveStepItemsList.querySelectorAll('input[type="checkbox"]');
      checkboxes.forEach(cb => {
        cb.addEventListener('change', (e) => {
          const key = cb.getAttribute('data-item-key');
          liveNav.toggleItemChecked(key);
          updateLiveNavModal();
        });
      });
    } else {
      liveStepItemsList.innerHTML = `
        <div class="empty-step-msg">
          ${step.sector.type === 'start' ? '🚶 Dirija-se ao primeiro corredor indicado no mapa.' : '💳 Dirija-se ao caixa para finalização e pagamento.'}
        </div>
      `;
    }

    // Atualiza Barra de Progresso
    const pct = liveNav.getOverallProgress();
    liveProgressFill.style.width = `${pct}%`;
    liveProgressText.textContent = `${pct}% Concluído`;

    // Sincroniza o Mapa 2D no background
    mapRenderer.renderMap(currentRouteData, liveNav.currentStepIndex);
  }

  // ----------------------------------------------------
  // EXPORTAÇÃO (WHATSAPP & IMPRESSÃO)
  // ----------------------------------------------------

  exportWhatsappBtn.addEventListener('click', () => {
    if (!currentRouteData || currentRouteData.steps.length === 0) return;

    let text = `🛒 *SUPER GPS - ROTEIRO OTIMIZADO DE COMPRAS*\n`;
    text += `⏱ Estimativa: ${currentRouteData.estimatedTimeMinutes} min | 📍 Itens: ${currentRouteData.totalItemsCount}\n`;
    text += `------------------------------------\n`;
    text += `*ROTA:* ${currentRouteData.pathSummaryString}\n\n`;

    currentRouteData.steps.forEach(step => {
      if (step.items && step.items.length > 0) {
        text += `📍 *${step.sector.shortName}*\n`;
        step.items.forEach(i => {
          text += `  • ${i.matchedName}\n`;
        });
        if (step.tip) text += `  ⚡ _${step.tip}_\n`;
        text += `\n`;
      }
    });

    text += `------------------------------------\n`;
    text += `Geraldo por SuperGPS - Otimização de Compras Indoor`;

    const encoded = encodeURIComponent(text);
    window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank');
  });

  printRouteBtn.addEventListener('click', () => {
    window.print();
  });
});
