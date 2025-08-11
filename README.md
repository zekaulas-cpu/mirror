# SaaS Application with React, Supabase, and Stripe

Uma aplicação SaaS completa com autenticação, assinaturas recorrentes e dashboard premium.

## 🚀 Tecnologias

- **Frontend**: React + Vite + TypeScript + Tailwind CSS
- **Autenticação**: Supabase Auth
- **Banco de dados**: Supabase PostgreSQL
- **Pagamentos**: Stripe (assinaturas recorrentes)
- **Deploy**: Netlify (frontend) + Supabase (backend)

## 📋 Funcionalidades

- ✅ Login/Cadastro com Supabase Auth
- ✅ Persistência de sessão automática
- ✅ Checkout de assinatura com Stripe
- ✅ Dashboard protegido por assinatura
- ✅ Webhook para sincronização Stripe → Supabase
- ✅ Verificação de status de assinatura
- ✅ Interface responsiva e moderna

## 🛠️ Configuração Local

### 1. Clone e instale dependências

```bash
git clone <seu-repositorio>
cd <nome-do-projeto>
npm install
```

### 2. Configure variáveis de ambiente

Copie o arquivo `.env.example` para `.env` e preencha com suas credenciais:

```bash
cp .env.example .env
```

Variáveis necessárias:
- `VITE_SUPABASE_URL`: URL do seu projeto Supabase
- `VITE_SUPABASE_ANON_KEY`: Chave anônima do Supabase
- `VITE_STRIPE_PUBLIC_KEY`: Chave pública do Stripe
- `VITE_STRIPE_PRICE_ID`: ID do preço/produto no Stripe
- `STRIPE_SECRET_KEY`: Chave secreta do Stripe (apenas para Edge Functions)
- `STRIPE_WEBHOOK_SECRET`: Secret do webhook do Stripe

### 3. Configure o banco de dados

As migrações já estão criadas. Execute no Supabase:

```sql
-- As tabelas e views já foram criadas pela migração existente
-- Verifique se tudo está funcionando no painel do Supabase
```

### 4. Configure as Edge Functions

Deploy das funções para o Supabase:

```bash
# Instale a CLI do Supabase
npm install -g @supabase/cli

# Faça login
supabase login

# Conecte ao seu projeto
supabase link --project-ref <seu-project-ref>

# Deploy das funções
supabase functions deploy stripe-webhook
supabase functions deploy stripe-checkout
supabase functions deploy check-subscription
```

### 5. Configure o webhook no Stripe

1. Acesse o [Dashboard do Stripe](https://dashboard.stripe.com/webhooks)
2. Clique em "Add endpoint"
3. URL do endpoint: `https://<seu-project-ref>.supabase.co/functions/v1/stripe-webhook`
4. Eventos para escutar:
   - `checkout.session.completed`
   - `customer.subscription.deleted`
   - `customer.subscription.updated`
5. Copie o webhook secret e adicione em `STRIPE_WEBHOOK_SECRET`

### 6. Execute localmente

```bash
npm run dev
```

## 🚀 Deploy em Produção

### Frontend (Netlify)

1. Conecte seu repositório ao Netlify
2. Configure as variáveis de ambiente no painel do Netlify:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_STRIPE_PUBLIC_KEY`
   - `VITE_STRIPE_PRICE_ID`

3. O deploy será automático com as configurações do `netlify.toml`

### Backend (Supabase)

1. Configure as variáveis de ambiente no Supabase:
   - `STRIPE_SECRET_KEY`
   - `STRIPE_WEBHOOK_SECRET`

2. Deploy das Edge Functions:
```bash
supabase functions deploy stripe-webhook
supabase functions deploy stripe-checkout
supabase functions deploy check-subscription
```

3. Atualize a URL do webhook no Stripe para a URL de produção

## 🔄 Fluxo da Aplicação

1. **Usuário se cadastra/faz login** → Supabase Auth
2. **Usuário acessa dashboard** → Verifica se tem assinatura ativa
3. **Se não tem assinatura** → Mostra botão "Assinar Agora"
4. **Clica em assinar** → Redireciona para Stripe Checkout
5. **Pagamento aprovado** → Webhook atualiza status no Supabase
6. **Usuário volta ao dashboard** → Agora tem acesso VIP

## 🔧 Estrutura do Projeto

```
├── src/
│   ├── components/          # Componentes reutilizáveis
│   ├── hooks/              # Custom hooks
│   ├── lib/                # Configurações (Supabase, Stripe)
│   ├── pages/              # Páginas da aplicação
│   └── stripe-config.ts    # Configuração de produtos Stripe
├── supabase/
│   ├── functions/          # Edge Functions
│   └── migrations/         # Migrações do banco
├── netlify.toml           # Configuração do Netlify
└── README.md              # Este arquivo
```

## 🐛 Troubleshooting

### Erro "supabaseUrl is required"
- Verifique se o arquivo `.env` existe e tem as variáveis corretas
- Certifique-se que as variáveis começam com `VITE_`

### Webhook não funciona
- Verifique se a URL do webhook no Stripe está correta
- Confirme se o `STRIPE_WEBHOOK_SECRET` está configurado
- Verifique os logs das Edge Functions no Supabase

### Usuário não consegue acessar dashboard após pagamento
- Verifique se o webhook está funcionando
- Confirme se a tabela `stripe_subscriptions` está sendo atualizada
- Teste a função `check-subscription` manualmente

## 📞 Suporte

Para dúvidas ou problemas, entre em contato através do email: support@example.com