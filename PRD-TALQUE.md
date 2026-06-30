# PRD — Talque

**Produto:** Talque — Sistema de gestão para escolas de idiomas  
**Versão do documento:** 1.0  
**Data:** 14/06/2026  
**Tipo:** Demo estática (HTML, CSS, JavaScript + localStorage)  
**Status:** Planejamento

---

## 1. Visão do produto

### 1.1 Resumo

O **Talque** é um sistema demonstrativo de gestão para escolas de idiomas. O objetivo é apresentar a clientes potenciais (donos de escolas, coordenadores e franquias locais) como seria um sistema sob medida para o dia a dia da instituição — sem exigir instalação, servidor ou cadastro externo.

A demo abre com duplo clique no navegador, funciona offline após o primeiro carregamento (exceto fontes externas) e persiste dados no `localStorage`, no mesmo modelo do CleanCar.

### 1.2 Problema

Escolas de idiomas costumam gerenciar operações com planilhas, WhatsApp e cadernos:

- Turmas e horários desorganizados
- Falta de visão sobre alunos ativos, inadimplentes e evasão
- Reposições e faltas difíceis de rastrear
- Professores sem painel claro da agenda
- Coordenação sem dashboard do negócio

### 1.3 Proposta de valor

| Para quem | Valor |
|-----------|-------|
| **Dono da escola** | Visão de faturamento, turmas lotadas e inadimplência |
| **Coordenador** | Controle de turmas, níveis, professores e reposições |
| **Atendente / secretaria** | Cadastro de alunos, matrículas e agenda do dia |
| **Professor** | Aulas do dia, chamada e registro de conteúdo ministrado |
| **Você (vendedor)** | Demo convincente, portátil e personalizável por escola |

### 1.4 Tagline sugerida

> **Talque** — A gestão da sua escola de idiomas, fluente e simples.

---

## 2. Objetivos

### 2.1 Objetivos de negócio

- Servir como **material de venda** em reuniões com escolas de idiomas
- Demonstrar domínio em sistemas de educação / serviços recorrentes
- Ser reutilizável como base para projetos reais (backend, app, integrações)
- Transmitir profissionalismo com UX moderna e fluxos realistas

### 2.2 Objetivos da demo (v1)

- [ ] Abrir direto no navegador, sem terminal ou servidor
- [ ] Login com perfis distintos (admin, coordenador, atendente, professor)
- [ ] CRUD de alunos, professores, turmas e idiomas/níveis
- [ ] Agenda semanal com aulas do dia
- [ ] Chamada (presença/falta) e fluxo de reposição
- [ ] Dashboard com métricas do mês
- [ ] Relatórios exportáveis (CSV)
- [ ] Dados seed realistas + botão "Restaurar demo"

### 2.3 Não-objetivos (v1)

- Backend, API ou banco de dados real
- Pagamentos online ou emissão de boleto
- Videoaulas ou LMS completo
- App mobile nativo
- Integração com WhatsApp, e-mail ou Zoom
- Multi-unidade / franquias

---

## 3. Público-alvo e personas

### 3.1 Cliente ideal

Escolas de idiomas de **pequeno e médio porte** (1–8 salas, 50–500 alunos), presenciais ou híbridas, que vendem mensalidade por turma ou pacote de horas.

### 3.2 Personas

#### Paula — Dona da escola (Admin)
- Quer saber quantos alunos ativos existem e quanto entrou no mês
- Precisa ver turmas com vagas e professores sobrecarregados
- Decisora de compra do sistema real

#### Carlos — Coordenador pedagógico
- Monta turmas por nível (A1, A2, B1…)
- Acompanha faltas, reposições e evasão
- Troca professor em caso de ausência

#### Juliana — Atendente / secretaria (Atendente)
- Matricula alunos, cadastra responsáveis
- Consulta agenda e informa horários
- Registra pagamentos manualmente na demo

#### Ricardo — Professor
- Vê apenas suas aulas do dia/semana
- Faz chamada e registra conteúdo da aula
- Solicita ou confirma reposições

---

## 4. Escopo funcional

### 4.1 Módulos

```mermaid
flowchart TB
  Login[login.html] -->|sessao| App[Paginas protegidas]
  App --> Dashboard
  App --> Alunos[alunos.html]
  App --> Turmas[turmas.html]
  App --> Agenda[agenda.html]
  App --> Professores[professores.html]
  App --> Relatorios[relatorios.html]
  App --> Usuarios[usuarios.html]
  App --> Config[configuracoes.html]

  subgraph store [localStorage]
    AlunosStore[talque_alunos]
    TurmasStore[talque_turmas]
    AulasStore[talque_aulas]
    PresencasStore[talque_presencas]
    ProfessoresStore[talque_professores]
    UsuariosStore[talque_usuarios]
    ConfigStore[talque_config]
  end

  App --> store
```

### 4.2 Mapa de telas

| Tela | Arquivo | Perfis | Descrição |
|------|---------|--------|-----------|
| Login | `login.html` | Todos | Autenticação e credenciais demo |
| Dashboard | `index.html` | Todos* | Métricas, gráficos e resumo do dia |
| Alunos | `alunos.html` | Admin, Coordenador, Atendente | CRUD alunos, matrícula, histórico |
| Turmas | `turmas.html` | Admin, Coordenador | CRUD turmas, níveis, vagas, alunos vinculados |
| Agenda | `agenda.html` | Todos* | Calendário semanal / aulas do dia, chamada |
| Professores | `professores.html` | Admin, Coordenador | CRUD professores, idiomas, disponibilidade |
| Relatórios | `relatorios.html` | Admin, Coordenador | Faturamento, presença, evasão, CSV |
| Usuários | `usuarios.html` | Admin | CRUD usuários do sistema |
| Configurações | `configuracoes.html` | Admin | Nome da escola, idiomas ofertados, horários |

\* Professor vê dashboard e agenda **filtrados** apenas com seus dados.

---

## 5. Requisitos funcionais detalhados

### 5.1 Autenticação e permissões

| ID | Requisito | Prioridade |
|----|-----------|------------|
| AUTH-01 | Tela de login com e-mail e senha | Alta |
| AUTH-02 | Sessão persistida em `localStorage` (`talque_session`) | Alta |
| AUTH-03 | Redirecionamento para login se não autenticado | Alta |
| AUTH-04 | Perfis: `admin`, `coordenador`, `atendente`, `professor` | Alta |
| AUTH-05 | Menu lateral dinâmico conforme perfil | Alta |
| AUTH-06 | Topbar com nome do usuário e botão Sair | Média |
| AUTH-07 | Seed com 4 usuários demo (um por perfil) | Alta |

**Matriz de permissões:**

| Módulo | Admin | Coordenador | Atendente | Professor |
|--------|-------|-------------|-----------|-----------|
| Dashboard (completo) | Sim | Sim | Parcial | Parcial (só suas aulas) |
| Alunos | CRUD | CRUD | CRUD | — |
| Turmas | CRUD | CRUD | Leitura | Leitura (suas turmas) |
| Agenda | Total | Total | Leitura + chamada | Suas aulas + chamada |
| Professores | CRUD | CRUD | Leitura | — |
| Relatórios | Sim | Sim | — | — |
| Usuários | Sim | — | — | — |
| Configurações | Sim | — | — | — |

### 5.2 Dashboard

| ID | Requisito | Prioridade |
|----|-----------|------------|
| DASH-01 | Card: alunos ativos | Alta |
| DASH-02 | Card: turmas em andamento | Alta |
| DASH-03 | Card: aulas hoje | Alta |
| DASH-04 | Card: faturamento do mês (simulado) | Alta |
| DASH-05 | Card: taxa de presença do mês | Média |
| DASH-06 | Gráfico: alunos por idioma | Média |
| DASH-07 | Lista: próximas aulas do dia | Alta |
| DASH-08 | Lista: alunos com 3+ faltas (alerta evasão) | Média |
| DASH-09 | Atualização em tempo real via evento `talque:update` | Média |

### 5.3 Alunos

| ID | Requisito | Prioridade |
|----|-----------|------------|
| ALU-01 | CRUD de aluno: nome, telefone, e-mail, data nascimento | Alta |
| ALU-02 | Campos: idioma de interesse, nível atual, status (`ativo`, `inativo`, `trancado`) | Alta |
| ALU-03 | Vincular aluno a uma ou mais turmas | Alta |
| ALU-04 | Busca por nome, telefone ou turma | Alta |
| ALU-05 | Detalhe: histórico de presenças e faltas | Média |
| ALU-06 | Detalhe: mensalidades pagas / pendentes (simulado) | Média |
| ALU-07 | Modal de matrícula rápida (aluno + turma em um fluxo) | Média |
| ALU-08 | Validação de e-mail e telefone básica | Baixa |

**Entidade `Aluno`:**

```
id, nome, telefone, email, dataNascimento,
idiomaPrincipal, nivelAtual, status,
turmaIds[], observacoes, criadoEm
```

### 5.4 Turmas

| ID | Requisito | Prioridade |
|----|-----------|------------|
| TUR-01 | CRUD de turma: nome, idioma, nível, professor, sala | Alta |
| TUR-02 | Dias da semana e horário (ex: Seg/Qua 19h–20h30) | Alta |
| TUR-03 | Capacidade máxima e vagas disponíveis | Alta |
| TUR-04 | Status: `planejada`, `em_andamento`, `concluida` | Alta |
| TUR-05 | Lista de alunos matriculados na turma | Alta |
| TUR-06 | Impedir matrícula acima da capacidade | Média |
| TUR-07 | Badge visual por idioma (cores distintas) | Baixa |

**Entidade `Turma`:**

```
id, nome, idioma, nivel, professorId, professorNome,
sala, diasSemana[], horaInicio, horaFim,
capacidade, alunoIds[], status, criadoEm
```

**Idiomas seed:** Inglês, Espanhol, Francês, Alemão  
**Níveis seed:** A1, A2, B1, B2, C1, C2 (CEFR)

### 5.5 Agenda e aulas

| ID | Requisito | Prioridade |
|----|-----------|------------|
| AGD-01 | Visão "Hoje" com aulas ordenadas por horário | Alta |
| AGD-02 | Visão semanal (grade Seg–Dom) | Média |
| AGD-03 | Cada aula exibe: turma, professor, sala, horário, qtd alunos | Alta |
| AGD-04 | Chamada: marcar presente / falta / justificada por aluno | Alta |
| AGD-05 | Registrar conteúdo ministrado (campo texto) | Média |
| AGD-06 | Ao registrar falta, opção "Agendar reposição" | Alta |
| AGD-07 | Status da aula: `agendada`, `realizada`, `cancelada` | Alta |
| AGD-08 | Professor vê somente suas aulas | Alta |

**Entidade `Aula`:**

```
id, turmaId, turmaNome, professorId, data, horaInicio, horaFim,
sala, status, conteudoMinistrado, criadoEm
```

**Entidade `Presenca`:**

```
id, aulaId, alunoId, alunoNome, status (presente|falta|justificada),
reposicaoId?, registradoEm
```

**Entidade `Reposicao`:**

```
id, alunoId, turmaOrigemId, dataSolicitada, dataAgendada,
status (pendente|agendada|realizada), observacao, criadoEm
```

### 5.6 Professores

| ID | Requisito | Prioridade |
|----|-----------|------------|
| PROF-01 | CRUD: nome, telefone, e-mail, idiomas que leciona | Alta |
| PROF-02 | Status: `ativo`, `inativo` | Alta |
| PROF-03 | Lista de turmas vinculadas | Alta |
| PROF-04 | Carga horária semanal (calculada) | Média |
| PROF-05 | Impedir exclusão se professor tem turmas ativas | Média |

**Entidade `Professor`:**

```
id, nome, telefone, email, idiomas[], status, criadoEm
```

### 5.7 Relatórios

| ID | Requisito | Prioridade |
|----|-----------|------------|
| REL-01 | Filtro por período: mês atual, mês anterior, trimestre, customizado | Alta |
| REL-02 | Faturamento simulado por mês (mensalidades) | Alta |
| REL-03 | Taxa de presença por turma | Média |
| REL-04 | Alunos com maior número de faltas | Média |
| REL-05 | Turmas com mais vagas (oportunidade de venda) | Média |
| REL-06 | Exportar CSV do período | Alta |
| REL-07 | Botão "Limpar dados do período" (somente mês atual) | Baixa |
| REL-08 | Botão "Restaurar demo" | Alta |

### 5.8 Usuários e configurações

| ID | Requisito | Prioridade |
|----|-----------|------------|
| USR-01 | CRUD usuários (admin only) | Alta |
| USR-02 | Campos: nome, e-mail, senha, perfil | Alta |
| CFG-01 | Nome da escola, telefone, endereço | Alta |
| CFG-02 | Idiomas ofertados (lista editável) | Média |
| CFG-03 | Horário de funcionamento | Média |
| CFG-04 | Número de salas | Média |
| CFG-05 | Valores refletidos no login e sidebar | Média |

---

## 6. Fluxos principais

### 6.1 Fluxo demo para apresentação (15 min)

```mermaid
sequenceDiagram
  participant V as Vendedor
  participant S as Sistema Talque
  participant C as Cliente

  V->>S: Login como atendente
  V->>S: Matricular novo aluno em turma de Inglês B1
  V->>S: Abrir agenda do dia
  V->>S: Fazer chamada (1 falta → agendar reposição)
  V->>S: Logout → login como coordenador
  V->>S: Ver dashboard e relatório de presença
  V->>S: Exportar CSV
  V->>C: Mostrar cadastro de alunos e turmas
```

### 6.2 Fluxo de chamada e reposição

1. Professor ou atendente abre **Agenda → Aula do dia**
2. Clica em **Fazer chamada**
3. Marca cada aluno: presente / falta / justificada
4. Se falta → modal "Agendar reposição?" com data sugerida
5. Reposição aparece em lista pendente na turma/aluno
6. Coordenador confirma data e marca como realizada

### 6.3 Fluxo de matrícula

1. Atendente abre **Alunos → Novo aluno**
2. Preenche dados pessoais e nível
3. Seleciona turma com vagas
4. Sistema vincula aluno à turma e decrementa vagas
5. Aluno aparece na agenda da turma

---

## 7. Modelo de dados (localStorage)

| Chave | Conteúdo |
|-------|----------|
| `talque_alunos` | Array de alunos |
| `talque_turmas` | Array de turmas |
| `talque_professores` | Array de professores |
| `talque_aulas` | Array de aulas (instâncias por data) |
| `talque_presencas` | Array de registros de presença |
| `talque_reposicoes` | Array de reposições |
| `talque_usuarios` | Array de usuários |
| `talque_config` | Objeto de configuração da escola |
| `talque_session` | Sessão do usuário logado |
| `talque_initialized` | Flag de seed |
| `talque_data_version` | Versão do schema (migração) |

---

## 8. Credenciais demo (seed)

| Perfil | E-mail | Senha |
|--------|--------|-------|
| Administrador | admin@talque.com | admin123 |
| Coordenador | coordenador@talque.com | coord123 |
| Atendente | atendente@talque.com | atend123 |
| Professor | professor@talque.com | prof123 |

**Dados seed sugeridos:**

- 8 professores (2 por idioma principal)
- 12 turmas em níveis variados
- 40 alunos (36 ativos, 4 inativos/trancados)
- 20 aulas na semana atual
- Presenças e 5 reposições pendentes
- 3 alunos com alerta de evasão (3+ faltas)

---

## 9. Requisitos não funcionais

| ID | Requisito |
|----|-----------|
| RNF-01 | Abrir com duplo clique em `login.html` — sem servidor |
| RNF-02 | Compatível com Chrome e Edge (versões recentes) |
| RNF-03 | Layout responsivo (desktop prioritário, usável em tablet) |
| RNF-04 | Tempo de carregamento inicial < 2s em máquina comum |
| RNF-05 | Interface em português (pt-BR) |
| RNF-06 | Visual consistente com identidade Talque (paleta própria) |
| RNF-07 | Código sem dependências npm — apenas HTML/CSS/JS |
| RNF-08 | Arquivo `Abrir Demo.bat` para Windows |

---

## 10. Identidade visual (diretrizes)

| Elemento | Diretriz |
|----------|----------|
| **Nome** | Talque |
| **Paleta sugerida** | Azul profundo (#1e3a5f) + coral/laranja (#ff6b4a) + fundo claro |
| **Tipografia** | Inter ou similar (Google Fonts) |
| **Tom** | Profissional, educacional, acolhedor — não infantil |
| **Ícone** | Balão de fala / livro / globo (SVG inline) |
| **Diferenciação** | Não reutilizar paleta teal do CleanCar |

---

## 11. Estrutura de arquivos prevista

```
talque/
├── PRD-TALQUE.md          # Este documento (ou na raiz do monorepo)
├── Abrir Demo.bat
├── README.md
├── login.html
├── index.html
├── alunos.html
├── turmas.html
├── agenda.html
├── professores.html
├── relatorios.html
├── usuarios.html
├── configuracoes.html
└── assets/
    ├── css/styles.css
    └── js/
        ├── config.js
        ├── store.js
        ├── auth.js
        ├── app.js
        ├── login.js
        ├── dashboard.js
        ├── alunos.js
        ├── turmas.js
        ├── agenda.js
        ├── professores.js
        ├── relatorios.js
        ├── usuarios.js
        └── configuracoes.js
```

---

## 12. Métricas de sucesso da demo

| Métrica | Meta |
|---------|------|
| Tempo para primeira impressão | Cliente entende o produto em < 3 min |
| Fluxos demonstráveis sem explicação longa | ≥ 4 (matrícula, chamada, reposição, relatório) |
| Taxa de "wow" em reunião | Cliente pede personalização com nome da escola |
| Reutilização | Base de código reaproveitável em < 2 dias para fork |

---

## 13. Riscos e mitigações

| Risco | Mitigação |
|-------|-----------|
| Demo parece "igual ao CleanCar" | Paleta, ícones e fluxos pedagógicos distintos |
| Escopo grande demais | Priorizar RF Alta; RF Baixa em v1.1 |
| Professor vê dados de outros | Filtro obrigatório por `professorId` na sessão |
| Agenda semanal complexa | Começar com visão "Hoje" + lista semanal simples |
| localStorage limitado | Seed enxuto; reset demo disponível |

---

## 14. Roadmap

### Fase 1 — MVP demo (v1.0)
- Auth, layout, store, seed
- Alunos, turmas, professores (CRUD)
- Agenda do dia + chamada
- Dashboard básico
- README + Abrir Demo.bat

### Fase 2 — Completude (v1.1)
- Reposições completas
- Relatórios com filtros e CSV
- Visão semanal da agenda
- Alertas de evasão no dashboard

### Fase 3 — Polish (v1.2)
- Gráficos por idioma
- Mensalidades simuladas por aluno
- Validações e empty states
- Personalização rápida por escola (config)

### Fase 4 — Produção (fora da demo)
- Backend + PostgreSQL
- Notificações (e-mail / WhatsApp)
- Portal do aluno
- Pagamentos recorrentes
- App mobile

---

## 15. Glossário

| Termo | Definição |
|-------|-----------|
| **Turma** | Grupo fixo de alunos, professor, horário e nível |
| **Aula** | Instância de uma turma em uma data específica |
| **Chamada** | Registro de presença dos alunos em uma aula |
| **Reposição** | Aula de compensação por falta |
| **Nível CEFR** | Padrão europeu: A1–C2 |
| **Evasão** | Aluno que abandona ou acumula faltas excessivas |

---

## 16. Aprovações

| Papel | Nome | Data | Status |
|-------|------|------|--------|
| Produto | — | 14/06/2026 | Rascunho |
| Desenvolvimento | — | — | Pendente |
| Cliente / stakeholder | — | — | Pendente |

---

*Documento vivo. Atualizar conforme decisões de escopo e feedback de demos com clientes.*
