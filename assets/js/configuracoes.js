function renderConfigContent() {
  const config = getConfig();

  return `
    <div class="card" style="max-width: 640px;">
      <div class="card-header"><h3>Dados do estabelecimento</h3></div>
      <div class="card-body">
        <form id="configForm">
          <div class="form-group">
            <label for="configNome">Nome do lava-rápido</label>
            <input type="text" id="configNome" class="form-control" value="${config.nomeEstabelecimento}" required>
          </div>
          <div class="form-group">
            <label for="configTelefone">Telefone</label>
            <input type="tel" id="configTelefone" class="form-control" value="${config.telefone}" required>
          </div>
          <div class="form-group">
            <label for="configEndereco">Endereço</label>
            <input type="text" id="configEndereco" class="form-control" value="${config.endereco}" required>
          </div>
          <div class="form-group">
            <label for="configHorario">Horário de funcionamento</label>
            <input type="text" id="configHorario" class="form-control" value="${config.horarioFuncionamento}" required>
          </div>
          <div class="form-group">
            <label for="configBoxes">Número de boxes/lavadores</label>
            <input type="number" id="configBoxes" class="form-control" value="${config.numeroBoxes}" min="1" max="20" required>
          </div>
          <button type="submit" class="btn btn-primary">Salvar configurações</button>
        </form>
      </div>
    </div>`;
}

document.addEventListener('DOMContentLoaded', () => {
  if (!guardPage('configuracoes')) return;

  const app = document.getElementById('app');
  app.innerHTML = renderLayout('configuracoes', 'Configurações', renderConfigContent());
  initLayout();
  initUserTopbar();

  document.getElementById('configForm').addEventListener('submit', (e) => {
    e.preventDefault();
    updateConfig({
      nomeEstabelecimento: document.getElementById('configNome').value.trim(),
      telefone: document.getElementById('configTelefone').value.trim(),
      endereco: document.getElementById('configEndereco').value.trim(),
      horarioFuncionamento: document.getElementById('configHorario').value.trim(),
      numeroBoxes: parseInt(document.getElementById('configBoxes').value, 10),
    });
    showToast('Configurações salvas!', 'success');
  });
});
