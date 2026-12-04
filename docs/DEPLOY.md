# Deploy — PORTIFOLIO (lucas-do-condo.dev)

## Stack
- Next.js 14 (App Router), TypeScript, Tailwind CSS
- Gerenciador de pacotes: pnpm
- Node.js: 20 (fixado em `.nvmrc` e `engines`)
- Hospedagem: **Coolify.io**

## Pré-requisitos (servidor)
- VPS com Docker e Coolify instalados e atualizados
- Firewall: apenas 22 (SSH, chave), 80, 443 e porta do painel Coolify
- Painel Coolify com 2FA ativado

## DNS
Criar registros A/AAAA apontando para o IP do servidor:
- `app.seudominio.com.br` → IP do servidor
- Aguardar propagação (`dig app.seudominio.com.br`)

---

## 🐳 Passo a passo: Deploy no Coolify

### 1. Conectar o GitHub ao Coolify
1. Acessar o painel Coolify (`https://seu-servidor.com`)
2. Ir em **Settings → Git**
3. Conectar sua conta GitHub (LucasdoCondo)
4. Autorizar o Coolify a acessar seus repositórios

### 2. Criar Projeto e Ambiente
1. Criar Project: `PORTIFOLIO`
2. Criar Environment: `production`

### 3. Adicionar Recurso da Aplicação
1. No projeto PORTIFOLIO, clicar em **Add Resource**
2. Escolher **Source: Git**
3. Repositório: `https://github.com/LucasdoCondo/PORTIFOLIO`
4. Branch base: `main`
5. Build method: **Dockerfile**
6. Dockerfile path: `./Dockerfile`
7. Porta interna: `3000`
8. Healthcheck: `http://localhost:3000/`
9. Domínio: `https://app.seudominio.com.br` (Coolify/Traefik emite Let's Encrypt automaticamente)
10. Variáveis de ambiente: não há segredos obrigatórios (site estático)
11. Restart policy: `unless-stopped`
12. Clicar em **Deploy**

### 4. Deploy Automático (Webhook)
1. No painel Coolify, copiar a URL do webhook do recurso
2. No GitHub, ir em **Settings → Webhooks → Add webhook**
3. Payload URL: cole a URL do Coolify
4. Content type: `application/json`
5. Events: `push` (apenas branch `main`)
6. Salvar

### 5. Smoke test pós-deploy
```bash
curl -I https://app.seudominio.com.br/
# Esperado: HTTP/2 200, certificado SSL válido
```

---

## 📄 Arquivos de configuração incluídos

| Arquivo | Propósito |
|---------|-----------|
| `Dockerfile` | Imagem multi-stage (node:20-alpine, usuário não-root, healthcheck) |
| `.dockerignore` | Exclui node_modules, .next, .env, logs |
| `docker-compose.yml` | Para desenvolvimento local |
| `coolify.yml` | Configuração nativa do Coolify (opcional) |
| `next.config.js` | Com `output: 'standalone'` para Docker |
| `.nvmrc` | Fixado em Node 20 |
| `package.json` | Com `engines` (node >=20, pnpm >=12) |

---

## ⚠️ Nota sobre GitHub Actions
O workflow `.github/workflows/pages.yml` foi criado mas apresentou erro no runner do GitHub (pnpm não disponível por padrão). **Use o Coolify para o deploy em produção** — ele é mais simples e não requer configuração de CI.

---

## 🔧 Desenvolvimento local
```bash
# Instalar dependências
pnpm install

# Rodar em modo dev
pnpm run dev

# Build de produção
pnpm run build

# Rodar com Docker
docker build -t portfolio:ci .
docker run -p 3000:3000 -e NODE_ENV=production portfolio:ci
```
