# Soldiers Barber Shop

App Router do Next.js com uma tela de login e um painel compartilhado em `/painel`.

- **Proprietário** acessa a agenda da equipe, o cadastro de clientes e o resumo financeiro. Pode agendar, concluir e cancelar um atendimento.
- **Cliente** acessa seus próprios agendamentos e seu perfil. Pode agendar e cancelar seus horários.

O painel usa dados fictícios. Alterações ficam na memória da página e retornam aos exemplos ao recarregar. O `index.html` na raiz contém a versão anterior.

## Executar

Requer Node.js 20.9 ou superior.

1. Rode `npm ci`.
2. Copie `.env.example` para `.env.local`. Defina logins distintos para os dois perfis e suas senhas de teste. Gere a chave de sessão com `openssl rand -hex 32`.
3. Rode `npm run dev` e abra o endereço informado pelo Next.js.

`npm run typecheck` verifica o TypeScript e `npm run build` compila o app para produção.

- `src/app` contém as rotas, o layout, o tema e o manifesto.
- `src/features/auth` contém o login, os perfis locais e a sessão assinada.
- `src/features/panel` contém a agenda, as seções por perfil, as regras de disponibilidade e os dados simulados.
- `src/store` contém o provider Redux e conecta os reducers de formulário e agenda.
- `public/brand` contém a marca e a textura da versão anterior.
