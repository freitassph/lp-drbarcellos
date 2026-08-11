# Design Brief — Favicon Dr. Warllon Barcellos

## Context

O objetivo é substituir o favicon tipográfico provisório por uma imagem autoral e reconhecível, alinhada à landing page do Dr. Warllon Barcellos. O público inclui famílias que acessam a página em navegadores desktop e mobile. O ativo deve identificar o médico na aba, em favoritos, atalhos e superfícies de sistema sem alterar a interface da página. O proprietário funcional é o projeto Dr. Barcellos; a produção e a revisão técnica são da Freitas.Lab.

## Constraints

- Uso web em português do Brasil, com leitura entre 16 e 512 px.
- Fundo integralmente transparente e cantos com alfa zero.
- Contraste observável em chrome claro e navy escuro.
- Retrato baseado exclusivamente em `public/hero.jpg`, já fornecido no projeto.
- Nenhum brasão, texto, inicial, símbolo médico, promessa clínica ou qualificação profissional.
- Exportação em PNG RGBA, ICO multirresolução, Apple Touch e Web App Manifest.
- A ilustração deve preservar identidade e aparência profissional sem se apresentar como fotografia documental.

## Acceptance

O ativo é aceito quando: o rosto permanece reconhecível; o recorte não contém chroma, halo verde perceptível ou fundo opaco; os quatro cantos são transparentes; os tamanhos 16, 32, 48, 180, 192 e 512 existem com dimensões corretas; `index.html` e o manifest apontam para arquivos reais; a comparação clara/escura confirma leitura; build e runtime local carregam os arquivos sem erro.
