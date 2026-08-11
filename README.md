# Landing Page — Dr. Warllon Barcellos

Landing page médica em React para apresentar a abordagem, a trajetória profissional e os canais de contato do Dr. Warllon Barcellos. A página é uma SPA estática em português brasileiro, com foco em saúde e desenvolvimento infantil.

> A documentação descreve o que está implementado no repositório. Credenciais, especialidade, claims médicos, endereços, disponibilidade e direitos de imagem precisam de validação pelo responsável antes de publicação.

## Estado atual

- Build local de produção: aprovado em 2026-08-11.
- TypeScript estrito: aprovado em 2026-08-11.
- Runtime local observado: desktop `1440×1000` e mobile `390×844`.
- Branch padrão: `main`.
- Repositório: `https://github.com/freitassph/lp-drbarcellos`.
- URL pública real: `https://drbarcellos.vercel.app`.
- Estado público observado em 2026-08-11: HTTP 200, com título, seções, imagens e links de WhatsApp coerentes com o checkout analisado.
- Homepage do repositório no GitHub: `https://drbarcellos.vercel.app`.
- O runtime público foi observado, mas o repositório não contém configuração Vercel que prove sozinho qual commit foi publicado.

## O que a página entrega

A experiência atual possui cinco seções:

1. `#inicio` — hero com a mensagem “Clareza para acolher”, retrato, CRM exibido e CTA para agendamento.
2. `#metodo` — abordagem em três etapas: anamnese, avaliação neuropsicomotora e estratégia terapêutica.
3. `#sobre` — apresentação profissional, biografia e credenciais exibidas.
4. `#agendamento` — três opções de contato: online, São José de Ubá/RJ e Miracema/RJ.
5. `#faq` — orientações sobre primeira consulta, plano de saúde, documentos e exames.

O footer reúne Instagram, links de contato e navegação interna.

## Conversão real

A página não possui agenda integrada nem formulário. O fluxo é:

```text
CTA interno → seção de agendamento → link wa.me → conversa no WhatsApp
```

Os links de WhatsApp usam mensagens pré-preenchidas definidas em `utils/constants.ts`. Esse fluxo representa um pedido de contato; ele não reserva horário nem confirma consulta.

Modalidades exibidas:

| Modalidade | Destino implementado |
|---|---|
| Teleconsulta | WhatsApp com mensagem específica para atendimento à distância |
| São José de Ubá/RJ | WhatsApp com mensagem para atendimento presencial |
| Miracema/RJ | WhatsApp com mensagem para atendimento presencial |

## Stack

- React 18
- React DOM 18
- TypeScript 5
- Vite 5
- Lucide React
- Tailwind CSS carregado por CDN
- Google Fonts: Montserrat e Playfair Display

O projeto não possui backend, banco de dados, autenticação, API, analytics, formulário ou variável de ambiente obrigatória.

## Executar localmente

### Pré-requisitos

- Node.js compatível com Vite 5.
- npm.

O repositório não declara `engines` e não contém lockfile. Portanto, a instalação não é completamente reprodutível e `npm ci` não funciona até que um lockfile seja criado e versionado de forma intencional.

### Instalação e desenvolvimento

```bash
npm install
npm run dev
```

O Vite exibirá a URL local no terminal, normalmente `http://localhost:5173`.

### Build e preview

```bash
npm run build
npm run preview
```

### Typecheck

```bash
npx tsc --noEmit
```

Scripts disponíveis em `package.json`:

| Comando | Função |
|---|---|
| `npm run dev` | Inicia o Vite em desenvolvimento. |
| `npm run build` | Gera o bundle de produção em `dist/`. |
| `npm run preview` | Serve localmente o bundle gerado. |

Não há scripts de lint ou testes automatizados no estado atual.

## Estrutura do projeto

```text
.
├── AGENTS.md
├── App.tsx
├── README.md
├── components/
│   ├── About.tsx
│   ├── CTA.tsx
│   ├── FAQ.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── Hero.tsx
│   └── Methodology.tsx
├── index.html
├── index.tsx
├── package.json
├── public/
│   ├── favicon/
│   │   ├── apple-touch-icon.png
│   │   ├── favicon.ico
│   │   ├── favicon-16x16.png
│   │   ├── favicon-32x32.png
│   │   ├── favicon-48x48.png
│   │   ├── favicon-192x192.png
│   │   ├── favicon-512x512.png
│   │   ├── favicon-master.png
│   │   └── site.webmanifest
│   ├── hero.jpg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── sobre.jpg
├── tsconfig.json
├── utils/
│   └── constants.ts
└── vite.config.ts
```

### Arquivos centrais

- `App.tsx`: compõe as seções e controla scroll, seção ativa, reveal e menu mobile.
- `index.html`: concentra SEO, tokens visuais, Tailwind CDN, fontes e CSS global.
- `utils/constants.ts`: fonte central dos contatos e mensagens de WhatsApp.
- `components/CTA.tsx`: modalidades, endereços exibidos e links de contato.
- `public/hero.jpg`: retrato local usado na hero e nas tags sociais.
- `public/sobre.jpg`: retrato local usado na seção Sobre.
- `public/favicon/`: suíte transparente do retrato editorial usada por navegadores, atalhos e dispositivos Apple; os derivados devem ser regenerados a partir de `favicon-master.png`.
- `public/robots.txt`: permite o rastreamento da home e dos assets necessários, bloqueando outras rotas de conteúdo.
- `public/sitemap.xml`: informa exclusivamente a URL canônica da página inicial.
- `vite.config.ts`: usa `appType: 'mpa'` para que rotas inexistentes não recebam a home como fallback HTTP 200.
- `AGENTS.md`: regras completas para agentes e futuras alterações.

## Design atual

A direção visual segue uma estética de luxo silencioso e editorial:

- navy profundo e off-white como base;
- verde sálvia como destaque;
- dourado pontual;
- Playfair Display em títulos;
- Montserrat em corpo e navegação;
- retratos verticais;
- espaços amplos e transições lentas.

O favicon traduz essa direção em um retrato editorial recortado do próprio médico, sem fundo, com jaleco off-white e gola navy. A suíte contempla `16`, `32`, `48`, `180`, `192` e `512` px, além de `favicon.ico` e Web App Manifest. A geração, a seleção, o recorte e a procedência estão registrados em `docs/design-evidence/2026-08-11-favicon/`.

Tokens principais definidos em `index.html`:

| Nome | Cor |
|---|---|
| `med-navy` | `#1B263B` |
| `med-sage` | `#66847D` |
| `med-offwhite` | `#F9F9F9` |
| `med-stone` | `#8C8C8C` |
| `luxury-gold` | `#C5A059` |

## Recursos e integrações externas

A LP depende dos seguintes serviços de terceiros:

- WhatsApp (`wa.me`) para contato;
- Instagram para os perfis externos;
- Google Fonts para tipografia;
- Tailwind CDN para os estilos utilitários.

Os retratos não dependem mais de ImgBB ou `wsrv.nl`: `hero.jpg` e `sobre.jpg` são servidos diretamente de `public/`. A presença local dos arquivos não comprova direitos de uso, que continuam sujeitos à validação do responsável.

## SEO atual

A implementação usa `https://drbarcellos.vercel.app/` como única URL canônica e indexável:

- `<title>` com 56 caracteres e meta description com 125 caracteres;
- diretivas `robots` e `googlebot` para indexar e seguir a home, com previews amplos;
- canonical, `og:url`, `og:site_name` e locale `pt_BR` coerentes com a URL pública;
- Open Graph e Twitter Card com imagem local e texto alternativo;
- JSON-LD conservador para `WebSite`, `WebPage` e `ImageObject`;
- `robots.txt` permitindo a raiz, variações da raiz com query string e assets necessários à renderização;
- `sitemap.xml` com somente `https://drbarcellos.vercel.app/`;
- fallback SPA desativado no Vite, fazendo caminhos inexistentes responderem 404;
- preload e prioridade alta apenas para a imagem principal da primeira dobra;
- hierarquia de títulos com um único `h1` e títulos de seção em `h2`.

O projeto não usa `meta keywords`, páginas satélite, FAQ schema, avaliações, especialidade, RQE, horários, preços ou outros dados estruturados não comprovados. `robots.txt` controla rastreamento, não protege conteúdo privado e não garante remoção de URLs já conhecidas. A LP não possui conteúdo privado: qualquer recurso futuro dessa natureza deve usar autenticação e autorização reais.

Ainda não há prova versionada de propriedade no Google Search Console, submissão do sitemap, inspeção da URL, indexação pública, métricas de campo ou posição nos resultados. Esses sinais precisam ser verificados após um deploy autorizado; metatags e schema melhoram a clareza técnica, mas não garantem ranking nem rich results.

O status 404 das rotas inexistentes foi comprovado no preview local. O comportamento equivalente no Vercel deve ser reconfirmado após deploy, porque o repositório não possui configuração local do provedor e a infraestrutura pública pode aplicar regras próprias.

## Conteúdo médico e governança

A página comunica identidade profissional, CRM, titulações acadêmicas, abordagem de avaliação, teleconsulta, duração de consulta, reembolso e outros claims. As referências a especialidade, RQE, TEA, TDAH e pós-graduação em Neuropediatria foram removidas da copy e dos metadados ativos por ausência de comprovação versionada. O repositório ainda não possui ledger de claims, data de revisão clínica ou aprovação regulatória.

Antes de publicar ou modificar conteúdo médico:

- verificar identidade, CRM e eventual RQE antes de anunciar qualquer especialidade;
- validar titulações e vínculos;
- associar cada claim material a fonte e revisor humano;
- revisar publicidade médica e CFM/CODAME;
- confirmar endereços, contatos e modalidades;
- confirmar o modelo e o provider real da teleconsulta antes de prometer plataforma, segurança ou equivalência com atendimento presencial;
- manter pedido de contato separado de agendamento confirmado;
- documentar direitos de uso das imagens.

A página não deve diagnosticar, prescrever, realizar triagem clínica ou substituir consulta.

## Dados e privacidade

No runtime local observado, a LP:

- não renderizou formulário ou input;
- não criou cookies próprios;
- não escreveu em `localStorage` ou `sessionStorage`;
- não carregou analytics ou pixels;
- encaminhou os contatos para o WhatsApp.

O WhatsApp é um serviço externo e pode receber dados pessoais ou de saúde durante a conversa. Não adicione sintomas, diagnósticos ou dados de crianças às mensagens pré-preenchidas. Qualquer formulário, CRM, analytics ou pixel futuro exige mapa de dados, finalidade, retenção, operadores e decisão humana de privacidade antes da implementação.

## Limitações conhecidas

- Não há lockfile, testes, lint ou CI.
- A instalação npm observada em 2026-08-11 reportou 1 vulnerabilidade moderada e 1 alta; a ausência de lockfile impede uma triagem determinística e nenhuma correção forçada foi aplicada.
- Tailwind depende do CDN.
- Menu mobile e FAQ têm gaps de teclado, foco e ARIA documentados em `AGENTS.md`.
- Não existe suporte a `prefers-reduced-motion`.
- Há textos auxiliares abaixo de tamanhos confortáveis de leitura.
- Claims e credenciais não têm evidência versionada no repositório.
- Autoria, revisor clínico, data de revisão, Search Console e evidência externa de indexação continuam pendentes.

Esses itens são um inventário do estado atual, não uma autorização para mudanças fora do escopo de uma tarefa.

## Validação recomendada

Para qualquer alteração:

```bash
npm run build
npx tsc --noEmit
```

Mudanças visuais ou interativas também devem ser verificadas em desktop, tablet e mobile, cobrindo:

- navegação por âncoras;
- header em scroll;
- menu mobile e teclado;
- accordion do FAQ;
- URLs de WhatsApp sem envio de mensagem;
- console e falhas de rede;
- carregamento das imagens;
- overflow horizontal e reflow.

Consulte [AGENTS.md](./AGENTS.md) antes de editar, especialmente para claims médicos, dados, acessibilidade, SEO e publicação.
