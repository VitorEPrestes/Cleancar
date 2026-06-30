function renderUsuariosTable() {
  const usuarios = getUsuarios();
  const session = getSession();

  if (usuarios.length === 0) {
    return `<div class="empty-state">${getIcon('empty')}<h4>Nenhum usuário cadastrado</h4></div>`;
  }

  const rows = usuarios
    .map((u) => `
    <tr data-id="${u.id}">
      <td><strong>${u.nome}</strong></td>
      <td>${u.email}</td>
      <td><span class="badge badge-${u.perfil === 'admin' ? 'em_lavagem' : 'aguardando'}">${PERFIL_LABELS[u.perfil]}</span></td>
      <td>
        <div class="table-actions">
          <button class="btn btn-icon btn-sm" data-action="edit" data-id="${u.id}" title="Editar">${getIcon('edit')}</button>
          ${u.id !== session.userId ? `<button class="btn btn-icon btn-sm" data-action="delete" data-id="${u.id}" title="Excluir">${getIcon('trash')}</button>` : ''}
        </div>
      </td>
    </tr>`)
    .join('');

  return `
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>E-mail</th>
            <th>Perfil</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
}

function renderUsuariosContent() {
  return `
    <div class="card">
      <div class="card-header">
        <h3>Usuários do sistema</h3>
        <button class="btn btn-primary btn-sm" id="btnAddUsuario">${getIcon('plus')} Novo usuário</button>
      </div>
      <div class="card-body" id="usuariosContainer">${renderUsuariosTable()}</div>
    </div>`;
}

function renderUsuarioModal(editItem) {
  const isEdit = !!editItem;
  return `
    <div class="modal-overlay" id="usuarioModal">
      <div class="modal">
        <div class="modal-header">
          <h3>${isEdit ? 'Editar usuário' : 'Novo usuário'}</h3>
          <button class="modal-close" data-close-modal>${getIcon('close')}</button>
        </div>
        <form id="usuarioForm">
          <div class="modal-body">
            <input type="hidden" id="usuarioEditId" value="${isEdit ? editItem.id : ''}">
            <div class="form-group">
              <label for="usuarioNome">Nome</label>
              <input type="text" id="usuarioNome" class="form-control" value="${isEdit ? editItem.nome : ''}" required>
            </div>
            <div class="form-group">
              <label for="usuarioEmail">E-mail</label>
              <input type="email" id="usuarioEmail" class="form-control" value="${isEdit ? editItem.email : ''}" required>
            </div>
            <div class="form-group">
              <label for="usuarioSenha">Senha ${isEdit ? '(deixe em branco para manter)' : ''}</label>
              <input type="password" id="usuarioSenha" class="form-control" ${isEdit ? '' : 'required'} minlength="6">
            </div>
            <div class="form-group">
              <label for="usuarioPerfil">Perfil</label>
              <select id="usuarioPerfil" class="form-control">
                <option value="atendente" ${isEdit && editItem.perfil === 'atendente' ? 'selected' : ''}>Atendente</option>
                <option value="admin" ${isEdit && editItem.perfil === 'admin' ? 'selected' : ''}>Administrador</option>
              </select>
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

function openUsuarioModal(editItem) {
  document.getElementById('usuarioModal')?.remove();
  document.body.insertAdjacentHTML('beforeend', renderUsuarioModal(editItem));
  setupModalClose('usuarioModal');
  openModal('usuarioModal');

  document.getElementById('usuarioForm').addEventListener('submit', handleUsuarioSubmit);
}

function handleUsuarioSubmit(e) {
  e.preventDefault();
  const editId = document.getElementById('usuarioEditId').value;
  const dados = {
    nome: document.getElementById('usuarioNome').value.trim(),
    email: document.getElementById('usuarioEmail').value.trim(),
    perfil: document.getElementById('usuarioPerfil').value,
  };
  const senha = document.getElementById('usuarioSenha').value;

  if (!dados.nome || !dados.email) {
    showToast('Preencha todos os campos obrigatórios', 'error');
    return;
  }

  if (editId) {
    const update = { ...dados };
    if (senha) update.senha = senha;
    const result = updateUsuario(editId, update);
    if (!result) {
      showToast('E-mail já em uso', 'error');
      return;
    }
    showToast('Usuário atualizado!', 'success');
  } else {
    if (!senha || senha.length < 6) {
      showToast('Senha deve ter no mínimo 6 caracteres', 'error');
      return;
    }
    const result = addUsuario({ ...dados, senha });
    if (!result) {
      showToast('E-mail já cadastrado', 'error');
      return;
    }
    showToast('Usuário cadastrado!', 'success');
  }

  closeModal('usuarioModal');
  document.getElementById('usuarioModal')?.remove();
  refreshUsuarios();
}

function bindUsuariosEvents() {
  document.getElementById('usuariosContainer')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const id = btn.dataset.id;

    if (btn.dataset.action === 'edit') {
      const usuario = getUsuarioById(id);
      if (usuario) openUsuarioModal(usuario);
    } else if (btn.dataset.action === 'delete') {
      if (confirm('Excluir este usuário?')) {
        if (!deleteUsuario(id)) {
          showToast('Não é possível excluir este usuário', 'error');
          return;
        }
        showToast('Usuário excluído', 'info');
        refreshUsuarios();
      }
    }
  });
}

function refreshUsuarios() {
  const container = document.getElementById('usuariosContainer');
  if (container) {
    container.innerHTML = renderUsuariosTable();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (!guardPage('usuarios')) return;

  const app = document.getElementById('app');
  app.innerHTML = renderLayout('usuarios', 'Usuários', renderUsuariosContent());
  initLayout();
  initUserTopbar();

  document.getElementById('btnAddUsuario').addEventListener('click', () => openUsuarioModal());
  bindUsuariosEvents();
  onStoreUpdate(refreshUsuarios);
});
