function renderLoginPage() {
  const config = getConfig();
  const params = new URLSearchParams(window.location.search);
  const returnUrl = params.get('return') || 'index.html';

  return `
    <div class="login-page">
      <div class="login-card">
        <div class="login-header">
          ${getIcon('logo')}
          <h1>${CONFIG.appName}</h1>
          <p>${config.nomeEstabelecimento}</p>
        </div>
        <form id="loginForm">
          <input type="hidden" id="returnUrl" value="${returnUrl}">
          <div class="form-group">
            <label for="loginEmail">E-mail</label>
            <input type="email" id="loginEmail" class="form-control" placeholder="seu@email.com" required autocomplete="username">
          </div>
          <div class="form-group">
            <label for="loginSenha">Senha</label>
            <input type="password" id="loginSenha" class="form-control" placeholder="••••••••" required autocomplete="current-password">
          </div>
          <button type="submit" class="btn btn-primary btn-block">Entrar</button>
        </form>
        <div class="login-demo-hint">
          <p><strong>Demo:</strong></p>
          <p>Admin: admin@cleancar.com / admin123</p>
          <p>Atendente: atendente@cleancar.com / atendente123</p>
        </div>
      </div>
    </div>
    <div class="toast-container" id="toastContainer"></div>`;
}

document.addEventListener('DOMContentLoaded', () => {
  if (getSession()) {
    const params = new URLSearchParams(window.location.search);
    window.location.href = params.get('return') || 'index.html';
    return;
  }

  document.getElementById('app').innerHTML = renderLoginPage();

  document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const senha = document.getElementById('loginSenha').value;
    const returnUrl = document.getElementById('returnUrl').value;

    const usuario = authenticateUser(email, senha);
    if (!usuario) {
      showToast('E-mail ou senha incorretos', 'error');
      return;
    }

    setSession(usuario);
    showToast(`Bem-vindo, ${usuario.nome}!`, 'success');
    setTimeout(() => { window.location.href = returnUrl; }, 400);
  });
});
