# Design Decision Ledger

| Item | Decision | Rationale | Evidence |
|---|---|---|---|
| 1 | Abandonar a rota `WB` | Os quatro monogramas pareceram tipografia genérica e receberam rejeição explícita do usuário. | `candidates/candidate-contact-sheet.png` |
| 2 | Usar retrato pictórico do médico | A imagem conecta diretamente o favicon ao principal ativo visual da LP. | `public/hero.jpg` e `candidates/portrait-final-green.png` |
| 3 | Adotar ilustração editorial | O tratamento preserva reconhecimento sem fingir ser a fotografia original. | `candidates/portrait-final-transparent.png` |
| 4 | Trocar chroma magenta por verde | O magenta contaminou tons de pele; o verde preservou rosto, cabelo, navy e jaleco. | histórico em `prompt-archive.md` e recorte final |
| 5 | Manter fundo totalmente transparente | Garante integração com abas claras e escuras sem círculo ou placa artificial. | alfa RGBA e quatro cantos zerados no master |
| 6 | Exportar suíte multirresolução | Navegadores e atalhos escolhem tamanhos distintos; um único master não cobre todas as superfícies. | `public/favicon/` e `asset-manifest.json` |
| 7 | Usar retrato em claro e escuro sem variantes | Pele, cabelo, navy e jaleco oferecem âncoras complementares em ambos os contextos. | `favicon-contrast-sheet.png` |
