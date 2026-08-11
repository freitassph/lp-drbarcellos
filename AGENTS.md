# AGENTS.md — LP Dr. Warllon Barcellos

## Escopo e precedência

Este arquivo governa todo o repositório `lp-drbarcellos`. Ele deve ser lido antes de qualquer análise, alteração, teste, commit, publicação ou operação externa.

- Instruções do sistema, do usuário e da organização prevalecem sobre este arquivo.
- Preserve alterações existentes no worktree e mantenha o escopo restrito a esta landing page.
- Não faça commit, push, deploy, alteração de domínio, envio de mensagem, criação de lead ou mutação em serviço externo sem autorização explícita.
- Não misture fatos, assets, copy, credenciais, contatos ou decisões de outros clientes da Freitas.Lab.
- O código e o runtime observado têm precedência sobre documentação antiga. Quando houver divergência, corrija a documentação no mesmo trabalho autorizado.

## Identidade do projeto

- Repositório remoto: `https://github.com/freitassph/lp-drbarcellos`
- URL pública real: `https://drbarcellos.vercel.app`
- Branch padrão: `main`
- Tipo: landing page médica pública, estática e single-page.
- Idioma atual: português brasileiro (`pt-BR`).
- Profissional apresentado pela página: Dr. Warllon Barcellos.
- Área comunicada: saúde e desenvolvimento infantil, sem especialidade médica anunciada.
- Público inferido pela copy: familiares e responsáveis por crianças que procuram avaliação e acompanhamento.
- Direção visual declarada: `Silent Luxury`, com linguagem editorial, clínica e acolhedora.
- Conversão primária real: iniciar contato administrativo pelo WhatsApp.
- Modalidades exibidas: teleconsulta, São José de Ubá/RJ e Miracema/RJ.

As informações acima descrevem o que o código publica. Elas não constituem verificação independente de identidade, CRM, RQE, titulação, especialidade, endereço, disponibilidade, segurança de plataforma ou conteúdo clínico.

## Contrato real de conversão

A landing page não contém agenda, formulário, backend, CRM, confirmação de horário ou telemedicina embutida.

1. CTAs do header e do hero fazem scroll para `#agendamento`.
2. Os cards de atendimento e os links do footer abrem URLs `wa.me` em nova aba.
3. As URLs carregam mensagens pré-preenchidas para online, São José de Ubá ou Miracema.
4. O clique representa apenas início de contato ou pedido de agendamento.
5. Nunca descreva esse fluxo como horário reservado, consulta confirmada ou atendimento iniciado.

Não clique nem envie mensagens em testes automatizados sem autorização. Valide o `href`, o número, o texto codificado, `target="_blank"` e `rel="noopener noreferrer"` sem produzir efeito externo.

## Estado técnico atual

### Stack efetiva

- React `18.x` e React DOM `18.x` declarados em `package.json`.
- TypeScript em modo estrito, sem emissão, configurado em `tsconfig.json`.
- Vite `5.x` com `@vitejs/plugin-react`.
- Lucide React para ícones.
- Tailwind CSS carregado no navegador por `https://cdn.tailwindcss.com`.
- Tokens, animações, breakpoints e estilos globais definidos inline em `index.html`.
- Google Fonts para `Montserrat` e `Playfair Display`.

Não existe atualmente:

- backend ou API própria;
- roteador;
- state manager global;
- banco de dados;
- autenticação;
- formulário ou campo de entrada;
- analytics, pixel, tag manager ou session replay;
- cookie próprio, `localStorage` ou `sessionStorage` usado pela aplicação;
- variável de ambiente obrigatória;
- suíte de testes, lint script ou CI versionada;
- configuração local de deploy, domínio, `vercel.json` ou workflow GitHub Actions;
- lockfile versionado.

### Tailwind atual

A UI depende do CDN e da configuração inline de `index.html`; não existe dependência Tailwind local, `tailwind.config.*`, arquivo CSS de entrada ou pipeline PostCSS conectado ao app. Migrar do CDN é uma mudança arquitetural e visual, não uma limpeza automática.

## Mapa de arquivos

| Arquivo | Responsabilidade atual |
|---|---|
| `index.html` | Head, canonical, metadados de indexação/social, JSON-LD, preload da hero, links da suíte de favicon, fontes, Tailwind CDN, tokens, animações, estilos globais e elemento `#root`. |
| `index.tsx` | Bootstrap do React em `StrictMode`. |
| `App.tsx` | Ordem das seções, estado do header/menu e observers de scroll/reveal. |
| `components/Header.tsx` | Header fixo, navegação por âncoras e menu mobile. |
| `components/Hero.tsx` | Primeira dobra, proposta de valor, identidade, retrato e CTA interno. |
| `components/Methodology.tsx` | Três etapas da abordagem clínica comunicada. |
| `components/About.tsx` | Biografia, retrato e credenciais exibidas. |
| `components/CTA.tsx` | Cards das três modalidades e links de contato pelo WhatsApp. |
| `components/FAQ.tsx` | Accordion com quatro perguntas frequentes. |
| `components/Footer.tsx` | Marca, CRM exibido, Instagram, contatos e navegação. |
| `utils/constants.ts` | Números, mensagens e URLs de WhatsApp. |
| `public/hero.jpg` | Retrato local da hero e imagem social Open Graph/Twitter. |
| `public/sobre.jpg` | Retrato local da seção Sobre. |
| `public/favicon/` | Retrato editorial transparente e seus derivados para favicon, Apple Touch, manifest e compatibilidade legada. |
| `public/robots.txt` | Política de rastreamento restrita à home e aos assets necessários, com referência ao sitemap. |
| `public/sitemap.xml` | Sitemap de uma única URL, alinhado à canonical pública. |
| `package.json` | Dependências e scripts disponíveis. |
| `tsconfig.json` | Contrato TypeScript. |
| `vite.config.ts` | Configuração do Vite/React em modo MPA, sem fallback da home para rotas inexistentes. |
| `README.md` | Documentação operacional e de produto; deve permanecer sincronizada. |

## Arquitetura da página

Ordem renderizada por `App.tsx`:

1. `Header`
2. `Hero` — `#inicio`
3. `Methodology` — `#metodo`
4. `About` — `#sobre`
5. `CTA` — `#agendamento`
6. `FAQ` — `#faq`
7. `Footer`

O `IntersectionObserver` de `App.tsx` mantém a seção ativa do menu e adiciona classes de reveal. O listener de scroll usa `requestAnimationFrame` e considera o header em estado reduzido após 30 px. A navegação calcula offset fixo de 80 px.

Ao adicionar, remover ou renomear uma seção, sincronize obrigatoriamente:

- o `id` da seção;
- o menu desktop;
- o menu mobile;
- a navegação do footer;
- a lógica de seção ativa;
- qualquer CTA ou teste que aponte para a âncora.

## Conteúdo e claims que exigem governança

A página contém publicidade e conteúdo médico. Trate cada afirmação como dado regulado que precisa de fonte e responsável humano antes de publicação. O repositório atual não contém registro de identidade, ledger de claims, fontes clínicas, data de revisão ou aprovação CFM/CODAME.

### Identidade e credenciais exibidas

- nome `Dr. Warllon Barcellos`;
- identificação `MÉDICO` no rodapé;
- CRM-RJ `52.135959-2`;
- doutorado pela UENF;
- docência universitária;
- experiência acadêmica descrita como ampla/vasta.

A copy ativa não anuncia especialidade, RQE, foco em TEA/TDAH nem pós-graduação em Neuropediatria. Não reintroduza essas qualificações sem comprovação oficial aplicável, decisão do responsável e exibição exigida pela regulamentação vigente.

Antes de alterar ou reforçar essas informações:

- valide o nome e o CRM em fonte oficial aplicável;
- valide se a especialidade anunciada exige e possui RQE e como deve ser exibida;
- valide titulações e instituições com documento ou fonte aprovada pelo responsável;
- mantenha identidade visível, metadata e eventual schema coerentes;
- não invente RQE, cargo, especialidade, formação ou vínculo institucional ausente.

### Claims clínicos e operacionais visíveis

Entre as afirmações que exigem revisão estão:

- avaliação clínica do desenvolvimento considerando aspectos cognitivos, motores, comportamentais, familiares e escolares;
- orientações à família, escola e equipe multiprofissional com registro em prontuário quando indicado;
- consulta inicial com duração média de 60 minutos;
- atendimento exclusivamente particular e emissão de documentos para reembolso;
- encaminhamento para parceiros de excelência técnica;
- atendimento médico à distância descrito como teleconsulta;
- endereços, modalidades e disponibilidade de atendimento.

Não transforme linguagem institucional em garantia de diagnóstico, resultado, cura, precisão absoluta, disponibilidade, segurança ou reembolso. Fonte relacionada não basta: ela precisa sustentar a frase exata, no contexto exato.

## Fronteiras médicas, CFM e atendimento

- A LP deve informar e facilitar contato; não deve diagnosticar, prescrever, triar ou substituir consulta.
- Conteúdo clínico material precisa de fonte, revisor humano competente, data de revisão, limite e gatilho de revalidação.
- Ambiguidade sobre publicidade médica deve ser encaminhada para decisão humana CFM/CODAME; automação não certifica conformidade.
- Teleconsulta é uma modalidade distinta. WhatsApp é apenas o contato inicial e não é a consulta nem comprova provider, segurança ou conformidade da plataforma usada no atendimento.
- A página atende público ligado a menores. Evite coletar sintomas, diagnósticos ou detalhes da criança no primeiro contato quando não forem necessários.
- Não solicite urgências pelo WhatsApp. Se for adicionada orientação de emergência, ela deve ser aprovada pelo serviço e testada como fluxo separado.
- Os retratos do profissional são servidos localmente de `public/`. Antes de publicar novas imagens, registre origem, autorização, direitos de uso, integridade e prazo de licença.
- Não use imagem de paciente, depoimento, antes/depois ou repost sem análise específica e autorização documentada.

## Dados, privacidade e terceiros

No runtime local observado em 2026-08-11, a página não criou cookies nem chaves em storage e não renderizou formulários. Isso não significa ausência de tratamento por terceiros.

Serviços externos atuais:

- `wa.me`: destino de todos os pedidos de contato/agendamento;
- Instagram: perfis do profissional e da Freitas.Lab;
- Google Fonts: fontes remotas;
- Tailwind CDN: geração de estilos no navegador.

Os dois retratos e a imagem social são assets locais: `/hero.jpg` e `/sobre.jpg`. Eles não dependem de ImgBB nem de proxy de imagem externo.

Qualquer analytics, pixel, CRM, formulário ou intake futuro exige, antes da implementação:

- mapa de campos e eventos;
- finalidade e necessidade de cada dado;
- classificação de dado pessoal/sensível;
- destino, operadores e acessos;
- retenção, correção e exclusão;
- decisão humana sobre base legal aplicável;
- garantia de que sintomas, diagnósticos e interesse de saúde não vazem para URL, analytics, logs ou publicidade.

Não registre em logs, screenshots, issues ou documentação dados de pacientes, responsáveis, conversas de WhatsApp ou inferências de saúde.

## Sistema visual atual

### Conceito

O código implementa uma estética editorial de luxo silencioso: muito espaço em branco, serifas de alto contraste, navy profundo, verde sálvia, retratos verticais e animações lentas. Preserve essa direção em correções pontuais; mudanças de identidade exigem decisão explícita.

### Tokens principais

Definidos em `index.html`:

| Token | Valor |
|---|---|
| `med-navy` | `#1B263B` |
| `med-sage` | `#66847D` |
| `med-offwhite` | `#F9F9F9` |
| `med-stone` | `#8C8C8C` |
| `luxury-gold` | `#C5A059` |
| `border-line` | `rgba(27, 38, 59, 0.06)` |

Tipografia:

- display/editorial: `Playfair Display`;
- corpo/navegação: `Montserrat`.

Layout:

- container amplo do hero/header: até `90rem`;
- demais seções: até `7xl`;
- breakpoint customizado `xs`: `375px`;
- divisão principal em grid de 12 colunas no desktop;
- retratos com proporções aproximadas de `3.8/5` e `3.5/5`.

Motion:

- reveal por opacity/translate;
- zoom sutil de 20 segundos no hero;
- transições longas com easing `luxury`;
- scroll suave controlado por JavaScript e CSS.

## Acessibilidade: baseline e gaps conhecidos

Não declare conformidade WCAG apenas porque o build passa. O runtime observado mostrou lacunas reais:

- o menu mobile fechado mantém o botão de fechar e seus links na ordem de tabulação;
- `Escape` não fecha o menu;
- o foco não retorna ao botão que abriu o menu;
- não há `role="dialog"`, `aria-modal`, `aria-expanded` ou `aria-controls` para o menu;
- o accordion do FAQ não expõe `aria-expanded` nem `aria-controls`;
- o FAQ remove outline sem fornecer foco visível equivalente;
- não há skip link;
- não há tratamento de `prefers-reduced-motion` para reveal, zoom e transições;
- existem textos de 6–10 px e trechos justificados, que merecem revisão de legibilidade;
- elementos decorativos e alguns ícones não têm governança ARIA explícita.

Ao tocar nesses componentes, cubra teclado, foco visível, ordem de foco, `Escape`, retorno de foco, semântica do accordion, reflow a 320 px, zoom a 200%, contraste e redução de movimento. Não esconda os gaps apenas na documentação; implemente e teste quando a correção estiver em escopo.

## SEO e compartilhamento

`index.html` usa `https://drbarcellos.vercel.app/` como canonical e `og:url`, contém title, description, diretivas de indexação, Open Graph, Twitter Card, suíte de favicon e JSON-LD. A imagem social usa o retrato local `public/hero.jpg`, publicado como `/hero.jpg`.

A arquitetura SEO deve permanecer coerente em quatro superfícies:

1. canonical e `og:url` apontam para `https://drbarcellos.vercel.app/`;
2. `public/sitemap.xml` contém somente essa URL canônica;
3. `public/robots.txt` permite a home, suas variações com query string e assets necessários à renderização, bloqueando outras rotas de conteúdo;
4. o JSON-LD descreve somente `WebSite`, `WebPage` e `ImageObject` com fatos visíveis na própria página.

O projeto usa `appType: 'mpa'` em `vite.config.ts` porque não possui roteador nem páginas internas. Preserve o retorno 404 para caminhos inexistentes; não adicione rewrite global para `index.html` sem criar primeiro uma política explícita de `noindex`, canonicalização e testes de status para cada rota.

Não reintroduza `meta keywords`: o Google Search não usa essa tag. Não adicione páginas satélite, doorway pages, conteúdo repetido por cidade, FAQ schema ou propriedades de rich results apenas para pontuação. `robots.txt` não é mecanismo de privacidade, autenticação, remoção garantida de índice nem canonicalização.

Gaps atuais que não devem ser reportados como resolvidos:

- ausência de autoria, revisor humano e data de revisão para conteúdo médico;
- ausência de comprovação versionada para identidade, CRM, titulações, vínculos e claims;
- ausência de propriedade, inspeção de URL, submissão do sitemap e métricas no Google Search Console;
- ausência de prova de indexação, ranking, rich results ou Core Web Vitals de campo após deploy.

Se alterar schema, use somente fatos visíveis e verificados. Não invente `Person`, `Physician`, `MedicalBusiness`, especialidade, RQE, organização, avaliações, horários, preço ou localização. Qualquer expansão da entidade médica exige primeiro registro de identidade e aprovação humana aplicável.

## Estado de deploy e publicação

A URL pública real informada pelo owner e observada com HTTP 200 em 2026-08-11 é `https://drbarcellos.vercel.app`. O runtime público apresentou o mesmo título, seções, imagens e links de WhatsApp do checkout analisado, sem erros de console ou requisições falhas nos cenários exercitados. O campo `homepageUrl` do GitHub também aponta para essa URL.

O repositório não contém configuração Vercel versionada, portanto o vínculo exato entre projeto Vercel e commit não pode ser inferido apenas do checkout.

- Build local verde não prova deploy.
- HTTP 200 isolado não provaria a versão correta.
- Não altere projeto, domínio ou alias na Vercel sem autorização.
- Em publicação autorizada, prove: commit selecionado, SHA remoto, status do provedor, URL final, conteúdo/asset principal e jornada de contato no runtime público.
- Registre monitoramento e rollback para o último commit seguro. Prefira `git revert` a operações destrutivas.

## Fluxo obrigatório para mudanças

### Antes de editar

1. Rode `git status --short --branch`.
2. Leia este arquivo, `README.md`, `package.json`, `index.html`, `App.tsx` e todos os componentes afetados.
3. Classifique a mudança: conteúdo, identidade, claim médico, CTA, design, acessibilidade, SEO, integração ou release.
4. Inventarie todas as superfícies equivalentes antes de alterar algo repetido.
5. Defina evidência e critério de aceite proporcionais ao risco.

### Durante a edição

- Faça a menor mudança causal suficiente.
- Preserve stack, comportamento e tokens existentes quando não forem o objeto da tarefa.
- Centralize números e mensagens de WhatsApp em `utils/constants.ts`.
- Não duplique identidade, endereço ou contato sem sincronizar todas as ocorrências.
- Não adicione dependência sem justificar necessidade, versão e impacto no bundle.
- Não exponha segredos; o projeto não usa variáveis de ambiente no estado atual.
- Não converta pedido de contato em promessa de agendamento.

### Validação mínima

O projeto não possui lockfile; `npm ci` não é aplicável. Depois de instalar dependências com npm, rode:

```bash
npm run build
npx tsc --noEmit
```

Não existem scripts de lint ou testes hoje. Se a mudança incluir lógica não trivial, adicione cobertura adequada em vez de afirmar que testes inexistentes passaram.

Na resolução instalada em 2026-08-11, o npm reportou 2 vulnerabilidades, sendo 1 moderada e 1 alta. A ausência de lockfile impede reproduzir e triar esse resultado de forma determinística com `npm audit`. Não rode `npm audit fix --force` como correção automática; primeiro identifique pacote, cadeia, explorabilidade, versão segura e regressões.

Para alterações visuais ou interativas, valide pelo menos:

- desktop `1440×1000`;
- tablet em largura intermediária;
- mobile `390×844` e reflow próximo de 320 px;
- navegação por âncoras e offset do header;
- menu mobile aberto/fechado, teclado, `Escape` e retorno de foco;
- accordion do FAQ;
- CTAs e URLs de WhatsApp sem enviar mensagem;
- imagens, fontes, console e falhas de rede;
- ausência de overflow horizontal;
- redução de movimento quando implementada.

Use `domcontentloaded` e asserts de UI/rota para browser QA; não dependa de `networkidle` em páginas com recursos externos persistentes.

### Encerramento

- Revise `git diff --check`, `git diff --stat` e o diff completo.
- Confirme que nenhum arquivo fora do escopo foi alterado.
- Atualize `README.md` e este `AGENTS.md` quando arquitetura, comandos, contatos, claims, seções, integrações ou deploy mudarem.
- Separe no relato final: código local, runtime local, Git remoto, deploy externo, decisões humanas pendentes e blockers.

## Backlog conhecido, não autorizado automaticamente

Estes itens foram observados e devem orientar futuras tarefas; sua existência não amplia o escopo atual:

1. Ausência de lockfile e instalação não determinística.
2. Ausência de testes, lint e CI.
3. Instalação atual reporta 1 vulnerabilidade moderada e 1 alta, ainda sem triagem determinística.
4. Tailwind em CDN sem pipeline CSS local.
5. Gaps de teclado/foco/ARIA no menu mobile e FAQ.
6. Ausência de reduced-motion.
7. Textos muito pequenos em metadados visuais.
8. Claims médicos e de credenciais sem ledger/fontes/revisão versionados.
9. Ausência de registro oficial versionado para as titulações acadêmicas ainda exibidas.
10. Modelo e provider da teleconsulta não documentados no repositório.
11. Ausência de página/aviso de privacidade, limites do WhatsApp e orientação de urgência.
12. SEO sem canonical, `og:url`, JSON-LD, robots e sitemap.
13. Estratégia de deploy e vínculo provider/commit não documentados no repositório.

## Definição de pronto

Uma tarefa só está pronta quando:

- o comportamento solicitado foi implementado no escopo correto;
- build e typecheck aplicáveis passaram;
- o runtime relevante foi observado quando a mudança é visual/interativa;
- claims, identidade e dados possuem decisão humana quando aplicável;
- nenhuma conversão externa foi executada sem autorização;
- riscos residuais e verificações não realizadas foram declarados;
- documentação e código estão coerentes;
- publicação só é declarada se o provedor e a URL pública foram verificados separadamente.
