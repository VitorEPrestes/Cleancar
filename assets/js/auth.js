const PERMISSIONS = {
  admin: ['dashboard', 'fila', 'clientes', 'servicos', 'servicos_edit', 'historico', 'usuarios', 'configuracoes'],
  atendente: ['dashboard', 'fila', 'clientes', 'servicos', 'historico'],
};

function requireAuth() {
  const session = getSession();
  if (!session) {
    const returnUrl = encodeURIComponent(window.location.pathname.split('/').pop() || 'index.html');
    window.location.href = `login.html?return=${returnUrl}`;
    return null;
  }
  return session;
}

function requireAdmin() {
  const session = requireAuth();
  if (!session) return null;
  if (session.perfil !== 'admin') {
    showToast('Acesso restrito a administradores', 'error');
    window.location.href = 'index.html';
    return null;
  }
  return session;
}

function hasPermission(permission) {
  const session = getSession();
  if (!session) return false;
  return (PERMISSIONS[session.perfil] || []).includes(permission);
}

function renderUserTopbar() {
  const session = getSession();
  if (!session) return '';
  return `
    <div class="user-menu">
      <span class="user-info">
        <strong>${session.nome}</strong>
        <small>${PERFIL_LABELS[session.perfil] || session.perfil}</small>
      </span>
      <button class="btn btn-secondary btn-sm" id="btnLogout">Sair</button>
    </div>`;
}

function initUserTopbar() {
  const actions = document.getElementById('topbarActions');
  if (!actions) return;

  const existing = actions.querySelector('.user-menu');
  if (!existing) {
    actions.insertAdjacentHTML('beforeend', renderUserTopbar());
  }

  document.getElementById('btnLogout')?.addEventListener('click', () => {
    clearSession();
    window.location.href = 'login.html';
  });
}

function getVisibleNavItems() {
  const session = getSession();
  if (!session) return [];
  const perms = PERMISSIONS[session.perfil] || [];
  return NAV_ITEMS.filter((item) => perms.includes(item.page));
}

function guardPage(page) {
  const session = requireAuth();
  if (!session) return false;

  const adminOnly = ['usuarios', 'configuracoes'];
  if (adminOnly.includes(page) && session.perfil !== 'admin') {
    showToast('Acesso restrito a administradores', 'error');
    window.location.href = 'index.html';
    return false;
  }

  const perms = PERMISSIONS[session.perfil] || [];
  if (!perms.includes(page)) {
    window.location.href = 'index.html';
    return false;
  }
  return session;
}
