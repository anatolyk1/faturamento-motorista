# 🚗 Faturamento do Motorista

> Controle financeiro completo para motoristas de aplicativo — Uber, 99 e InDrive.

![PWA](https://img.shields.io/badge/PWA-Sim-F5A623?style=flat-square&logo=googlechrome&logoColor=white)
![Supabase](https://img.shields.io/badge/Backend-Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white)
![JavaScript](https://img.shields.io/badge/Frontend-JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Chart.js](https://img.shields.io/badge/Gráficos-Chart.js-FF6384?style=flat-square&logo=chartdotjs&logoColor=white)

---

## 💡 Motivação

Trabalhar como motorista de aplicativo é administrar um negócio — mas a maioria dos motoristas não sabe ao final do mês se teve lucro ou prejuízo.

Esse projeto nasceu de uma necessidade real: entender de verdade quanto se ganha, quanto se gasta e se vale a pena trabalhar em determinado app ou horário. Construí essa ferramenta para mim e para qualquer motorista que queira tomar decisões baseadas em dados.

---

## ✨ Funcionalidades

- **📊 Dashboard completo** — Faturamento, custos e lucro por dia, semana ou mês
- **🎯 Metas** — Defina metas diária e mensal com barra de progresso em tempo real
- **⛽ Análise de combustível** — Custo por km, litros consumidos e eficiência do veículo
- **📱 Comparativo entre apps** — Veja qual plataforma é mais lucrativa para você
- **📈 Gráfico histórico** — Evolução de faturamento x custo nos últimos 12 meses
- **📋 Histórico detalhado** — Todos os lançamentos com edição e exclusão
- **📤 Exportação CSV** — Exporte tudo para Excel com um clique
- **🔄 Sincronização offline** — Fila local que sincroniza quando a internet voltar
- **🔒 Multi-usuário seguro** — Cada motorista vê apenas seus próprios dados

---

## 🛠️ Stack Tecnológica

| Camada | Tecnologia |
|--------|-----------|
| Frontend | HTML5, CSS3, JavaScript (Vanilla) |
| Backend | Supabase (PostgreSQL) |
| Autenticação | Supabase Auth |
| Segurança | Row Level Security (RLS) |
| Gráficos | Chart.js 4 |
| Offline | Service Worker + Cache API |
| Instalável | Progressive Web App (PWA) |

---

## 🔐 Segurança

O banco de dados usa **Row Level Security (RLS)** do Supabase — cada usuário só consegue ler, criar, editar e deletar seus próprios lançamentos. Nenhum usuário tem acesso aos dados de outro, mesmo que tente via API direta.

```sql
-- Exemplo da política de segurança
create policy "lanc_select" on lancamentos
  for select using (auth.uid() = user_id);
```

---

## 📦 Como rodar localmente

### Pré-requisitos
- Conta gratuita no [Supabase](https://supabase.com)
- Qualquer servidor HTTP local (Live Server, http-server, etc.)

### Passo a passo

**1. Configure o banco de dados**

No painel do Supabase, vá em **SQL Editor → New query**, cole o conteúdo de `supabase-setup.sql` e execute.

**2. Configure as credenciais**

Na primeira vez que abrir o app, ele pedirá a URL e a chave pública do seu projeto Supabase. Essas informações estão em **Project Settings → API**.

**3. Suba o app**

```bash
# Com http-server (Node.js)
npx http-server . -p 8080

# Com Python
python -m http.server 8080
```

Acesse `http://localhost:8080` e crie sua conta.

---

## 📁 Estrutura do Projeto

```
faturamento-motorista/
├── index.html              # App completo (HTML + CSS + JS)
├── sw.js                   # Service Worker (offline + cache)
├── manifest.webmanifest    # Configuração PWA
├── supabase-setup.sql      # Script de criação do banco
├── icon-192.png            # Ícone PWA 192x192
├── icon-512.png            # Ícone PWA 512x512
├── apple-touch-icon.png    # Ícone iOS
└── favicon-32.png          # Favicon
```

---

## 📲 Instalando como app no celular

Por ser um PWA, o app pode ser instalado direto no celular sem loja:

- **Android (Chrome):** Acesse o app → menu "⋮" → "Adicionar à tela inicial"
- **iOS (Safari):** Acesse o app → botão compartilhar → "Adicionar à Tela de Início"

O app abre em tela cheia, sem barra do navegador, e funciona offline.

---

## 🚀 Deploy gratuito sugerido

| Serviço | Como usar |
|---------|-----------|
| [Vercel](https://vercel.com) | Conecte o repositório GitHub — deploy automático |
| [Netlify](https://netlify.com) | Arraste a pasta do projeto para o painel |
| [GitHub Pages](https://pages.github.com) | Ative nas configurações do repositório |

---

## 🌱 Próximas melhorias (roadmap)

- [ ] Notificações push quando a meta diária for atingida
- [ ] Relatório mensal em PDF
- [ ] Suporte a mais plataformas (Rappi, iFood Entregador)
- [ ] Modo escuro / claro
- [ ] Compartilhamento de relatório via link

---

## 👨‍💻 Autor

Desenvolvido por **Anatoly** — motorista de app e desenvolvedor em formação.

Projeto criado para resolver um problema real do dia a dia, combinando conhecimento técnico com experiência prática na plataforma.

---

## 📄 Licença

MIT — use, modifique e distribua à vontade.
