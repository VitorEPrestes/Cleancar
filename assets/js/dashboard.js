function renderDashboardContent() {

  const stats = getDashboardStats();



  const statsHtml = `

    <div class="stats-grid">

      <div class="stat-card">

        <div class="stat-icon blue">${getIcon('car')}</div>

        <div class="stat-info">

          <h3>Carros hoje</h3>

          <div class="stat-value">${stats.carrosHoje}</div>

        </div>

      </div>

      <div class="stat-card">

        <div class="stat-icon green">${getIcon('money')}</div>

        <div class="stat-info">

          <h3>Faturamento do dia</h3>

          <div class="stat-value">${formatCurrency(stats.faturamento)}</div>

        </div>

      </div>

      <div class="stat-card">

        <div class="stat-icon teal">${getIcon('queue')}</div>

        <div class="stat-info">

          <h3>Na fila agora</h3>

          <div class="stat-value">${stats.naFila}</div>

        </div>

      </div>

      <div class="stat-card">

        <div class="stat-icon orange">${getIcon('clock')}</div>

        <div class="stat-info">

          <h3>Tempo médio</h3>

          <div class="stat-value">${stats.tempoMedio} min</div>

        </div>

      </div>

      <div class="stat-card">

        <div class="stat-icon blue">${getIcon('clientes')}</div>

        <div class="stat-info">

          <h3>Clientes cadastrados</h3>

          <div class="stat-value">${stats.clientesCadastrados}</div>

        </div>

      </div>

      <div class="stat-card">

        <div class="stat-icon teal">${getIcon('clientes')}</div>

        <div class="stat-info">

          <h3>Clientes ativos hoje</h3>

          <div class="stat-value">${stats.clientesAtivosHoje}</div>

        </div>

      </div>

    </div>`;



  const maxCount = stats.topServicos.length > 0 ? Math.max(...stats.topServicos.map((s) => s.count)) : 1;



  const chartHtml = stats.topServicos.length > 0

    ? stats.topServicos.map((s) => {

        const pct = Math.round((s.count / maxCount) * 100);

        return `

          <div class="chart-bar-row">

            <span class="chart-bar-label" title="${s.nome}">${s.nome}</span>

            <div class="chart-bar-track">

              <div class="chart-bar-fill" style="width: ${pct}%"><span>${s.count}</span></div>

            </div>

          </div>`;

      }).join('')

    : '<p class="text-muted">Nenhum serviço concluído hoje ainda.</p>';



  const pagamentos = Object.entries(stats.pagamentos || {});

  const caixaHtml = pagamentos.length > 0

    ? pagamentos.map(([metodo, valor]) => `

        <div class="caixa-row">

          <span>${PAYMENT_METHODS[metodo] || metodo}</span>

          <strong>${formatCurrency(valor)}</strong>

        </div>`).join('')

    : '<p class="text-muted">Nenhum pagamento registrado hoje.</p>';



  const topClientesHtml = stats.topClientes.length > 0

    ? stats.topClientes.map((c) => `

        <div class="caixa-row">

          <span>${c.nome}</span>

          <strong>${c.count} visita(s)</strong>

        </div>`).join('')

    : '<p class="text-muted">Sem dados de clientes ainda.</p>';



  const filaAtiva = getFilaAtiva().slice(0, 5);

  const servicos = getServicos();



  const filaPreview = filaAtiva.length > 0

    ? filaAtiva.map((item) => {

        const servico = servicos.find((s) => s.id === item.servicoId);

        return `

          <div class="queue-item">

            <div class="queue-item-info">

              <div class="queue-item-placa">${formatPlaca(item.placa)}</div>

              <div class="queue-item-meta">

                ${item.clienteNome ? item.clienteNome + ' · ' : ''}

                ${servico ? servico.nome : '—'} · ${VEHICLE_TYPES[item.tipoVeiculo] || item.tipoVeiculo}

              </div>

            </div>

            <span class="badge badge-${item.status}">${STATUS_LABELS[item.status]}</span>

          </div>`;

      }).join('')

    : `<div class="empty-state">

        ${getIcon('empty')}

        <h4>Fila vazia</h4>

        <p>Adicione um veículo para começar</p>

      </div>`;



  return `

    ${statsHtml}

    <div class="grid-2">

      <div class="card">

        <div class="card-header"><h3>Serviços mais vendidos</h3></div>

        <div class="card-body"><div class="chart-bars">${chartHtml}</div></div>

      </div>

      <div class="card">

        <div class="card-header">

          <h3>Fila atual</h3>

          <a href="fila.html" class="btn btn-secondary btn-sm">Ver tudo</a>

        </div>

        <div class="card-body"><div class="queue-list">${filaPreview}</div></div>

      </div>

    </div>

    <div class="grid-2">

      <div class="card">

        <div class="card-header"><h3>Caixa do dia</h3></div>

        <div class="card-body">${caixaHtml}</div>

      </div>

      <div class="card">

        <div class="card-header">

          <h3>Top clientes</h3>

          <a href="clientes.html" class="btn btn-secondary btn-sm">Ver clientes</a>

        </div>

        <div class="card-body">${topClientesHtml}</div>

      </div>

    </div>`;

}



function refreshDashboard() {

  const pageContent = document.querySelector('.page-content');

  if (!pageContent) return;

  pageContent.innerHTML = renderDashboardContent();

}



document.addEventListener('DOMContentLoaded', () => {

  if (!guardPage('dashboard')) return;



  const app = document.getElementById('app');

  app.innerHTML = renderLayout('dashboard', 'Dashboard', renderDashboardContent());

  initLayout();

  initUserTopbar();



  document.getElementById('topbarActions').insertAdjacentHTML(

    'afterbegin',

    `<a href="fila.html" class="btn btn-primary">${getIcon('plus')} Adicionar à fila</a>`

  );



  onStoreUpdate(refreshDashboard);

});


