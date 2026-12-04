# Deploy — PORTIFOLIO (lucas-do-condo.dev)

## Stack
- Next.js 14 (App Router), TypeScript, Tailwind CSS
- Gerenciador de pacotes: pnpm
- Node.js: 20 (fixado em `.nvmrc` e `engines`)
- Hospedagem: Coolify.io

## Pré-requisitos (servidor)
- VPS com Docker e Coolify instalados e atualizados
- Firewall: apenas 22 (SSH, chave), 80, 443 e porta do painel Coolify
- Painel Coolify com 2FA ativado

## DNS
Criar registros A/AAAA apontando para o IP do servidor:
- `app.seudominio.com.br` → IP do servidor
- Aguardar propagação (`dig app.seudominio.com.br`)

## Passo a passo no Coolify

### 1. Projeto e ambientes
1. Acessar o painel Coolify
2. Criar Project: `portfolio`
3. Criar Environments: `production` e `staging`

### 2. Recurso da aplicação (API + Web)
O PORTIFOLIO é uma aplicação Next.js única (frontend + rota de API de contato no mesmo repo).

1. Novo Resource → Source: Git
2. Repositório: `https://github.com/LucasdoCondo/PORTIFOLIO`
3. Branch base: `main`
4. Build method: Dockerfile
5. Dockerfile path: `./Dockerfile`
6. Porta interna: `3000`
7. Healthcheck: `http://localhost:3000/`
8. Domínio: `https://app.seudominio.com.br` (Coolify/Traefik emite Let's Encrypt automaticamente)
9. Variáveis de ambiente: não há segredos obrigatórios (o site é estático; a rota `/api/contact` é opcional)
10. Restart policy: `unless-stopped`

### 3. Deploy automático
1. Configurar webhook Git no repositório GitHub para deploy ao push na `main` (production) e `develop` (staging)
2. Habilitar preview deploys por PR (opcional)
3. Testar rollback em staging em caso de falha

### 4. Smoke test pós-deploy
```bash
curl -I https://app.seudominio.com.br/
# Esperado: HTTP/2 200, headers de segurança presentes, certificado SSL válido

curl https://app.seudominio.com.br/api/contact
# Esperado: 405 Method Not Allowed (rota aceita apenas POST) ou 200
```

### 5. Rollback
No painel Coolify, acionar "Rollback" na versão anterior se o deploy falhar no healthcheck.

## Docker local (validação opcional)
```bash
docker build -t portfolio:ci .
docker run -p 3000:3000 -e NODE_ENV=production -e PORT=3000 portfolio:ci
curl http://localhost:3000/
```
Docker não está disponível nesta estação de trabalho; validar no servidor Coolify.

## Notas
- Nenhuma variável de ambiente secreta é requerida para o portfolio público.
- A rota `/api/contact` existe no código (`src/app/api/contact/route.ts`) mas não está conectada a nenhum serviço de envio de e-mail.
- Não há banco de dados neste projeto.
