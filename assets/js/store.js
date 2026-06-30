const STORAGE_KEYS = {
  servicos: 'cleancar_servicos',
  fila: 'cleancar_fila',
  historico: 'cleancar_historico',
  usuarios: 'cleancar_usuarios',
  clientes: 'cleancar_clientes',
  veiculos: 'cleancar_veiculos',
  config: 'cleancar_config',
  session: 'cleancar_session',
  initialized: 'cleancar_initialized',
};

const STATUS_FLOW = ['aguardando', 'em_lavagem', 'pronto', 'entregue'];

const STATUS_LABELS = {
  aguardando: 'Aguardando',
  em_lavagem: 'Em lavagem',
  pronto: 'Pronto',
  entregue: 'Entregue',
};

const VEHICLE_TYPES = {
  carro: 'Carro',
  moto: 'Moto',
  suv: 'SUV',
};

const PAYMENT_METHODS = {
  dinheiro: 'Dinheiro',
  pix: 'PIX',
  cartao_debito: 'Cartão débito',
  cartao_credito: 'Cartão crédito',
};

const PERFIL_LABELS = {
  admin: 'Administrador',
  atendente: 'Atendente',
};

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function hashPassword(senha) {
  return btoa(unescape(encodeURIComponent(senha + ':cleancar_demo')));
}

function getDefaultConfig() {
  return {
    nomeEstabelecimento: 'CleanCar Lava-Rápido',
    telefone: '(11) 3456-7890',
    endereco: 'Av. Principal, 1234 — Centro',
    horarioFuncionamento: 'Seg–Sáb, 8h às 18h',
    numeroBoxes: 3,
  };
}

function getSeedData() {
  const servicos = [
    { id: 's1', nome: 'Lavagem Simples', preco: 35, duracao: 20 },
    { id: 's2', nome: 'Lavagem Completa', preco: 60, duracao: 40 },
    { id: 's3', nome: 'Enceramento', preco: 80, duracao: 50 },
    { id: 's4', nome: 'Limpeza de Motor', preco: 45, duracao: 30 },
    { id: 's5', nome: 'Combo SUV', preco: 95, duracao: 60 },
  ];

  const usuarios = [
    {
      id: 'u1',
      nome: 'Admin CleanCar',
      email: 'admin@cleancar.com',
      senha: hashPassword('admin123'),
      perfil: 'admin',
      criadoEm: new Date().toISOString(),
    },
    {
      id: 'u2',
      nome: 'Maria Atendente',
      email: 'atendente@cleancar.com',
      senha: hashPassword('atendente123'),
      perfil: 'atendente',
      criadoEm: new Date().toISOString(),
    },
  ];

  const clientes = [
    { id: 'c1', nome: 'João Silva', telefone: '(11) 98765-4321', email: 'joao@email.com', observacoes: 'Cliente VIP', criadoEm: new Date().toISOString() },
    { id: 'c2', nome: 'Ana Costa', telefone: '(11) 97654-3210', email: 'ana@email.com', observacoes: '', criadoEm: new Date().toISOString() },
    { id: 'c3', nome: 'Carlos Mendes', telefone: '(11) 96543-2109', email: '', observacoes: 'Prefere lavagem completa', criadoEm: new Date().toISOString() },
    { id: 'c4', nome: 'Fernanda Lima', telefone: '(11) 95432-1098', email: 'fernanda@email.com', observacoes: '', criadoEm: new Date().toISOString() },
    { id: 'c5', nome: 'Roberto Alves', telefone: '(11) 94321-0987', email: '', observacoes: 'Frota de motos', criadoEm: new Date().toISOString() },
    { id: 'c6', nome: 'Patricia Souza', telefone: '(11) 93210-9876', email: 'patricia@email.com', observacoes: '', criadoEm: new Date().toISOString() },
  ];

  const veiculos = [
    { id: 'v1', clienteId: 'c1', placa: 'ABC-1D23', tipoVeiculo: 'carro', modelo: 'Honda Civic' },
    { id: 'v2', clienteId: 'c2', placa: 'XYZ-9E87', tipoVeiculo: 'suv', modelo: 'Jeep Compass' },
    { id: 'v3', clienteId: 'c3', placa: 'DEF-5G67', tipoVeiculo: 'carro', modelo: 'Toyota Corolla' },
    { id: 'v4', clienteId: 'c4', placa: 'GHI-8J90', tipoVeiculo: 'carro', modelo: 'VW Gol' },
    { id: 'v5', clienteId: 'c5', placa: 'MOT-4K56', tipoVeiculo: 'moto', modelo: 'Honda CG 160' },
    { id: 'v6', clienteId: 'c5', placa: 'MOT-7H89', tipoVeiculo: 'moto', modelo: 'Yamaha Fazer' },
    { id: 'v7', clienteId: 'c6', placa: 'JKL-2M34', tipoVeiculo: 'suv', modelo: 'Hyundai Creta' },
  ];

  const now = new Date();
  const hoje = now.toISOString().split('T')[0];
  const ontem = new Date(now.getTime() - 86400000).toISOString().split('T')[0];

  const fila = [
    {
      id: 'f1',
      placa: 'ABC-1D23',
      tipoVeiculo: 'carro',
      servicoId: 's2',
      clienteId: 'c1',
      clienteNome: 'João Silva',
      observacao: '',
      status: 'em_lavagem',
      criadoEm: new Date(now.getTime() - 25 * 60000).toISOString(),
    },
    {
      id: 'f2',
      placa: 'XYZ-9E87',
      tipoVeiculo: 'suv',
      servicoId: 's5',
      clienteId: 'c2',
      clienteNome: 'Ana Costa',
      observacao: 'Cliente frequente',
      status: 'aguardando',
      criadoEm: new Date(now.getTime() - 10 * 60000).toISOString(),
    },
    {
      id: 'f3',
      placa: 'MOT-4K56',
      tipoVeiculo: 'moto',
      servicoId: 's1',
      clienteId: 'c5',
      clienteNome: 'Roberto Alves',
      observacao: '',
      status: 'pronto',
      criadoEm: new Date(now.getTime() - 45 * 60000).toISOString(),
    },
  ];

  const historico = [
    {
      id: 'h1',
      placa: 'DEF-5G67',
      tipoVeiculo: 'carro',
      servicoId: 's1',
      servicoNome: 'Lavagem Simples',
      preco: 35,
      clienteId: 'c3',
      clienteNome: 'Carlos Mendes',
      formaPagamento: 'pix',
      concluidoEm: new Date(now.getTime() - 90 * 60000).toISOString(),
      data: hoje,
    },
    {
      id: 'h2',
      placa: 'GHI-8J90',
      tipoVeiculo: 'carro',
      servicoId: 's3',
      servicoNome: 'Enceramento',
      preco: 80,
      clienteId: 'c4',
      clienteNome: 'Fernanda Lima',
      formaPagamento: 'cartao_credito',
      concluidoEm: new Date(now.getTime() - 120 * 60000).toISOString(),
      data: hoje,
    },
    {
      id: 'h3',
      placa: 'JKL-2M34',
      tipoVeiculo: 'suv',
      servicoId: 's5',
      servicoNome: 'Combo SUV',
      preco: 95,
      clienteId: 'c6',
      clienteNome: 'Patricia Souza',
      formaPagamento: 'dinheiro',
      concluidoEm: new Date(now.getTime() - 150 * 60000).toISOString(),
      data: hoje,
    },
    {
      id: 'h4',
      placa: 'PQR-3N45',
      tipoVeiculo: 'carro',
      servicoId: 's2',
      servicoNome: 'Lavagem Completa',
      preco: 60,
      clienteId: 'c1',
      clienteNome: 'João Silva',
      formaPagamento: 'pix',
      concluidoEm: new Date(now.getTime() - 86400000 - 120 * 60000).toISOString(),
      data: ontem,
    },
  ];

  return { servicos, fila, historico, usuarios, clientes, veiculos, config: getDefaultConfig() };
}

function load(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function save(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
  window.dispatchEvent(new CustomEvent('cleancar:update', { detail: { key } }));
}

function initStore() {
  const DATA_VERSION = 2;
  const version = localStorage.getItem('cleancar_data_version');
  if (!localStorage.getItem(STORAGE_KEYS.initialized) || version !== String(DATA_VERSION)) {
    const seed = getSeedData();
    save(STORAGE_KEYS.servicos, seed.servicos);
    save(STORAGE_KEYS.fila, seed.fila);
    save(STORAGE_KEYS.historico, seed.historico);
    save(STORAGE_KEYS.usuarios, seed.usuarios);
    save(STORAGE_KEYS.clientes, seed.clientes);
    save(STORAGE_KEYS.veiculos, seed.veiculos);
    save(STORAGE_KEYS.config, seed.config);
    localStorage.setItem(STORAGE_KEYS.initialized, 'true');
    localStorage.setItem('cleancar_data_version', String(DATA_VERSION));
  }
}

function resetDemo() {
  const seed = getSeedData();
  save(STORAGE_KEYS.servicos, seed.servicos);
  save(STORAGE_KEYS.fila, seed.fila);
  save(STORAGE_KEYS.historico, seed.historico);
  save(STORAGE_KEYS.usuarios, seed.usuarios);
  save(STORAGE_KEYS.clientes, seed.clientes);
  save(STORAGE_KEYS.veiculos, seed.veiculos);
  save(STORAGE_KEYS.config, seed.config);
  localStorage.removeItem(STORAGE_KEYS.session);
}

// --- Usuários ---

function getUsuarios() {
  return load(STORAGE_KEYS.usuarios) || [];
}

function getUsuarioById(id) {
  return getUsuarios().find((u) => u.id === id);
}

function getUsuarioByEmail(email) {
  return getUsuarios().find((u) => u.email.toLowerCase() === email.toLowerCase());
}

function addUsuario(usuario) {
  const usuarios = getUsuarios();
  if (getUsuarioByEmail(usuario.email)) return null;
  const novo = { id: generateId(), criadoEm: new Date().toISOString(), ...usuario, senha: hashPassword(usuario.senha) };
  usuarios.push(novo);
  save(STORAGE_KEYS.usuarios, usuarios);
  return novo;
}

function updateUsuario(id, dados) {
  const usuarios = getUsuarios();
  const idx = usuarios.findIndex((u) => u.id === id);
  if (idx === -1) return null;
  const update = { ...dados };
  if (update.senha) update.senha = hashPassword(update.senha);
  if (update.email && getUsuarios().some((u) => u.id !== id && u.email.toLowerCase() === update.email.toLowerCase())) return null;
  usuarios[idx] = { ...usuarios[idx], ...update };
  save(STORAGE_KEYS.usuarios, usuarios);
  return usuarios[idx];
}

function deleteUsuario(id) {
  const session = getSession();
  if (session && session.userId === id) return false;
  const usuarios = getUsuarios().filter((u) => u.id !== id);
  if (usuarios.length === 0) return false;
  save(STORAGE_KEYS.usuarios, usuarios);
  return true;
}

function authenticateUser(email, senha) {
  const usuario = getUsuarioByEmail(email);
  if (!usuario || usuario.senha !== hashPassword(senha)) return null;
  return usuario;
}

// --- Sessão ---

function getSession() {
  return load(STORAGE_KEYS.session);
}

function setSession(usuario) {
  const session = {
    userId: usuario.id,
    nome: usuario.nome,
    email: usuario.email,
    perfil: usuario.perfil,
    loginEm: new Date().toISOString(),
  };
  save(STORAGE_KEYS.session, session);
  return session;
}

function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.session);
}

// --- Config ---

function getConfig() {
  return load(STORAGE_KEYS.config) || getDefaultConfig();
}

function updateConfig(dados) {
  const config = { ...getConfig(), ...dados };
  save(STORAGE_KEYS.config, config);
  return config;
}

// --- Clientes ---

function getClientes() {
  return load(STORAGE_KEYS.clientes) || [];
}

function getClienteById(id) {
  return getClientes().find((c) => c.id === id);
}

function addCliente(cliente) {
  const clientes = getClientes();
  const novo = { id: generateId(), criadoEm: new Date().toISOString(), observacoes: '', email: '', ...cliente };
  clientes.push(novo);
  save(STORAGE_KEYS.clientes, clientes);
  return novo;
}

function updateCliente(id, dados) {
  const clientes = getClientes();
  const idx = clientes.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  clientes[idx] = { ...clientes[idx], ...dados };
  save(STORAGE_KEYS.clientes, clientes);
  return clientes[idx];
}

function deleteCliente(id) {
  const veiculos = getVeiculos().filter((v) => v.clienteId !== id);
  save(STORAGE_KEYS.veiculos, veiculos);
  const clientes = getClientes().filter((c) => c.id !== id);
  save(STORAGE_KEYS.clientes, clientes);
}

function searchClientes(termo) {
  const t = termo.toLowerCase().trim();
  if (!t) return getClientes();
  const veiculos = getVeiculos();
  return getClientes().filter((c) => {
    const matchCliente = c.nome.toLowerCase().includes(t) || c.telefone.includes(t) || (c.email && c.email.toLowerCase().includes(t));
    const matchVeiculo = veiculos.some((v) => v.clienteId === c.id && v.placa.toLowerCase().includes(t));
    return matchCliente || matchVeiculo;
  });
}

// --- Veículos ---

function getVeiculos() {
  return load(STORAGE_KEYS.veiculos) || [];
}

function getVeiculosByCliente(clienteId) {
  return getVeiculos().filter((v) => v.clienteId === clienteId);
}

function getVeiculoById(id) {
  return getVeiculos().find((v) => v.id === id);
}

function addVeiculo(veiculo) {
  const veiculos = getVeiculos();
  const placa = formatPlaca(veiculo.placa);
  if (veiculos.some((v) => v.placa === placa)) return null;
  const novo = { id: generateId(), modelo: '', ...veiculo, placa };
  veiculos.push(novo);
  save(STORAGE_KEYS.veiculos, veiculos);
  return novo;
}

function updateVeiculo(id, dados) {
  const veiculos = getVeiculos();
  const idx = veiculos.findIndex((v) => v.id === id);
  if (idx === -1) return null;
  const update = { ...dados };
  if (update.placa) {
    update.placa = formatPlaca(update.placa);
    if (veiculos.some((v) => v.id !== id && v.placa === update.placa)) return null;
  }
  veiculos[idx] = { ...veiculos[idx], ...update };
  save(STORAGE_KEYS.veiculos, veiculos);
  return veiculos[idx];
}

function deleteVeiculo(id) {
  const veiculos = getVeiculos().filter((v) => v.id !== id);
  save(STORAGE_KEYS.veiculos, veiculos);
}

function getHistoricoByCliente(clienteId) {
  return getHistorico().filter((h) => h.clienteId === clienteId);
}

// --- Serviços ---

function getServicos() {
  return load(STORAGE_KEYS.servicos) || [];
}

function getServicoById(id) {
  return getServicos().find((s) => s.id === id);
}

function isServicoInUse(id) {
  return getFila().some((f) => f.servicoId === id) || getHistorico().some((h) => h.servicoId === id);
}

function addServico(servico) {
  const servicos = getServicos();
  const novo = { id: generateId(), ...servico };
  servicos.push(novo);
  save(STORAGE_KEYS.servicos, servicos);
  return novo;
}

function updateServico(id, dados) {
  const servicos = getServicos();
  const idx = servicos.findIndex((s) => s.id === id);
  if (idx === -1) return null;
  servicos[idx] = { ...servicos[idx], ...dados };
  save(STORAGE_KEYS.servicos, servicos);
  return servicos[idx];
}

function deleteServico(id) {
  if (isServicoInUse(id)) return false;
  const servicos = getServicos().filter((s) => s.id !== id);
  save(STORAGE_KEYS.servicos, servicos);
  return true;
}

// --- Fila ---

function getFila() {
  return load(STORAGE_KEYS.fila) || [];
}

function getFilaAtiva() {
  return getFila().filter((f) => f.status !== 'entregue');
}

function addToFila(item) {
  const fila = getFila();
  const novo = {
    id: generateId(),
    status: 'aguardando',
    criadoEm: new Date().toISOString(),
    observacao: '',
    clienteId: '',
    clienteNome: '',
    ...item,
    placa: formatPlaca(item.placa),
  };
  fila.push(novo);
  save(STORAGE_KEYS.fila, fila);
  return novo;
}

function updateFilaItem(id, dados) {
  const fila = getFila();
  const idx = fila.findIndex((f) => f.id === id);
  if (idx === -1) return null;
  const update = { ...dados };
  if (update.placa) update.placa = formatPlaca(update.placa);
  fila[idx] = { ...fila[idx], ...update };
  save(STORAGE_KEYS.fila, fila);
  return fila[idx];
}

function advanceStatus(id, formaPagamento) {
  const fila = getFila();
  const item = fila.find((f) => f.id === id);
  if (!item) return null;

  const currentIdx = STATUS_FLOW.indexOf(item.status);
  if (currentIdx === -1 || currentIdx >= STATUS_FLOW.length - 1) return null;

  const nextStatus = STATUS_FLOW[currentIdx + 1];

  if (nextStatus === 'entregue') {
    if (!formaPagamento) return { needsPayment: true, item };
    const servico = getServicoById(item.servicoId);
    const hoje = new Date().toISOString().split('T')[0];
    addToHistorico({
      placa: item.placa,
      tipoVeiculo: item.tipoVeiculo,
      servicoId: item.servicoId,
      servicoNome: servico ? servico.nome : 'Serviço',
      preco: servico ? servico.preco : 0,
      clienteId: item.clienteId || '',
      clienteNome: item.clienteNome || '',
      formaPagamento,
      data: hoje,
    });
    const filaAtualizada = getFila().filter((f) => f.id !== id);
    save(STORAGE_KEYS.fila, filaAtualizada);
    return 'entregue';
  }

  updateFilaItem(id, { status: nextStatus });
  return nextStatus;
}

function removeFromFila(id) {
  const fila = getFila().filter((f) => f.id !== id);
  save(STORAGE_KEYS.fila, fila);
}

// --- Histórico ---

function getHistorico() {
  return load(STORAGE_KEYS.historico) || [];
}

function getHistoricoHoje() {
  const hoje = new Date().toISOString().split('T')[0];
  return getHistorico().filter((h) => h.data === hoje);
}

function getHistoricoPorPeriodo(inicio, fim) {
  return getHistorico().filter((h) => h.data >= inicio && h.data <= fim);
}

function addToHistorico(item) {
  const historico = getHistorico();
  const novo = {
    id: generateId(),
    concluidoEm: new Date().toISOString(),
    formaPagamento: 'dinheiro',
    clienteId: '',
    clienteNome: '',
    ...item,
  };
  historico.push(novo);
  save(STORAGE_KEYS.historico, historico);
  return novo;
}

function clearHistorico() {
  save(STORAGE_KEYS.historico, []);
}

function clearHistoricoHoje() {
  const hoje = new Date().toISOString().split('T')[0];
  const historico = getHistorico().filter((h) => h.data !== hoje);
  save(STORAGE_KEYS.historico, historico);
}

function deleteHistoricoItem(id) {
  const historico = getHistorico().filter((h) => h.id !== id);
  save(STORAGE_KEYS.historico, historico);
}

// --- Dashboard ---

function getDashboardStats() {
  const historicoHoje = getHistoricoHoje();
  const filaAtiva = getFilaAtiva();
  const filaAguardando = filaAtiva.filter((f) => f.status === 'aguardando');

  const faturamento = historicoHoje.reduce((sum, h) => sum + h.preco, 0);
  const carrosHoje = historicoHoje.length + filaAtiva.length;

  let tempoMedio = 0;
  if (historicoHoje.length > 0) {
    const servicos = getServicos();
    const totalDuracao = historicoHoje.reduce((sum, h) => {
      const s = servicos.find((sv) => sv.id === h.servicoId);
      return sum + (s ? s.duracao : 30);
    }, 0);
    tempoMedio = Math.round(totalDuracao / historicoHoje.length);
  } else if (filaAtiva.length > 0) {
    const servicos = getServicos();
    const totalDuracao = filaAtiva.reduce((sum, f) => {
      const s = servicos.find((sv) => sv.id === f.servicoId);
      return sum + (s ? s.duracao : 30);
    }, 0);
    tempoMedio = Math.round(totalDuracao / filaAtiva.length);
  }

  const servicoCounts = {};
  historicoHoje.forEach((h) => {
    servicoCounts[h.servicoNome] = (servicoCounts[h.servicoNome] || 0) + 1;
  });

  const topServicos = Object.entries(servicoCounts)
    .map(([nome, count]) => ({ nome, count }))
    .sort((a, b) => b.count - a.count);

  const pagamentos = {};
  historicoHoje.forEach((h) => {
    const metodo = h.formaPagamento || 'dinheiro';
    pagamentos[metodo] = (pagamentos[metodo] || 0) + h.preco;
  });

  const clientesAtivosHoje = new Set();
  historicoHoje.forEach((h) => { if (h.clienteId) clientesAtivosHoje.add(h.clienteId); });
  filaAtiva.forEach((f) => { if (f.clienteId) clientesAtivosHoje.add(f.clienteId); });

  const clienteVisitas = {};
  getHistorico().forEach((h) => {
    if (h.clienteId) clienteVisitas[h.clienteId] = { nome: h.clienteNome, count: (clienteVisitas[h.clienteId]?.count || 0) + 1 };
  });
  const topClientes = Object.entries(clienteVisitas)
    .map(([id, data]) => ({ id, nome: data.nome, count: data.count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return {
    carrosHoje,
    faturamento,
    naFila: filaAguardando.length,
    tempoMedio,
    topServicos,
    filaAtiva: filaAtiva.length,
    pagamentos,
    clientesCadastrados: getClientes().length,
    clientesAtivosHoje: clientesAtivosHoje.size,
    topClientes,
  };
}

// --- Utilitários ---

function validatePlaca(placa) {
  const p = placa.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
  const antigo = /^[A-Z]{3}[0-9]{4}$/;
  const mercosul = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/;
  return antigo.test(p) || mercosul.test(p);
}

function formatPlaca(placa) {
  const p = placa.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
  if (p.length === 7) {
    return `${p.slice(0, 3)}-${p.slice(3)}`;
  }
  return p.toUpperCase();
}

function formatCurrency(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function formatTime(isoString) {
  const date = new Date(isoString);
  return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

function formatDate(dateStr) {
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}

function onStoreUpdate(callback) {
  window.addEventListener('cleancar:update', callback);
  return () => window.removeEventListener('cleancar:update', callback);
}

initStore();
