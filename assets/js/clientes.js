let searchTerm = '';
let selectedClienteId = null;

function renderClientesList() {
  const clientes = searchClientes(searchTerm).sort((a, b) => a.nome.localeCompare(b.nome));
  const veiculos = getVeiculos();

  if (clientes.length === 0) {
    return `<div class="empty-state">${getIcon('empty')}<h4>Nenhum cliente encontrado</h4><p>${searchTerm ? 'Tente outro termo de busca' : 'Cadastre seu primeiro cliente'}</p>${!searchTerm ? '<button class="btn btn-primary btn-sm" id="btnEmptyAddCliente">Cadastrar cliente</button>' : ''}</div>`;
  }

  return clientes.map((c) => {
    const veiculosCliente = veiculos.filter((v) => v.clienteId === c.id);
    const visitas = getHistoricoByCliente(c.id).length;
    return `
      <div class="cliente-card ${selectedClienteId === c.id ? 'active' : ''}" data-id="${c.id}">
        <div class="cliente-card-header">
          <strong>${c.nome}</strong>
          <div class="table-actions">
            <button class="btn btn-icon btn-sm" data-action="edit-cliente" data-id="${c.id}" title="Editar">${getIcon('edit')}</button>
            <button class="btn btn-icon btn-sm" data-action="delete-cliente" data-id="${c.id}" title="Excluir">${getIcon('trash')}</button>
          </div>
        </div>
        <div class="cliente-card-meta">${c.telefone}${c.email ? ' · ' + c.email : ''}</div>
        <div class="cliente-card-stats">
          <span>${veiculosCliente.length} veículo(s)</span>
          <span>${visitas} visita(s)</span>
        </div>
      </div>`;
  }).join('');
}

function renderClienteDetail() {
  if (!selectedClienteId) {
    return `<div class="empty-state">${getIcon('empty')}<h4>Selecione um cliente</h4><p>Clique em um cliente para ver detalhes</p></div>`;
  }

  const cliente = getClienteById(selectedClienteId);
  if (!cliente) return '';

  const veiculos = getVeiculosByCliente(cliente.id);
  const historico = getHistoricoByCliente(cliente.id).sort((a, b) => new Date(b.concluidoEm) - new Date(a.concluidoEm));

  const veiculosHtml = veiculos.length > 0
    ? veiculos.map((v) => `
        <div class="veiculo-item">
          <div>
            <strong>${formatPlaca(v.placa)}</strong>
            <span class="text-muted">${VEHICLE_TYPES[v.tipoVeiculo]}${v.modelo ? ' · ' + v.modelo : ''}</span>
          </div>
          <div class="table-actions">
            <button class="btn btn-icon btn-sm" data-action="edit-veiculo" data-id="${v.id}">${getIcon('edit')}</button>
            <button class="btn btn-icon btn-sm" data-action="delete-veiculo" data-id="${v.id}">${getIcon('trash')}</button>
          </div>
        </div>`).join('')
    : '<p class="text-muted">Nenhum veículo cadastrado</p>';

  const historicoHtml = historico.length > 0
    ? `<div class="table-wrapper"><table><thead><tr><th>Data</th><th>Serviço</th><th>Valor</th></tr></thead><tbody>
        ${historico.slice(0, 10).map((h) => `<tr><td>${formatDate(h.data)} ${formatTime(h.concluidoEm)}</td><td>${h.servicoNome}</td><td>${formatCurrency(h.preco)}</td></tr>`).join('')}
      </tbody></table></div>`
    : '<p class="text-muted">Nenhuma visita registrada</p>';

  return `
    <div class="cliente-detail">
      <h3>${cliente.nome}</h3>
      <p class="text-muted">${cliente.telefone}${cliente.email ? ' · ' + cliente.email : ''}</p>
      ${cliente.observacoes ? `<p class="cliente-obs">${cliente.observacoes}</p>` : ''}

      <div class="detail-section">
        <div class="detail-section-header">
          <h4>Veículos</h4>
          <button class="btn btn-secondary btn-sm" data-action="add-veiculo" data-cliente="${cliente.id}">${getIcon('plus')} Adicionar</button>
        </div>
        ${veiculosHtml}
      </div>

      <div class="detail-section">
        <h4>Histórico de visitas</h4>
        ${historicoHtml}
      </div>
    </div>`;
}

function renderClientesContent() {
  return `
    <div class="search-bar">
      <div class="search-input-wrap">
        ${getIcon('search')}
        <input type="text" id="searchClientes" class="form-control" placeholder="Buscar por nome, telefone ou placa..." value="${searchTerm}">
      </div>
    </div>
    <div class="grid-clientes">
      <div class="card">
        <div class="card-header">
          <h3>Clientes (${searchClientes(searchTerm).length})</h3>
          <button class="btn btn-primary btn-sm" id="btnAddCliente">${getIcon('plus')} Novo</button>
        </div>
        <div class="card-body cliente-list" id="clientesList">${renderClientesList()}</div>
      </div>
      <div class="card">
        <div class="card-header"><h3>Detalhes</h3></div>
        <div class="card-body" id="clienteDetail">${renderClienteDetail()}</div>
      </div>
    </div>`;
}

function renderClienteModal(editItem) {
  const isEdit = !!editItem;
  return `
    <div class="modal-overlay" id="clienteModal">
      <div class="modal">
        <div class="modal-header">
          <h3>${isEdit ? 'Editar cliente' : 'Novo cliente'}</h3>
          <button class="modal-close" data-close-modal>${getIcon('close')}</button>
        </div>
        <form id="clienteForm">
          <div class="modal-body">
            <input type="hidden" id="clienteEditId" value="${isEdit ? editItem.id : ''}">
            <div class="form-group">
              <label for="clienteNome">Nome</label>
              <input type="text" id="clienteNome" class="form-control" value="${isEdit ? editItem.nome : ''}" required>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="clienteTelefone">Telefone</label>
                <input type="tel" id="clienteTelefone" class="form-control" value="${isEdit ? editItem.telefone : ''}" required placeholder="(11) 99999-9999">
              </div>
              <div class="form-group">
                <label for="clienteEmail">E-mail (opcional)</label>
                <input type="email" id="clienteEmail" class="form-control" value="${isEdit ? editItem.email || '' : ''}">
              </div>
            </div>
            <div class="form-group">
              <label for="clienteObs">Observações</label>
              <input type="text" id="clienteObs" class="form-control" value="${isEdit ? editItem.observacoes || '' : ''}">
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
            <button type="submit" class="btn btn-primary">${isEdit ? 'Salvar' : 'Cadastrar'}</button>
          </div>
        </form>
      </div>
    </div>`;
}

function renderVeiculoModal(clienteId, editItem) {
  const isEdit = !!editItem;
  return `
    <div class="modal-overlay" id="veiculoModal">
      <div class="modal">
        <div class="modal-header">
          <h3>${isEdit ? 'Editar veículo' : 'Novo veículo'}</h3>
          <button class="modal-close" data-close-modal>${getIcon('close')}</button>
        </div>
        <form id="veiculoForm">
          <div class="modal-body">
            <input type="hidden" id="veiculoEditId" value="${isEdit ? editItem.id : ''}">
            <input type="hidden" id="veiculoClienteId" value="${clienteId}">
            <div class="form-group">
              <label for="veiculoPlaca">Placa</label>
              <input type="text" id="veiculoPlaca" class="form-control" value="${isEdit ? editItem.placa : ''}" required maxlength="8" placeholder="ABC-1D23">
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="veiculoTipo">Tipo</label>
                <select id="veiculoTipo" class="form-control">${renderVehicleOptions(isEdit ? editItem.tipoVeiculo : 'carro')}</select>
              </div>
              <div class="form-group">
                <label for="veiculoModelo">Modelo (opcional)</label>
                <input type="text" id="veiculoModelo" class="form-control" value="${isEdit ? editItem.modelo || '' : ''}" placeholder="Ex: Honda Civic">
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
            <button type="submit" class="btn btn-primary">${isEdit ? 'Salvar' : 'Adicionar'}</button>
          </div>
        </form>
      </div>
    </div>`;
}

function openClienteModal(editItem) {
  document.getElementById('clienteModal')?.remove();
  document.body.insertAdjacentHTML('beforeend', renderClienteModal(editItem));
  setupModalClose('clienteModal');
  openModal('clienteModal');
  document.getElementById('clienteForm').addEventListener('submit', handleClienteSubmit);
}

function openVeiculoModal(clienteId, editItem) {
  document.getElementById('veiculoModal')?.remove();
  document.body.insertAdjacentHTML('beforeend', renderVeiculoModal(clienteId, editItem));
  setupModalClose('veiculoModal');
  openModal('veiculoModal');
  document.getElementById('veiculoForm').addEventListener('submit', handleVeiculoSubmit);
}

function handleClienteSubmit(e) {
  e.preventDefault();
  const editId = document.getElementById('clienteEditId').value;
  const dados = {
    nome: document.getElementById('clienteNome').value.trim(),
    telefone: document.getElementById('clienteTelefone').value.trim(),
    email: document.getElementById('clienteEmail').value.trim(),
    observacoes: document.getElementById('clienteObs').value.trim(),
  };

  if (!dados.nome || !dados.telefone) {
    showToast('Preencha nome e telefone', 'error');
    return;
  }

  if (editId) {
    updateCliente(editId, dados);
    showToast('Cliente atualizado!', 'success');
  } else {
    const novo = addCliente(dados);
    selectedClienteId = novo.id;
    showToast('Cliente cadastrado!', 'success');
  }

  closeModal('clienteModal');
  document.getElementById('clienteModal')?.remove();
  refreshClientes();
}

function handleVeiculoSubmit(e) {
  e.preventDefault();
  const editId = document.getElementById('veiculoEditId').value;
  const clienteId = document.getElementById('veiculoClienteId').value;
  const placa = document.getElementById('veiculoPlaca').value.trim();
  const dados = {
    clienteId,
    placa,
    tipoVeiculo: document.getElementById('veiculoTipo').value,
    modelo: document.getElementById('veiculoModelo').value.trim(),
  };

  if (!validatePlaca(placa)) {
    showToast('Placa inválida. Use formato ABC-1234 ou ABC-1D23', 'error');
    return;
  }

  if (editId) {
    const result = updateVeiculo(editId, dados);
    if (!result) {
      showToast('Placa já cadastrada', 'error');
      return;
    }
    showToast('Veículo atualizado!', 'success');
  } else {
    const result = addVeiculo(dados);
    if (!result) {
      showToast('Placa já cadastrada', 'error');
      return;
    }
    showToast('Veículo adicionado!', 'success');
  }

  closeModal('veiculoModal');
  document.getElementById('veiculoModal')?.remove();
  refreshClientes();
}

function bindClientesEvents() {
  document.getElementById('searchClientes')?.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    refreshClientesList();
  });

  document.getElementById('btnAddCliente')?.addEventListener('click', () => openClienteModal());
  document.getElementById('btnEmptyAddCliente')?.addEventListener('click', () => openClienteModal());

  document.getElementById('clientesList')?.addEventListener('click', (e) => {
    const card = e.target.closest('.cliente-card');
    const btn = e.target.closest('[data-action]');

    if (btn) {
      const id = btn.dataset.id;
      if (btn.dataset.action === 'edit-cliente') {
        openClienteModal(getClienteById(id));
      } else if (btn.dataset.action === 'delete-cliente') {
        if (confirm('Excluir este cliente e seus veículos?')) {
          deleteCliente(id);
          if (selectedClienteId === id) selectedClienteId = null;
          showToast('Cliente excluído', 'info');
          refreshClientes();
        }
      }
      return;
    }

    if (card) {
      selectedClienteId = card.dataset.id;
      refreshClientesList();
      refreshClienteDetail();
    }
  });

  document.getElementById('clienteDetail')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;

    if (btn.dataset.action === 'add-veiculo') {
      openVeiculoModal(btn.dataset.cliente);
    } else if (btn.dataset.action === 'edit-veiculo') {
      const veiculo = getVeiculoById(btn.dataset.id);
      if (veiculo) openVeiculoModal(veiculo.clienteId, veiculo);
    } else if (btn.dataset.action === 'delete-veiculo') {
      if (confirm('Excluir este veículo?')) {
        deleteVeiculo(btn.dataset.id);
        showToast('Veículo excluído', 'info');
        refreshClienteDetail();
        refreshClientesList();
      }
    }
  });
}

function refreshClientesList() {
  const list = document.getElementById('clientesList');
  if (list) list.innerHTML = renderClientesList();
  document.getElementById('btnEmptyAddCliente')?.addEventListener('click', () => openClienteModal());
}

function refreshClienteDetail() {
  const detail = document.getElementById('clienteDetail');
  if (detail) detail.innerHTML = renderClienteDetail();
}

function refreshClientes() {
  refreshClientesList();
  refreshClienteDetail();
}

document.addEventListener('DOMContentLoaded', () => {
  if (!guardPage('clientes')) return;

  const app = document.getElementById('app');
  app.innerHTML = renderLayout('clientes', 'Clientes', renderClientesContent());
  initLayout();
  initUserTopbar();
  bindClientesEvents();
  onStoreUpdate(refreshClientes);
});
