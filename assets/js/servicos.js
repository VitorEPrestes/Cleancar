function canEditServicos() {
  return hasPermission('servicos_edit');
}

function renderServicosTable() {
  const servicos = getServicos();
  const editable = canEditServicos();

  if (servicos.length === 0) {
    return `<div class="empty-state">${getIcon('empty')}<h4>Nenhum serviço cadastrado</h4><p>Adicione serviços ao catálogo</p></div>`;
  }

  const rows = servicos
    .map((s) => {
      if (editable) {
        return `
        <tr data-id="${s.id}">
          <td><input type="text" class="inline-input" data-field="nome" value="${s.nome}"></td>
          <td><input type="number" class="inline-input" data-field="preco" value="${s.preco}" min="0" step="1"></td>
          <td><input type="number" class="inline-input" data-field="duracao" value="${s.duracao}" min="5" step="5"></td>
          <td>
            <div class="table-actions">
              <button class="btn btn-primary btn-sm" data-action="save" data-id="${s.id}">Salvar</button>
              <button class="btn btn-danger btn-sm" data-action="delete" data-id="${s.id}">${getIcon('trash')}</button>
            </div>
          </td>
        </tr>`;
      }
      return `
        <tr data-id="${s.id}">
          <td>${s.nome}</td>
          <td>${formatCurrency(s.preco)}</td>
          <td>${s.duracao} min</td>
          <td><span class="text-muted">Somente leitura</span></td>
        </tr>`;
    })
    .join('');

  return `
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Serviço</th>
            <th>Preço (R$)</th>
            <th>Duração (min)</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody id="servicosTableBody">${rows}</tbody>
      </table>
    </div>`;
}

function renderServicosContent() {
  const editable = canEditServicos();
  return `
    ${!editable ? '<div class="alert alert-info">Você está no modo somente leitura. Apenas administradores podem editar preços.</div>' : ''}
    <div class="card">
      <div class="card-header">
        <h3>Catálogo de Serviços</h3>
        ${editable ? `<button class="btn btn-primary btn-sm" id="btnAddServico">${getIcon('plus')} Novo serviço</button>` : ''}
      </div>
      <div class="card-body" id="servicosContainer">${renderServicosTable()}</div>
    </div>`;
}

function renderAddServicoModal() {
  return `
    <div class="modal-overlay" id="servicoModal">
      <div class="modal">
        <div class="modal-header">
          <h3>Novo serviço</h3>
          <button class="modal-close" data-close-modal>${getIcon('close')}</button>
        </div>
        <form id="servicoForm">
          <div class="modal-body">
            <div class="form-group">
              <label for="servicoNome">Nome do serviço</label>
              <input type="text" id="servicoNome" class="form-control" placeholder="Ex: Lavagem Premium" required>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="servicoPreco">Preço (R$)</label>
                <input type="number" id="servicoPreco" class="form-control" min="0" step="1" value="50" required>
              </div>
              <div class="form-group">
                <label for="servicoDuracao">Duração (min)</label>
                <input type="number" id="servicoDuracao" class="form-control" min="5" step="5" value="30" required>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
            <button type="submit" class="btn btn-primary">Adicionar</button>
          </div>
        </form>
      </div>
    </div>`;
}

function bindServicosEvents() {
  const container = document.getElementById('servicosContainer');
  if (!container || !canEditServicos() || container.dataset.bound) return;
  container.dataset.bound = 'true';

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;

    const id = btn.dataset.id;
    const row = btn.closest('tr');

    if (btn.dataset.action === 'save') {
      const nome = row.querySelector('[data-field="nome"]').value.trim();
      const preco = parseFloat(row.querySelector('[data-field="preco"]').value);
      const duracao = parseInt(row.querySelector('[data-field="duracao"]').value, 10);

      if (!nome || isNaN(preco) || isNaN(duracao)) {
        showToast('Preencha todos os campos corretamente', 'error');
        return;
      }

      updateServico(id, { nome, preco, duracao });
      showToast('Serviço atualizado!', 'success');
    } else if (btn.dataset.action === 'delete') {
      if (confirm('Excluir este serviço?')) {
        if (!deleteServico(id)) {
          showToast('Serviço em uso na fila ou histórico. Não é possível excluir.', 'error');
          return;
        }
        showToast('Serviço excluído', 'info');
        refreshServicos();
      }
    }
  });
}

function refreshServicos() {
  const container = document.getElementById('servicosContainer');
  if (container) {
    container.innerHTML = renderServicosTable();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (!guardPage('servicos')) return;

  const editable = canEditServicos();
  const app = document.getElementById('app');
  app.innerHTML = renderLayout('servicos', 'Serviços e Preços', renderServicosContent()) + (editable ? renderAddServicoModal() : '');
  initLayout();
  initUserTopbar();

  if (editable) {
    setupModalClose('servicoModal');
    document.getElementById('btnAddServico').addEventListener('click', () => openModal('servicoModal'));
    document.getElementById('servicoForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('servicoNome').value.trim();
      const preco = parseFloat(document.getElementById('servicoPreco').value);
      const duracao = parseInt(document.getElementById('servicoDuracao').value, 10);

      if (!nome) {
        showToast('Informe o nome do serviço', 'error');
        return;
      }

      addServico({ nome, preco, duracao });
      showToast('Serviço adicionado!', 'success');
      closeModal('servicoModal');
      document.getElementById('servicoForm').reset();
      refreshServicos();
    });
  }

  bindServicosEvents();
  onStoreUpdate(refreshServicos);
});
