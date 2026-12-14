# Cara de Rica — status (atualizado em 04/12/2026)

Fontes, em ordem de prioridade:
1. Este arquivo (decisões da usuária + o que já existe).
2. `plano-original.md`: O QUE sai em cada dia (cópia do doc original).
3. `plano-compacto.md`: resumo para produzir rápido.
4. `guia-postagem-original.md`: horários e textos de Stories de 02 a 13/12 (arquivos antigos, não usar).

## Decisões da usuária (valem por cima do plano)
- **Sem dados reais (12/12)**: a conta ainda não tem seguidores, então não existem resultados de enquetes, quizzes ou comentários. Nenhuma peça pode citar número, porcentagem, "X pessoas responderam" ou depoimento. Peças do plano que dependem desses dados (Post 3, Post 6, Post 12) ficam paradas até a usuária autorizar uma versão sem dados.
- **Calendário deslocado em 1 dia (12/12)**: a usuária não conseguiu postar a sexta 11/12. Nada muda nos conteúdos; só a data. As peças e os Stories de 11/12 saem no sábado 12/12, nos mesmos horários, e cada dia seguinte anda um dia. As peças com data fixa no texto mantêm a data do plano (verão 21/12, Natal 24 e 25/12, virada 31/12, Desafio 4/jan e os Stories de 17/12, 21/12, 24/12, 28/12, 31/12, 01/01 e 03/01). Para isso, o domingo 20/12 absorve o atraso: de 21/12 em diante vale o calendário do plano original, sem mudança.

## Calendário de 12 a 21/12 (conteúdo do plano, data nova)
| Data nova | Peças (horário do plano) | Era |
|---|---|---|
| Sáb 12/12 | Reel 3 Mito ou Verdade parte 2 12h (IG) e 19h (TikTok); Stories 09h quiz, 14h dica teste, 20h "quantas você acertou?" | Sex 11/12 |
| Dom 13/12 | Post 3 resultado da semana 10h (IG) e 19h (TikTok); Stories 09h enquete "Qual passo você mais pula?", 14h dica "limpe antes de dormir" | Sáb 12/12 |
| Seg 14/12 | Story 20h enquete tipo de pele (prepara o Reel 4) | Dom 13/12 |
| Ter 15/12 | Reel 4 Quiz tipo de pele 19h (IG e TikTok); Story 20h aviso do quiz no ar (A, B ou C) | Seg 14/12 |
| Qua 16/12 | Post 4 Antes e depois da rotina 12h (IG) e 19h (TikTok) | Ter 15/12 |
| Qui 17/12 | Reel 5 Isso ou Aquilo 19h (IG e TikTok); Story 20h contagem até o verão (data fixa) | Qua 16/12 |
| Sex 18/12 | Post 5 "O verão começa em 21/12" 12h (IG) e 19h (TikTok) | Qui 17/12 |
| Sáb 19/12 | Reel 6 Niacinamida 12h (IG) e 19h (TikTok) | Sex 18/12 |
| Dom 20/12 | Post 6 resultado do quiz 10h (IG) e 19h (TikTok); Stories do sábado do plano (19/12) | Sáb 19/12 |
| Seg 21/12 em diante | Igual ao plano original (Reel 7 em 21/12 19h, Post 8 Natal em 24/12, Post 11 em 31/12, Post 12 em 02/01...) | — |

Pontos de atenção: Post 3 e Post 6 saem num domingo (o plano não tinha post de feed no domingo). Os Stories originais do domingo 20/12 ("domingo de skincare") ficam de fora para o sábado 19/12 caber ali. Post 3 continua dependendo do número real da enquete e das perguntas da caixinha; Post 6, dos comentários A/B/C do Reel 4 (agora em 15/12, então o Post 6 em 20/12 tem 5 dias de comentários).
- Visual v1 (theme.ts, Backdrop + Ripples, Icons.tsx, estrutura do Reel1.tsx). Sem bolhas.
- Só efeitos sonoros, sem música. Sem preço (R$) em nenhuma peça. Entrega só com som. Sem prévia.
- Arquivos do "guia de postagem por dia" e do vídeo de teste antigo: visual anterior, não usar.

## O que já existe (visual v1)
| Dia | Peça | Arquivo / composição | Situação |
|---|---|---|---|
| 02/12 | Story apresentação, convite, Comece aqui (3), carrossel | `StoriesLancamento`, `StoriesComeceAqui`, `CarrosselComeceAqui` | pronto |
| 03/12 | Stories enquete 09h + aviso 20h | `CaraDeRicaStory-enquete-0312`, `-aviso-0312` | pronto |
| 04/12 | Reel Mito ou Verdade parte 1 | `CaraDeRicaMito-parte1` + `timelines/caradericaskincare-mito-parte1.json` | **postado 04/12 12h** |
| 04/12 | Story convite ao Reel 14h | `CaraDeRicaStory-convite-0412` | pronto |
| 05/12 | Story dica de sábado | `CaraDeRicaStory-dica-0512` | pronto |
| 06/12 | Story caixinha 20h | `CaraDeRicaStory-caixinha-0612` | pronto |
| 07/12 | Reel 1 + Stories 09h enquete, 14h bastidor, 20h no ar | `CaraDeRicaReel1`, `-enquete-0712`, `-aviso-0712` | pronto |
| 08/12 | Post 1 (IG + TikTok) + Story dica 09h | `CaraDeRicaPost1-ig/tt`, `CaraDeRicaStory-dica-0812` | pronto |
| 09/12 | Reel 2 + Stories 09h quiz, 14h bastidor, 20h no ar | `CaraDeRicaReel2`, `-quiz-0912`, `-aviso-0912` | pronto (20h corrigido em 04/12) |
| 11/12 | Reel 3 Mito ou Verdade parte 2 + Stories 09h quiz "Esfoliar todo dia...", 14h dica teste, 20h "Quantas você acertou?" | `CaraDeRicaMito-parte2` + `timelines/caradericaskincare-mito-parte2.json`, `CaraDeRicaStory-quiz-1112`, `-dica-1112`, `-aviso-1112` | pronto (11/12) |
| 13/12 | Stories 09h enquete "Qual passo você mais pula?" e 14h dica "Cansada? Limpe mesmo assim." (era 12/12) | `CaraDeRicaStory-enquete-1312`, `-dica-1312` | pronto (13/12). Dica com outro ângulo para não repetir a de 05/12. Post 3 continua parado |
| 13/12 | Post 3 versão sem dados "Você sabe a ordem da sua rotina?" (IG 10h, TikTok 19h), autorizada pela usuária em 13/12 | `CaraDeRicaPost3-ig/tt` (`CarrosselDuvidas.tsx`) | pronto (13/12). Sem número de respostas: retoma a pergunta da enquete e responde 3 dúvidas comuns |
| 14/12 | Story 20h enquete "Qual é o seu tipo de pele?" (era 13/12 20h), figurinha Oleosa / Seca / Mista / Não sei; rodapé chama o Reel 4 de 15/12 19h | `CaraDeRicaStory-enquete-1412` | pronto (14/12) |
| 14/12 | Reel fora do plano "Siga esta conta se você..." (IG e TikTok 19h), pedido pela usuária para atrair as primeiras seguidoras; sem número, sem preço, chama o quiz de 15/12 | `CaraDeRicaReelSiga` + `timelines/caradericaskincare-reel-siga.json` | pronto (14/12) |
| — | Capas de destaque: Comece aqui, Quiz, Mitos, Rotina, Dúvidas, App | `CaraDeRicaDestaque-*` | pronto |

## Conflitos resolvidos em 04/12
- **09/12 20h**: a enquete "Você sabia que a rotina tem ordem?" repetia a enquete de 10/12 09h ("Você sabe a ordem da sua rotina?"), que é o dado do Post 3. Trocada por "Você sabia? Um produto novo por vez." (figurinha Sabia / Não sabia), que é a regra de ouro do Reel 2.
- **11/12 09h**: o guia antigo usa o quiz "Pele oleosa não precisa de hidratante?", que é a afirmação 1 da parte 1, já postada. Trocar por uma pergunta nova que não entregue as respostas da parte 2 (sugestão: "Esfoliar todo dia deixa a pele mais lisa?" → Mito).
- **Reel 3 (11/12)**: usar o mesmo modelo da parte 1 postada (`MitoVerdade.tsx`), só com o JSON novo. Afirmações da tabela do plano original (quanto mais produtos / oleosa desidratada / uma aplicação de protetor / teste em área pequena), gabarito mito, verdade, mito, verdade.
- **Destaques**: o plano tem 6 (Comece aqui, Quiz, Mitos, Rotina, Dúvidas, App). Faltavam Rotina e App; feitos. App só entra quando a página de vendas estiver pronta.
- **Preço e música** do plano original: ignorados (decisão da usuária). Post 9 (26/12, "Quanto custa...") precisa de outro ângulo.

## Ainda falta produzir
Stories de 10 a 13/12: horários e textos do guia de postagem (`guia-postagem-original.md`), refeitos no visual v1.

| Dia | Peça | Depende de |
|---|---|---|
| Qui 10/12 | Post 2 protetor solar (IG + TikTok); Stories 09h enquete "Você sabe a ordem da sua rotina?", 14h dica "2 dedos de protetor", 20h convite do carrossel | — |
| Sáb 12/12 | Post 3 resultado da semana (IG + TikTok); Stories 09h enquete "Qual passo você mais pula?", 14h dica "limpe antes de dormir" | Post 3: número real da enquete de 10/12 e 3 perguntas da caixinha |
| 14 a 20/12 | Semana 2: Reel 4, Post 4, Reel 5, Post 5, Reel 6, Post 6 + Stories | Post 6: comentários A/B/C do Reel 4 |
| 21/12 a 02/01 | Semanas 3 e 4 | — |
