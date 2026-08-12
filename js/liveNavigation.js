/**
 * SuperGPS - Controlador do Modo Navegação ao Vivo & Assistente de Voz
 */

class LiveNavigation {
  constructor() {
    this.routeData = null;
    this.currentStepIndex = 0;
    this.checkedItemsSet = new Set();
    this.timerInterval = null;
    this.secondsElapsed = 0;
    this.isVoiceEnabled = true;
    this.speechSynth = window.speechSynthesis || null;
  }

  startNavigation(routeData) {
    this.routeData = routeData;
    this.currentStepIndex = 0;
    this.checkedItemsSet.clear();
    this.secondsElapsed = 0;

    this.startTimer();
    this.announceCurrentStep();
  }

  stopNavigation() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  startTimer() {
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => {
      this.secondsElapsed++;
      this.updateTimerDisplay();
    }, 1000);
  }

  updateTimerDisplay() {
    const minutes = Math.floor(this.secondsElapsed / 60);
    const seconds = this.secondsElapsed % 60;
    const formatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    const timerElem = document.getElementById('live-nav-timer');
    if (timerElem) timerElem.textContent = formatted;
  }

  toggleItemChecked(itemUniqueId) {
    if (this.checkedItemsSet.has(itemUniqueId)) {
      this.checkedItemsSet.delete(itemUniqueId);
    } else {
      this.checkedItemsSet.add(itemUniqueId);
    }
  }

  isItemChecked(itemUniqueId) {
    return this.checkedItemsSet.has(itemUniqueId);
  }

  nextStep() {
    if (!this.routeData) return;
    if (this.currentStepIndex < this.routeData.steps.length - 1) {
      this.currentStepIndex++;
      this.announceCurrentStep();
    }
  }

  previousStep() {
    if (!this.routeData) return;
    if (this.currentStepIndex > 0) {
      this.currentStepIndex--;
      this.announceCurrentStep();
    }
  }

  goToStep(index) {
    if (!this.routeData) return;
    if (index >= 0 && index < this.routeData.steps.length) {
      this.currentStepIndex = index;
      this.announceCurrentStep();
    }
  }

  getCurrentStep() {
    if (!this.routeData || !this.routeData.steps) return null;
    return this.routeData.steps[this.currentStepIndex] || null;
  }

  getOverallProgress() {
    if (!this.routeData || this.routeData.totalItemsCount === 0) return 0;
    return Math.round((this.checkedItemsSet.size / this.routeData.totalItemsCount) * 100);
  }

  announceCurrentStep() {
    if (!this.isVoiceEnabled || !this.speechSynth) return;

    const step = this.getCurrentStep();
    if (!step) return;

    let textToSpeak = '';
    if (step.sector.type === 'start') {
      textToSpeak = 'Iniciando rota de compras Super GPS. Dirija-se ao primeiro corredor.';
    } else if (step.sector.type === 'end') {
      textToSpeak = 'Rota concluída! Dirija-se ao caixa de pagamento.';
    } else {
      const itemsListText = step.items.map(i => i.matchedName).join(', ');
      textToSpeak = `Próxima parada: ${step.sector.shortName}. Pegar: ${itemsListText}.`;
    }

    try {
      this.speechSynth.cancel(); // Cancela falas anteriores
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = 'pt-BR';
      utterance.rate = 1.0;
      this.speechSynth.speak(utterance);
    } catch (e) {
      console.warn('Síntese de voz não suportada ou bloqueada no navegador.', e);
    }
  }

  toggleVoice() {
    this.isVoiceEnabled = !this.isVoiceEnabled;
    if (!this.isVoiceEnabled && this.speechSynth) {
      this.speechSynth.cancel();
    }
    return this.isVoiceEnabled;
  }
}
