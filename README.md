# Databite — Black Friday Landing Page

Landing page demonstrativa de uma campanha de Black Friday destinada a donos e gestores de restaurantes.

##Video Explicativo para os Teste:
https://www.loom.com/share/541f728b91634786bd9bfcd55735be7b

## Demonstração

- Aplicação: [INSERIR_URL_DO_GITHUB]https://chat-2bb83.firebaseapp.com
- Repositório: [INSERIR_URL_DO_GITHUB](https://github.com/rhenanteix/Landing-Page-Black-Friday)

## Objetivo

Implementar uma jornada promocional composta por quatro etapas: apresentação da campanha, cadastro rápido, fila virtual de dois minutos e liberação de um cupom.

## Tecnologias

- Angular
- TypeScript
- Tailwind CSS
- Angular Signals
- Reactive Forms
- Firebase Authentication
- Cloud Firestore
- Firebase Hosting
- Vitest

## Instalação

```bash
git clone URL_DO_REPOSITORIO
cd databite-black-friday
nvm use
npm ci
npm start
```

## Configuração do Firebase

Crie um projeto Firebase no plano Spark, registre uma aplicação web, habilite a autenticação anônima e crie um banco Cloud Firestore.

Substitua a configuração nos arquivos:

- `src/environments/environment.ts`
- `src/environments/environment.development.ts`

Atualize o ID do projeto no arquivo `.firebaserc` e publique as regras de segurança.

## Arquitetura

A aplicação utiliza componentes standalone e serviços com responsabilidades separadas.

- Components: apresentação e interação.
- JourneyService: gerenciamento de estado e regras da jornada.
- CampaignRepositoryService: persistência e recuperação dos dados.
- FirebaseService: inicialização do SDK e identidade do visitante.
- Models: contratos e constantes.
- Utils: cálculos de tempo testáveis.

## Formulário

Foram considerados três campos:

- Nome: identificação do responsável.
- E-mail: identificação de um canal de contato.
- Restaurante: identificação do estabelecimento.

Os campos possuem validações de obrigatoriedade, formato e comprimento.

Telefone, CNPJ, endereço e faturamento não foram solicitados para reduzir o atrito e evitar coleta desnecessária.

## Modelagem do Firestore

Os cadastros são armazenados em:

`campaigns/black-friday-2026/registrations/{uid}`

Cada documento contém os dados do cadastro e três timestamps que representam eventos da jornada:

- `createdAt`: cadastro confirmado.
- `couponReleasedAt`: conclusão da fila.
- `ctaClickedAt`: primeiro clique no CTA.

## Fila virtual

A duração é de 120 segundos.

O horário final é calculado a partir do timestamp original do cadastro. A atualização visual utiliza a diferença entre o horário atual e o horário de conclusão.

As regras do Firestore impedem o registro da liberação antes de dois minutos, mesmo quando o relógio local é adiantado.

## Tratamento de situações reais

- Recarregamento: recuperação do cadastro pelo identificador anônimo.
- Múltiplas abas: sincronização através de listeners do Firestore quando compartilham a mesma identidade.
- Duplicidade: documento determinístico e transações.
- Perda de conexão: feedback visual e possibilidade de recuperação.
- Retorno posterior: recuperação do estado persistido.
- Cliques repetidos: controle de processamento e operações idempotentes.

## Segurança e limitações

A autenticação anônima permite restringir o acesso ao documento do próprio visitante, sem exigir uma interface de login.

A duplicidade é controlada por identidade anônima, não por pessoa ou e-mail globalmente. Limpar os dados do navegador, trocar de navegador ou utilizar outro dispositivo pode criar outra identidade.

O cupom é fixo e demonstrativo. Como está disponível no código frontend, não deve ser considerado um segredo comercial.

O relógio local influencia a apresentação visual da fila, mas não autoriza gravações prematuras no Firestore.

Uma implementação comercial exigiria proteções adicionais contra automação, abuso, retenção inadequada de dados e acesso indevido.

## Plano gratuito

São realizadas até três gravações bem-sucedidas por jornada completa, sem contar tentativas adicionais.

O contador não realiza operações de banco de dados a cada segundo.

O consumo de leituras varia conforme inicializações, transações, listeners, abas abertas e reconexões.

## Testes

```bash
npm run test:ci
```

Registrar nesta seção os resultados efetivamente obtidos nos testes unitários, testes manuais e validação das regras do Firestore.

## Deploy

```bash
npm run build
firebase deploy --only firestore:rules,hosting
```

## Melhorias futuras (Não consegui finalizar todo o projeto, terminar os testes)

- Testes automatizados das regras de segurança.
- Testes de integração e E2E.
- Proteção adicional contra abuso.
- Estratégia segura de cupons individuais.
- Monitoramento de conversão.
- Política de retenção e exclusão de dados.

## Documentos de estudos
https://stackoverflow.com/questions/72260490/github-workflow-user-repository
https://stackoverflow.com/questions/78147898/github-actions-for-firebase-cli-user-repository-when-its-a-repo-is-inside-an-org
https://firebase.google.com/docs/hosting/quickstart
https://stackoverflow.com/questions/75212061/how-do-github-repository-work-firebase
https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design
https://mimo.org/tutorials/html/how-to-make-html-responsive
https://stackoverflow.com/questions/70479721/folder-added-it-gitignore-still-showing-up-in-the-git-changes




