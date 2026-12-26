# ZYPhor Cloud

Painel web da plataforma ZYPhor Cloud. Interface em Next.js, React e TypeScript, com identidade visual preto/cinza/branco.

## Executar localmente

- Node.js 20.9 ou superior
- `npm install`
- `npm run dev`
- Abra `http://localhost:3000`

## Estado atual e limites importantes

Esta primeira base entrega o site e uma interface interativa para organizar projetos. Os registros criados nesta versão ficam apenas no estado da página e não são persistentes. Ainda NÃO existe provisionamento, execução isolada de containers, console real, deploy, domínio, armazenamento persistente, autenticação, cobrança ou métricas reais. O painel informa explicitamente quando a infraestrutura não está conectada; não apresenta projetos de demonstração como aplicações online.

## Arquitetura planejada

- Next.js + TypeScript para o painel e API de controle.
- Agente de execução separado em servidor Linux, com containers isolados, limites de CPU/RAM/disco e logs.
- Adaptadores de runtime para Node.js, Python, Java, PHP, Go, Rust, Ruby, .NET, C/C++ e conteúdo estático.
- Metadados em arquivos JSON com gravação atômica e backups; dados de projetos e segredos não devem ser expostos ao navegador.
- Segredos e chaves somente no servidor; nunca incluir credenciais no repositório.

A execução de código enviado por usuários exige isolamento e limites de recursos antes de ser disponibilizada publicamente.
