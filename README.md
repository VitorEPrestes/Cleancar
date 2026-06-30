# CleanCar — Demo de Gestão para Lava-Rápido

Sistema demonstrativo completo em HTML, CSS e JavaScript puro para mostrar as capacidades de um sistema sob medida para lava-rápido.

## Funcionalidades

- **Login e usuários** — autenticação com perfis Admin e Atendente, gestão de usuários (admin)
- **Dashboard** — métricas do dia, caixa por forma de pagamento, top clientes, gráfico de serviços e preview da fila
- **Fila** — adicionar veículos vinculados a clientes, avançar status, registrar pagamento na entrega
- **Clientes** — cadastro de clientes e veículos, busca, histórico de visitas
- **Serviços** — catálogo editável com preços e duração (admin edita, atendente visualiza)
- **Relatórios** — histórico por período, exportação CSV, faturamento e ticket médio
- **Configurações** — dados do estabelecimento (admin)

Os dados são salvos no `localStorage` do navegador (sem banco de dados).

## Como usar

**Não precisa instalar nada nem rodar terminal.**

1. Abra a pasta do projeto no Explorer
2. Dê **duplo clique** em `login.html` (ou em `Abrir Demo.bat` no Windows)

O sistema abre direto no navegador. Os dados ficam salvos no `localStorage` do próprio navegador.

> **Dica:** Use Chrome ou Edge para melhor compatibilidade. Mantenha a pasta inteira junta — não mova só o arquivo HTML.

## Credenciais demo

| Perfil | E-mail | Senha |
|--------|--------|-------|
| Administrador | admin@cleancar.com | admin123 |
| Atendente | atendente@cleancar.com | atendente123 |

## Fluxo sugerido para apresentação

1. Login como **atendente** → adicionar veículo na fila selecionando cliente cadastrado
2. Avançar status até **Entregue** → registrar pagamento (ex: PIX)
3. Ver faturamento e caixa atualizados no Dashboard
4. Logout → login como **admin** → ajustar preço de serviço, cadastrar usuário, ver relatório da semana
5. Exportar CSV e mostrar cadastro de clientes com histórico

## Personalizar

Edite [`assets/js/config.js`](assets/js/config.js) para alterar o nome do sistema (`appName`). Demais configurações do estabelecimento ficam na página **Configurações** (admin).

## Estrutura

```
cleancar/
├── login.html          # Login
├── index.html          # Dashboard
├── fila.html           # Fila de atendimento
├── clientes.html       # Cadastro de clientes
├── servicos.html       # Catálogo de serviços
├── historico.html      # Relatórios
├── usuarios.html       # Gestão de usuários (admin)
├── configuracoes.html  # Configurações (admin)
└── assets/
    ├── css/styles.css
    └── js/
        ├── config.js
        ├── store.js
        ├── auth.js
        ├── app.js
        ├── login.js
        ├── dashboard.js
        ├── fila.js
        ├── clientes.js
        ├── servicos.js
        ├── historico.js
        ├── usuarios.js
        └── configuracoes.js
```

## Hospedagem (opcional)

Se quiser enviar um link ao cliente em vez de pasta ZIP, publique em GitHub Pages, Netlify ou Vercel (upload da pasta). Configure a página inicial como `login.html`.

## Restaurar demo

Na página **Relatórios**, clique em **Restaurar demo** para recarregar os dados de exemplo.

## Próximos passos para produção

- Backend com API REST e banco de dados
- Autenticação segura (JWT, hash bcrypt)
- Recuperação de senha por e-mail
- Integração com gateways de pagamento
- Notificações WhatsApp/SMS para clientes
