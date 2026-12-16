# Clicar e Criar Saúde

Site institucional e comercial em Next.js + React, preparado para exportação estática e publicação no Cloudflare Pages.

## Requisitos
- Node.js 20.9 ou superior
- npm

## Rodar localmente
```bash
npm install
npm run dev
```
Acesse http://localhost:3000.

## Configuração obrigatória antes de ativar os leads
Abra `app/page.tsx` e configure:
```ts
const WHATSAPP_NUMBER = '55DDDNÚMERO';
```
Use somente números, com código do país, DDD e telefone. Exemplo fictício: `5521999999999`.

O formulário prepara a mensagem e abre o WhatsApp. O visitante precisa tocar em Enviar no próprio WhatsApp. Nenhum dado é armazenado pelo site nesta primeira versão.

## Gerar versão de publicação
```bash
npm run build
```
O Next.js gera a pasta `out/` por causa de `output: 'export'`.

## Publicar no Cloudflare Pages
1. Envie este projeto para um repositório Git (GitHub ou GitLab).
2. No Cloudflare, crie um projeto Pages conectado ao repositório.
3. Configure o comando de build `npm run build`.
4. Configure o diretório de saída `out`.
5. Associe `clicarecriar.com.br` e `www.clicarecriar.com.br` conforme a configuração DNS indicada pelo Cloudflare.
6. Defina o domínio canônico e teste HTTPS, formulário e navegação em celular.

## Antes de publicar
- Confirmar o número oficial de WhatsApp.
- Confirmar endereço, e-mail e canais oficiais de contato, caso queira exibi-los.
- Revisar os serviços efetivamente prestados e os limites de cada plano.
- Criar e publicar Política de Privacidade e informações sobre tratamento de dados.
- Validar o domínio e os registros DNS atuais antes de alterá-los.
- Configurar ferramentas de métricas somente após definir a política de cookies/privacidade aplicável.

## Observações
A primeira versão não oferece prontuário eletrônico, agenda clínica própria, armazenamento de dados de pacientes nem integração com sistemas médicos. Ela é um site institucional de captação de contatos e apresentação de serviços.
