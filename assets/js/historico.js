let periodoFiltro = 'hoje';

let dataInicio = '';

let dataFim = '';



function getDateRange() {

  const now = new Date();

  const hoje = now.toISOString().split('T')[0];



  if (periodoFiltro === 'hoje') return { inicio: hoje, fim: hoje };

  if (periodoFiltro === 'ontem') {

    const ontem = new Date(now.getTime() - 86400000).toISOString().split('T')[0];

    return { inicio: ontem, fim: ontem };

  }

  if (periodoFiltro === '7dias') {

    const inicio = new Date(now.getTime() - 6 * 86400000).toISOString().split('T')[0];

    return { inicio, fim: hoje };

  }

  if (periodoFiltro === 'custom' && dataInicio && dataFim) {

    return { inicio: dataInicio, fim: dataFim };

  }

  return { inicio: hoje, fim: hoje };

}



function getFilteredHistorico() {

  const { inicio, fim } = getDateRange();

  return getHistoricoPorPeriodo(inicio, fim).sort((a, b) => new Date(b.concluidoEm) - new Date(a.concluidoEm));

}



function renderPeriodStats(historico) {

  const total = historico.reduce((sum, h) => sum + h.preco, 0);

  const ticketMedio = historico.length > 0 ? total / historico.length : 0;



  const servicoCounts = {};

  historico.forEach((h) => {

    servicoCounts[h.servicoNome] = (servicoCounts[h.servicoNome] || 0) + 1;

  });

  const topServico = Object.entries(servicoCounts).sort((a, b) => b[1] - a[1])[0];



  return `

    <div class="stats-grid stats-grid-3">

      <div class="stat-card compact">

        <div class="stat-info"><h3>Atendimentos</h3><div class="stat-value">${historico.length}</div></div>

      </div>

      <div class="stat-card compact">

        <div class="stat-info"><h3>Faturamento</h3><div class="stat-value">${formatCurrency(total)}</div></div>

      </div>

      <div class="stat-card compact">

        <div class="stat-info"><h3>Ticket médio</h3><div class="stat-value">${formatCurrency(ticketMedio)}</div></div>

      </div>

    </div>

    ${topServico ? `<p class="text-muted" style="margin-bottom:1rem;">Serviço mais vendido: <strong>${topServico[0]}</strong> (${topServico[1]}x)</p>` : ''}`;

}



function renderHistoricoContent() {

  const historico = getFilteredHistorico();

  const { inicio, fim } = getDateRange();



  const rows = historico.length > 0

    ? historico.map((h) => `

        <tr>

          <td>${formatDate(h.data)} ${formatTime(h.concluidoEm)}</td>

          <td>${h.clienteNome || '—'}</td>

          <td><strong>${formatPlaca(h.placa)}</strong></td>

          <td>${VEHICLE_TYPES[h.tipoVeiculo] || h.tipoVeiculo}</td>

          <td>${h.servicoNome}</td>

          <td>${PAYMENT_METHODS[h.formaPagamento] || h.formaPagamento || '—'}</td>

          <td>${formatCurrency(h.preco)}</td>

        </tr>`).join('')

    : '';



  const tableContent = historico.length > 0

    ? `<div class="table-wrapper"><table>

        <thead><tr>

          <th>Data/Hora</th><th>Cliente</th><th>Placa</th><th>Veículo</th><th>Serviço</th><th>Pagamento</th><th>Valor</th>

        </tr></thead>

        <tbody>${rows}</tbody>

      </table></div>`

    : `<div class="empty-state">${getIcon('empty')}<h4>Nenhum atendimento no período</h4><p>Finalize atendimentos na fila para ver o histórico</p></div>`;



  return `

    <div class="filter-bar">

      <div class="filter-tabs">

        <button class="filter-tab ${periodoFiltro === 'hoje' ? 'active' : ''}" data-period="hoje">Hoje</button>

        <button class="filter-tab ${periodoFiltro === 'ontem' ? 'active' : ''}" data-period="ontem">Ontem</button>

        <button class="filter-tab ${periodoFiltro === '7dias' ? 'active' : ''}" data-period="7dias">7 dias</button>

        <button class="filter-tab ${periodoFiltro === 'custom' ? 'active' : ''}" data-period="custom">Personalizado</button>

      </div>

      <div class="filter-custom ${periodoFiltro === 'custom' ? 'visible' : ''}" id="customDateFilter">

        <input type="date" id="dataInicio" class="form-control" value="${dataInicio}">

        <span>até</span>

        <input type="date" id="dataFim" class="form-control" value="${dataFim}">

        <button class="btn btn-secondary btn-sm" id="btnApplyDates">Aplicar</button>

      </div>

      <div class="filter-actions">

        <button class="btn btn-secondary btn-sm" id="btnExportCSV">${getIcon('download')} Exportar CSV</button>

      </div>

    </div>



    ${renderPeriodStats(historico)}



    <div class="card">

      <div class="card-header">

        <h3>Atendimentos (${formatDate(inicio)}${inicio !== fim ? ' — ' + formatDate(fim) : ''})</h3>

        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">

          <button class="btn btn-secondary btn-sm" id="btnLimparHistorico">Limpar histórico de hoje</button>

          <button class="btn btn-danger btn-sm" id="btnResetDemo">Restaurar demo</button>

        </div>

      </div>

      <div class="card-body" id="historicoContainer">${tableContent}</div>

    </div>`;

}



function exportHistoricoCSV() {

  const historico = getFilteredHistorico();

  const config = getConfig();

  const { inicio, fim } = getDateRange();



  const headers = ['Data', 'Hora', 'Cliente', 'Placa', 'Veículo', 'Serviço', 'Pagamento', 'Valor'];

  const rows = historico.map((h) => [

    formatDate(h.data),

    formatTime(h.concluidoEm),

    h.clienteNome || '',

    formatPlaca(h.placa),

    VEHICLE_TYPES[h.tipoVeiculo] || h.tipoVeiculo,

    h.servicoNome,

    PAYMENT_METHODS[h.formaPagamento] || h.formaPagamento || '',

    h.preco.toFixed(2),

  ]);



  exportCSV(`${config.nomeEstabelecimento.replace(/\s+/g, '_')}_${inicio}_${fim}.csv`, headers, rows);

  showToast('Relatório exportado!', 'success');

}



function refreshHistorico() {

  const pageContent = document.querySelector('.page-content');

  pageContent.innerHTML = renderHistoricoContent();

  bindHistoricoEvents();

}



function bindHistoricoEvents() {

  document.querySelectorAll('.filter-tab').forEach((tab) => {

    tab.addEventListener('click', () => {

      periodoFiltro = tab.dataset.period;

      refreshHistorico();

    });

  });



  document.getElementById('btnApplyDates')?.addEventListener('click', () => {

    dataInicio = document.getElementById('dataInicio').value;

    dataFim = document.getElementById('dataFim').value;

    if (!dataInicio || !dataFim) {

      showToast('Selecione as datas', 'error');

      return;

    }

    periodoFiltro = 'custom';

    refreshHistorico();

  });



  document.getElementById('btnExportCSV')?.addEventListener('click', exportHistoricoCSV);



  document.getElementById('btnLimparHistorico')?.addEventListener('click', () => {

    if (confirm('Limpar todo o histórico de hoje?')) {

      clearHistoricoHoje();

      showToast('Histórico de hoje limpo', 'info');

      refreshHistorico();

    }

  });



  document.getElementById('btnResetDemo')?.addEventListener('click', () => {

    if (confirm('Restaurar todos os dados de exemplo? Isso apagará suas alterações e encerrará a sessão.')) {

      resetDemo();

      showToast('Demo restaurada com sucesso!', 'success');

      setTimeout(() => { window.location.href = 'login.html'; }, 500);

    }

  });

}



document.addEventListener('DOMContentLoaded', () => {

  if (!guardPage('historico')) return;



  const app = document.getElementById('app');

  app.innerHTML = renderLayout('historico', 'Relatórios', renderHistoricoContent());

  initLayout();

  initUserTopbar();

  bindHistoricoEvents();

  onStoreUpdate(refreshHistorico);

});


