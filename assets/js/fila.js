function renderStatusCounters() {
  const fila = getFilaAtiva();
  const counts = { aguardando: 0, em_lavagem: 0, pronto: 0 };

  fila.forEach((f) => {
    if (counts[f.status] !== undefined) counts[f.status]++;
  });

  return `
    <div class="status-counters">
      <div class="status-counter"><span class="badge badge-aguardando">Aguardando</span><span class="count">${counts.aguardando}</span></div>
      <div class="status-counter"><span class="badge badge-em_lavagem">Em lavagem</span><span class="count">${counts.em_lavagem}</span></div>
      <div class="status-counter"><span class="badge badge-pronto">Pronto</span><span class="count">${counts.pronto}</span></div>
    </div>`;
}

function renderFilaList() {
  const fila = getFilaAtiva();
  const servicos = getServicos();

  if (fila.length === 0) {
    return `<div class="empty-state">${getIcon('empty')}<h4>Nenhum veículo na fila</h4><p>Clique em "Novo atendimento" para adicionar</p></div>`;
  }

  return fila
    .map((item) => {
      const servico = servicos.find((s) => s.id === item.servicoId);
      const nextLabel = getNextStatusLabel(item.status);

      return `
      <div class="queue-item" data-id="${item.id}">
        <div class="queue-item-info">
          <div class="queue-item-placa">${formatPlaca(item.placa)}</div>
          <div class="queue-item-meta">
            ${item.clienteNome ? `<strong>${item.clienteNome}</strong> · ` : ''}
            ${VEHICLE_TYPES[item.tipoVeiculo]} · ${servico ? servico.nome : '—'} · ${servico ? formatCurrency(servico.preco) : ''}
            ${item.observacao ? ` · ${item.observacao}` : ''}
          </div>
          <div class="queue-item-meta">Entrada: ${formatTime(item.criadoEm)}</div>
        </div>
        <div class="queue-item-actions">
          <span class="badge badge-${item.status}">${STATUS_LABELS[item.status]}</span>
          ${nextLabel ? `<button class="btn btn-primary btn-sm" data-action="advance" data-id="${item.id}">${getIcon('next')} ${nextLabel}</button>` : ''}
          <button class="btn btn-icon btn-sm" data-action="edit" data-id="${item.id}" title="Editar">${getIcon('edit')}</button>
          <button class="btn btn-icon btn-sm" data-action="remove" data-id="${item.id}" title="Remover">${getIcon('trash')}</button>
        </div>
      </div>`;
    })
    .join('');
}

function renderFilaContent() {
  return `${renderStatusCounters()}<div class="queue-list" id="filaList">${renderFilaList()}</div>`;
}

function renderFilaModal(editItem) {
  const isEdit = !!editItem;
  const clienteId = isEdit ? editItem.clienteId || '' : '';
  const veiculoId = isEdit ? getVeiculosByCliente(clienteId).find((v) => v.placa === editItem.placa)?.id || '' : '';

  return `
    <div class="modal-overlay" id="filaModal">
      <div class="modal">
        <div class="modal-header">
          <h3>${isEdit ? 'Editar atendimento' : 'Novo atendimento'}</h3>
          <button class="modal-close" data-close-modal>${getIcon('close')}</button>
        </div>
        <form id="filaForm">
          <div class="modal-body">
            <input type="hidden" id="filaEditId" value="${isEdit ? editItem.id : ''}">
            <div class="form-group">
              <label for="filaCliente">Cliente</label>
              <select id="filaCliente" class="form-control">${renderClienteOptions(clienteId, true)}</select>
            </div>
            <div class="form-group">
              <label for="filaVeiculo">Veículo cadastrado</label>
              <select id="filaVeiculo" class="form-control">${renderVeiculoOptions(clienteId, veiculoId)}</select>
            </div>
            <div class="form-group">
              <label for="filaPlaca">Placa</label>
              <input type="text" id="filaPlaca" class="form-control" placeholder="ABC-1D23" value="${isEdit ? editItem.placa : ''}" required maxlength="8">
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="filaTipo">Tipo de veículo</label>
                <select id="filaTipo" class="form-control">${renderVehicleOptions(isEdit ? editItem.tipoVeiculo : 'carro')}</select>
              </div>
              <div class="form-group">
                <label for="filaServico">Serviço</label>
                <select id="filaServico" class="form-control">${renderServicoOptions(isEdit ? editItem.servicoId : '')}</select>
              </div>
            </div>
            <div class="form-group">
              <label for="filaObs">Observação (opcional)</label>
              <input type="text" id="filaObs" class="form-control" placeholder="Ex: Cliente frequente" value="${isEdit ? editItem.observacao || '' : ''}">
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
            <button type="submit" class="btn btn-primary">${isEdit ? 'Salvar' : 'Adicionar à fila'}</button>
          </div>
        </form>
      </div>
    </div>`;
}

function renderPaymentModal(itemId) {
  return `
    <div class="modal-overlay active" id="paymentModal">
      <div class="modal modal-sm">
        <div class="modal-header">
          <h3>Forma de pagamento</h3>
          <button class="modal-close" data-close-modal>${getIcon('close')}</button>
        </div>
        <form id="paymentForm">
          <div class="modal-body">
            <input type="hidden" id="paymentItemId" value="${itemId}">
            <p class="text-muted" style="margin-bottom:1rem;">Selecione como o cliente realizou o pagamento:</p>
            <div class="form-group">
              <label for="paymentMethod">Pagamento</label>
              <select id="paymentMethod" class="form-control">${renderPaymentOptions('pix')}</select>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
            <button type="submit" class="btn btn-primary">Confirmar entrega</button>
          </div>
        </form>
      </div>
    </div>`;
}

function setupFilaModalListeners() {
  const clienteSelect = document.getElementById('filaCliente');
  const veiculoSelect = document.getElementById('filaVeiculo');

  clienteSelect?.addEventListener('change', () => {
    const clienteId = clienteSelect.value;
    if (veiculoSelect) {
      veiculoSelect.innerHTML = renderVeiculoOptions(clienteId, '');
    }
    if (clienteId) {
      const cliente = getClienteById(clienteId);
      if (cliente && !document.getElementById('filaObs').value) {
        document.getElementById('filaObs').value = cliente.observacoes || '';
      }
    }
  });

  veiculoSelect?.addEventListener('change', () => {
    const veiculo = getVeiculoById(veiculoSelect.value);
    if (veiculo) {
      document.getElementById('filaPlaca').value = veiculo.placa;
      document.getElementById('filaTipo').value = veiculo.tipoVeiculo;
    }
  });
}

function bindFilaEvents() {
  const list = document.getElementById('filaList');
  if (!list || list.dataset.bound) return;
  list.dataset.bound = 'true';

  list.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;

    const id = btn.dataset.id;
    const action = btn.dataset.action;

    if (action === 'advance') {
      const result = advanceStatus(id);
      if (result && result.needsPayment) {
        openPaymentModal(id);
      } else if (result === 'entregue') {
        showToast('Veículo entregue e registrado no histórico!', 'success');
        refreshFila();
      } else if (result) {
        showToast(`Status atualizado: ${STATUS_LABELS[result]}`, 'info');
        refreshFila();
      }
    } else if (action === 'remove') {
      if (confirm('Remover este veículo da fila?')) {
        removeFromFila(id);
        showToast('Veículo removido da fila', 'info');
        refreshFila();
      }
    } else if (action === 'edit') {
      const item = getFila().find((f) => f.id === id);
      if (item) openEditModal(item);
    }
  });
}

function openPaymentModal(itemId) {
  document.getElementById('paymentModal')?.remove();
  document.body.insertAdjacentHTML('beforeend', renderPaymentModal(itemId));
  setupModalClose('paymentModal');

  document.getElementById('paymentForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('paymentItemId').value;
    const formaPagamento = document.getElementById('paymentMethod').value;
    const result = advanceStatus(id, formaPagamento);
    if (result === 'entregue') {
      showToast('Veículo entregue e registrado no histórico!', 'success');
      closeModal('paymentModal');
      document.getElementById('paymentModal')?.remove();
      refreshFila();
    }
  });
}

function refreshFila() {
  const counters = document.querySelector('.status-counters');
  const list = document.getElementById('filaList');
  if (counters) counters.outerHTML = renderStatusCounters();
  if (list) list.innerHTML = renderFilaList();
}

function openNewModal() {
  const existing = document.getElementById('filaModal');
  if (existing) existing.remove();

  document.body.insertAdjacentHTML('beforeend', renderFilaModal());
  setupModalClose('filaModal');
  openModal('filaModal');
  setupFilaModalListeners();

  document.getElementById('filaForm').addEventListener('submit', handleFilaSubmit);
}

function openEditModal(item) {
  const existing = document.getElementById('filaModal');
  if (existing) existing.remove();

  document.body.insertAdjacentHTML('beforeend', renderFilaModal(item));
  setupModalClose('filaModal');
  openModal('filaModal');
  setupFilaModalListeners();

  document.getElementById('filaForm').addEventListener('submit', handleFilaSubmit);
}

function handleFilaSubmit(e) {
  e.preventDefault();

  const editId = document.getElementById('filaEditId').value;
  const clienteId = document.getElementById('filaCliente').value;
  const cliente = clienteId ? getClienteById(clienteId) : null;
  const placa = document.getElementById('filaPlaca').value.trim();

  if (!validatePlaca(placa)) {
    showToast('Placa inválida. Use formato ABC-1234 ou ABC-1D23', 'error');
    return;
  }

  const dados = {
    placa: formatPlaca(placa),
    tipoVeiculo: document.getElementById('filaTipo').value,
    servicoId: document.getElementById('filaServico').value,
    observacao: document.getElementById('filaObs').value.trim(),
    clienteId: clienteId || '',
    clienteNome: cliente ? cliente.nome : '',
  };

  if (editId) {
    updateFilaItem(editId, dados);
    showToast('Atendimento atualizado!', 'success');
  } else {
    addToFila(dados);
    showToast('Veículo adicionado à fila!', 'success');
  }

  closeModal('filaModal');
  document.getElementById('filaModal')?.remove();
  refreshFila();
}

document.addEventListener('DOMContentLoaded', () => {
  if (!guardPage('fila')) return;

  const app = document.getElementById('app');
  app.innerHTML = renderLayout('fila', 'Fila de Atendimento', renderFilaContent());
  initLayout();
  initUserTopbar();

  document.getElementById('topbarActions').insertAdjacentHTML(
    'afterbegin',
    `<button class="btn btn-primary" id="btnNovoAtendimento">${getIcon('plus')} Novo atendimento</button>`
  );

  document.getElementById('btnNovoAtendimento').addEventListener('click', openNewModal);
  bindFilaEvents();
  onStoreUpdate(refreshFila);
});
