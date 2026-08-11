# Dr. Barcellos Favicon — Prompt Archive

Data: 2026-08-11  
Uso: favicon e atalhos da landing page  
Aspect ratio: 1:1  
Modelo: ferramenta OpenAI `image_gen`; identificador exato não exposto  
Seed: não exposta pela ferramenta  
Referência principal: `/Users/freitass_ph/Developer/freitas.lab/clientes/lp/lp-Barcellos/public/hero.jpg`

## Linhagem de geração

| Rodada | ID/arquivo de origem | Direção | Resultado |
|---|---|---|---|
| 1 | `exec-e7741630-813c-47fe-adad-adfc7a4236ea.png` | Monograma `WB`, navy, dourado e sálvia | Rejeitado: tipografia genérica |
| 2 | `exec-0b09bf8a-d750-4819-855d-f347f18cb04d.png` | Ligatura com haste compartilhada | Rejeitado: baixa distinção em escala |
| 3 | `exec-996ab801-ee77-4466-beeb-9f57a47ecf53.png` | Ligatura editorial | Rejeitado: composição pouco coesa |
| 4 | `exec-0a56c2e7-4c54-41b4-96f8-5af6074d74a0.png` | Contraste dividido por letra | Rejeitado pelo usuário junto da rota tipográfica |
| 5 | `exec-810b2522-b176-4dd8-a1b6-84978f036cf0.png` | Símbolo abstrato de acolhimento | Rejeitado internamente: linguagem institucional genérica |
| 6 | `exec-8de76803-de49-4cdc-9013-7d7f1f7865f9.png` | Primeiro retrato editorial | Refinado por falta de respiro |
| 7 | `exec-367b91c0-545b-4cae-9fb8-d7863cc118e4.png` | Retrato com base curva, chroma magenta | Substituído: recorte interferiu em tons de pele |
| 8 | `exec-ba0a1e3f-3cc7-467b-aaf9-2f2271d15017.png` | Retrato final, chroma verde | Selecionado e integrado |

## Prompt final exato

```text
Recreate the refined editorial portrait icon from the second reference while preserving the exact identity from the first authorized photograph.

Final favicon master: recognizable same physician, calm warm expression, dark hair, natural skin tone, white medical coat, deep navy collar and tie. Sophisticated hand-painted editorial illustration, human and premium, not cartoonish. No coat crest, embroidery, text, logo, or insignia.

Composition: square canvas; compact centered head-and-shoulders bust; full head and both shoulder silhouettes visible; lower bust finishes in a clean shallow curved silhouette; no hard rectangular crop. Leave 8–10% empty clearance around the full subject on all four sides. Strong facial focal point and simplified detail for readability at 32×32.

Critical chroma requirement: use a perfectly flat, uniform, exact solid #00FF00 pure green background from edge to edge. There must be no green anywhere in the subject. No gradient, variation, texture, vignette, shadow, glow, reflection, scenery, room, mockup, or depth in the background.

No text, initials, monogram, watermark, badge, medical cross, caduceus, stethoscope, objects, hands, or extra people.
```

## Negative prompt and constraints

As restrições negativas estão incorporadas ao prompt final: sem texto, iniciais, brasão, bordado, marcas, símbolos médicos, objetos, pessoas adicionais, fundo cênico, gradiente, sombra, brilho ou 3D. A cor de chave `#00FF00` foi proibida no sujeito.

## Parameters and post-processing

- Saída gerada: 1254 × 1254 px, RGB, fundo verde.
- Recorte: `remove_chroma_key.py --auto-key border --soft-matte --transparent-threshold 24 --opaque-threshold 92 --edge-contract 1 --spill-cleanup`.
- Master: 1024 × 1024 px RGBA, composição a 960 px centralizada com 32 px externos.
- Derivados: Lanczos em 512, 192, 180, 48, 32 e 16 px; nitidez leve nas três menores dimensões.
