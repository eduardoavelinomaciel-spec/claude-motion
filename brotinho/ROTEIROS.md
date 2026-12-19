# Brotinho de Mãe — Plano de Posts Atômicos e Reels (5 semanas)

Plano único da Brotinho de Mãe, copiado do doc "Plano de Posts Atômicos e Reels (5 semanas)" com os ajustes de 04/12 (abaixo). Fica no branch `main` (decisão de 17/12: um branch só). Não abrir o doc original nem outros branches: se algo divergir, vale este arquivo. Como produzir: `brotinho/COMANDOS.md`.

## Ajustes de 04/12 (decididos pela dona do perfil)

1. Até 04/12 só o Reel 1 (qua 02/12) foi postado. O Reel 2 sai na sex 04/12 às 20:00, como no doc.
2. Do sáb 05/12 em diante, Reels e carrosséis seguem as datas e horários do doc sem mudança.
3. Stories: já foram postados o S1 Apresentação e o S4 Por dentro do app. Para mudar o mínimo, o sáb 05/12 (que era do S4) recebe o S3 Lembrete de cuidado, e o resto segue o doc: dom 06 S5, seg 07 S6, ter 08 S7. Depois o ciclo recomeça toda semana como no doc (qua S1, qui S2, sex S3, sáb S4, dom S5, seg S6, ter S7). O S2 Rotina real estreia na qui 10/12.
4. Mensagem do app: o Mamãe Nutre é sobre aumentar a produção de leite, e as peças do app dizem isso: "14 guias, receitas e chás para aumentar a produção de leite" (sem o número de receitas e chás). Continua proibido prometer cura, prazo ou resultado garantido. (O aviso médico foi retirado em 13/12, ver abaixo.)

## Ajustes de 12/12 (decididos pela dona do perfil)

1. A sex 11/12 não foi postada. Do conteúdo de sex 11/12 em diante, tudo passa um dia para frente, sem mudar texto, peça, legenda nem horário: o que era de sex 11/12 sai no sáb 12/12, o de sáb 12/12 no dom 13/12, e assim por diante até o Carrossel 12, que sai no sáb 02/01. Os Stories seguem a mesma regra.
2. As datas abaixo já estão com o ajuste. As peças de feriado mantêm o conteúdo e o dia novo (a reciclagem da véspera de Natal sai na sex 25/12, o Carrossel 9 de Natal no sáb 26/12, o Carrossel 12 de ano novo no sáb 02/01).

## Ajustes de 13/12 (decididos pela dona do perfil)

1. **Sem aviso médico em nenhum conteúdo**: nem na tela, nem em slide, nem em legenda, nem em resposta pronta (“Conteúdo informativo. Não substitui orientação médica.” e variações saem de tudo). O Story S4 sai sem o aviso na tela (`BrotinhoS4`); a versão com aviso fica como `BrotinhoS4v3`, e a peça `BrotinhoS4Aviso` não é mais postada (arquivos antigos preservados). Continua valendo: não prometer cura, prazo ou resultado garantido, e dúvida de saúde nos comentários segue com a resposta de procurar médico ou consultora de amamentação.

## Ajustes de 14/12 (decididos pela dona do perfil)

1. **O perfil é para todas as mães**, não só para mães de primeira viagem. Nenhuma peça nova fala só com a mãe de primeira viagem nem usa #maedeprimeiraviagem: os textos falam com “mãe”/“mamãe” em geral, e a hashtag vira #vidademae. O que já foi entregue não muda (o Reel extra de seg 14/12 fica como está).
2. **Personagem principal clara a partir de ter 15/12**: é a morena recolorida com pele clara e cabelo castanho (opção `"mae": "clara"`, feita em 14/12; a decisão de usar a do Reel 1 original, `"branca"`, foi trocada no mesmo dia e ela fica guardada em `src/brotinho/v1/Mom.tsx`). Toda peça nova, conforme for pedida, leva `"mae": "clara"` (no JSON de `reels/`/`stories/`, e nas props de BrotinhoFundo e BrotinhoSlide em `semana-04-09.json`). A morena continua sendo o padrão do código para que as peças até 14/12 saiam iguais se forem geradas de novo; nada entregue é refeito. Os Stories do ciclo (S1 a S7) de 15/12 em diante são gerados de novo com a clara, em arquivo novo do dia; as peças feitas à mão (BrotinhoS2, BrotinhoS3, BrotinhoS4) ainda precisam receber a opção `mae` quando forem usadas. As reciclagens de Reels podem manter a morena.

3. **Menos Stories, mais Reels no Instagram, mais posts no TikTok** (perfil ainda sem seguidoras: quase ninguém vê Stories, e Reels e TikTok são onde se é descoberta). Vale de ter 15/12 em diante, sem mudar o resto do plano (datas, horários e textos das peças já planejadas continuam):
   - **Stories: 1 por dia** (o clipe do ciclo S1 a S7, com o sticker do dia, de manhã, 08h às 10h). Saem os Stories de tarde e noite (resposta, caixinha, “Saiu vídeo/post novo”).
   - **Reels no Instagram: de 3 para 5 por semana.** Os 3 Reels de sempre mais 2 Reels extras por semana, nos dias de carrossel, às 19:00: o conteúdo é o do carrossel do dia (mesmos textos, mesma legenda adaptada), feito como Reel em `reels/` para não criar roteiro novo. Na semana 2: Reel do Carrossel 4 na ter 15/12 e do Carrossel 5 na qui 17/12, e assim por diante. As reciclagens de fim de ano continuam.
   - **TikTok: de 3 para 8 posts por semana.** Os 5 Reels do Instagram, mais os 3 carrosséis postados no modo foto/carrossel do TikTok (mesmos slides, sem produção nova), no mesmo dia do Instagram.
4. **Os 14 guias do app são de amamentação** (e não só de produção de leite). Peças novas dizem “14 guias de amamentação, receitas e chás para aumentar a produção de leite”. O Carrossel 4 e o Reel extra de ter 15/12 já saem assim; o que foi entregue antes não muda.

## Status de produção (atualize ao entregar)

| Data | Hora | Peça | Como gerar | Status |
|---|---|---|---|---|
| Qua 02/12 | 19:00 | Reel 1 | BrotinhoR01 | postado |
| Até 04/12 | dia | Story S1 Apresentação | — | postado |
| Até 04/12 | dia | Story S4 Por dentro do app | BrotinhoS4 | postado |
| Sex 04/12 | 20:00 | Reel 2 Primeiras semanas | BrotinhoR02 | feito (`entregas/sex-04-12/`), postar hoje |
| Sex 04/12 | dia | Fundo da caixinha de dúvidas (S4) + aviso | BrotinhoFundo, BrotinhoS4Aviso | feito (fundo em `entregas/sex-04-12/`, aviso em `entregas/brotinho-s4-aviso.png`) |
| Sáb 05/12 | 19:00 | Reel 3 Já cuidou de você hoje? | `reels/r03.json` | feito (`entregas/sab-05-12/`) |
| Sáb 05/12 | manhã | Story S3 Lembrete de cuidado, com a enquete no próprio clipe | BrotinhoS3 | feito (`entregas/sab-05-12/`; o fundo de enquete parado era repetido e foi para `entregas/versoes-anteriores/`) |
| Sáb 05/12 | noite | Story: compartilhar o Reel 3 (fundo noturno “Saiu vídeo novo”) | BrotinhoFundo | feito (`entregas/sab-05-12/`) |
| Dom 06/12 | dia | Story S5 Mito ou verdade + resposta + caixinha | `stories/s5.json` + stills | feito (`entregas/dom-06-12/`) |
| Seg 07/12 | 12:00 | Carrossel 1 | BrotinhoSlide ×6 | feito (`entregas/seg-07-12/`) |
| Seg 07/12 | dia | Story S6 Bastidores + fundo enquete | `stories/s6.json` + still | feito (`entregas/seg-07-12/`) |
| Ter 08/12 | 12:00 | Reel 4 | `reels/r04.json` | feito (`entregas/ter-08-12/`) |
| Ter 08/12 | dia | Story S7 Carinho da noite + story final | `stories/s7.json` + still | feito (`entregas/ter-08-12/`) |
| Qua 09/12 | 20:00 | Carrossel 2 | BrotinhoSlide ×6 | feito (`entregas/qua-09-12/`) |
| Qua 09/12 | dia | Story S1 Apresentação (ciclo 2) + caixinha | `stories/s1.json` + still | feito (`entregas/qua-09-12/`) |
| Qui 10/12 | 21:00 | Reel 5 3h da manhã | `reels/r05.json` | feito v3 (`entregas/qui-10-12/`: celular inteiro na tela, frase “Um apoio para as noites de dúvida.”, última tela “É só comentar APP” 3 s mais longa, 19,5 s no total; v1 e v2 em `entregas/versoes-anteriores/` e `reels/r05-v1.json`, `reels/r05-v2.json`) |
| Qui 10/12 | dia | Story S2 Rotina real (estreia) | BrotinhoS2 | feito (`entregas/qui-10-12/`) |
| Sáb 12/12 | 13:30 | Carrossel 3 3 mitos que dão culpa | BrotinhoSlide ×6 | feito (`entregas/sab-12-12/`) |
| Sáb 12/12 | dia | Story S3 Lembrete de cuidado (ciclo 2) + story “Saiu post novo” do Carrossel 3 | BrotinhoS3 + BrotinhoFundo | feito (`entregas/sab-12-12/`; S3 re-renderizado como master de upload, v1 em `entregas/versoes-anteriores/brotinho-s3-v1-ate-10-12.mp4`) |
| Dom 13/12 | 19:00 | Reel 6 3 coisas antes de amamentar | `reels/r06.json` | feito (`entregas/dom-13-12/`, 19 s com a última tela segurando 3 s) |
| Dom 13/12 | dia | Story S4 Por dentro do app (ciclo 2, sem aviso médico) + story “Saiu vídeo novo” do Reel 6 (caixinha “O que você acrescentaria?”) | BrotinhoS4 + BrotinhoFundo | feito (`entregas/dom-13-12/`; S4 sem aviso desde 13/12; versões com aviso em `entregas/versoes-anteriores/brotinho-s4-ate-12-12.mp4` e `entregas/versoes-anteriores/dom-13-12-com-aviso/`) |
| Seg 14/12 | 19:00 | Reel extra (fora do plano) “Mãe de primeira viagem? Este perfil é para você”, para ganhar seguidores + story “Saiu vídeo novo” | `reels/rx01.json` + BrotinhoFundo | feito (`entregas/seg-14-12/`, 18 s com a última tela segurando 3 s) |
| Seg 14/12 | dia | Story S5 Mito ou verdade (ciclo 2) + resposta à tarde + caixinha à noite (dia só de Stories: com o ajuste de 12/12 não há Reel nem carrossel na seg 14/12) | `stories/s5.json` + stills | feito (`entregas/seg-14-12/`) |
| Ter 15/12 | 12:00 | Carrossel 4 Por dentro do app Mamãe Nutre (Instagram + TikTok em modo foto), personagem clara | BrotinhoSlide ×6 (`"mae": "clara"`) | feito v2 (`entregas/ter-15-12/`; slide 4 diz “14 guias de amamentação”; v1 em `entregas/versoes-anteriores/ter-15-12-v1/`) |
| Ter 15/12 | 12:00 | Capa animada do Carrossel 4 (só Instagram: vai no lugar do slide 1; no TikTok fica o slide 1 em PNG) | BrotinhoSlideCapa (`sh scripts/brotinho.sh capa`) | feito (`entregas/ter-15-12/brotinho.ter15-carrossel-4-12h-slide1-animada.mp4`, loop de 6 s sem som) |
| Ter 15/12 | 19:00 | Reel extra do Carrossel 4 (Instagram + TikTok), personagem clara | `reels/rc04.json` | feito v2 (`entregas/ter-15-12/`, 19,2 s com a última tela segurando 3 s; v2 de 14/12: “guias de amamentação”; v1 em `entregas/versoes-anteriores/ter-15-12-v1/` e `reels/rc04-v1.json`) |
| Ter 15/12 | 08h às 10h | Story S6 Bastidores (ciclo 2, personagem clara), caixinha “Qual vídeo você quer ver?” | `stories/s6c.json` | feito (`entregas/ter-15-12/`; o `stories/s6.json` da morena fica como está) |
| Qua 16/12 | 15:00 | Reel 7 Um chá simples para a sua rotina de mãe (Instagram + TikTok), personagem clara | `reels/r07.json` | feito (`entregas/qua-16-12/`, 19,6 s com a última tela segurando 3 s; “Dois minutos só seus também contam.” é a tela de destaque, logo antes do “Comente APP”) |
| Qua 16/12 | 08h às 10h | Story S7 Carinho (ciclo 2, personagem clara, cenário de dia porque sai de manhã), caixinha “uma palavra de carinho para outra mãe” | `stories/s7c.json` | feito (`entregas/qua-16-12/`; o `stories/s7.json` noturno da morena fica como está) |
| Qui 17/12 | 20:00 | Carrossel 5 Checklist da bolsa de passeio (Instagram + TikTok em modo foto), personagem clara | BrotinhoSlide ×6 (`"mae": "clara"`) | feito v2 (`entregas/qui-17-12/`; v1 “peço ajuda” repetia o Reel e está em `entregas/versoes-anteriores/qui-17-12-carrossel5-v1/`) |
| Qui 17/12 | 20:00 | Capa animada do Carrossel 5 (só Instagram: vai no lugar do slide 1; no TikTok fica o slide 1 em PNG) | BrotinhoSlideCapa | feito (`entregas/qui-17-12/brotinho.qui17-carrossel-5-20h-slide1-animada.mp4`, loop de 6 s sem som) |
| Qui 17/12 | 19:00 | Reel extra do Carrossel 5 (Instagram + TikTok), personagem clara | `reels/rc05.json` | feito (`entregas/qui-17-12/`, 20,3 s com a última tela segurando 3 s) |
| Qui 17/12 | 08h às 10h | Story S1 Apresentação (ciclo 3, personagem clara), enquete “gestante ou já sou mãe” | `stories/s1c.json` | feito (`entregas/qui-17-12/`) |
| Sex 18/12 | 21:00 | Reel 8 Por dentro do app (Instagram + TikTok), personagem clara | `reels/r08.json` | feito (`entregas/sex-18-12/`, 13,5 s, sem tela de destaque; textos do plano, só com quebras de linha ajustadas) |
| Sex 18/12 | 19:00 | Reel extra (fora do plano) “Frases que toda mãe ouve nas festas de fim de ano”, para atrair visualização e seguidores (o Reel 8 já tinha sido postado na semana; fica guardado em `entregas/sex-18-12/`) | `reels/rx02.json` | feito (`entregas/sex-18-12/`, 20,6 s) |
| Sáb 19/12 | 13:30 | Carrossel 6 3 coisas que eu queria ter sabido antes de amamentar (Instagram + TikTok em modo foto), personagem clara | BrotinhoSlide ×6 (`"mae": "clara"`) | feito (`entregas/sab-19-12/`) |
| Sáb 19/12 | 13:30 | Capa animada do Carrossel 6 (só Instagram: vai no lugar do slide 1; no TikTok fica o slide 1 em PNG) | BrotinhoSlideCapa | feito (`entregas/sab-19-12/brotinho.sab19-carrossel-6-13h30-slide1-animada.mp4`, loop de 6 s sem som) |
| Sáb 19/12 | 19:00 | Reel extra “Pequenas vitórias de mãe que ninguém aplaude” (Instagram + TikTok), personagem clara; assunto diferente do carrossel e do Reel 9 de dom 20/12 | `reels/rc06.json` | feito (`entregas/sab-19-12/`, 17,3 s) |
| Sáb 19/12 | 19:00 | Reel do Carrossel 6 “3 coisas que eu queria ter sabido antes de amamentar” (pedido de 19/12: o carrossel feito como Reel de verdade, com personagem, cenas e som; Instagram + TikTok), personagem clara | `reels/rc06-carrossel.json` | feito (`entregas/sab-19-12/`, 22,9 s; o Reel “Pequenas vitórias” fica guardado para outro dia) |
| Sáb 19/12 | 08h às 10h | Story S3 Lembrete de cuidado (ciclo 3, personagem clara), enquete “já bebeu água hoje” no próprio clipe | `stories/s3c.json` | feito (`entregas/sab-19-12/`; o BrotinhoS3 da morena fica como está) |
| Dom 20/12 em diante | | Reel 9 em diante e Carrossel 7 em diante | roteiro em ROTEIROS.md, falta criar JSON | a fazer |

"a renderizar" = textos prontos em `brotinho/semana-04-09.json`, `brotinho/reels/` e `brotinho/stories/`; falta rodar o comando de `COMANDOS.md`.

## Visão geral

O plano publica 12 carrosséis atômicos e 10 Reels animados, mais 4 reciclagens dos Reels que mais funcionarem, de 2/dez/2026 a 2/jan/2027 (com o ajuste de 12/12), para levar as seguidoras ao app Mamãe Nutre. Cada peça é produzida neste repositório (status acima).

- Objetivo: vender o Mamãe Nutre construindo confiança antes do pedido de venda. De cada 5 peças, 1 fala do produto.
- Público: todas as mães (de primeira viagem ou não, de bebê pequeno ou maior) e gestantes que se sentem cansadas, com dúvidas e sozinhas na rotina da amamentação (ajuste de 14/12).
- O que o app entrega: 14 guias, receitas e chás para aumentar a produção de leite.
- Ação principal: comentar APP (ou RECEITAS, no post 10) para receber o link no direct.
- Visual: animação 2D fofa com a personagem morena e o bebê, fundo pêssego, detalhes verde-sálvia e texto marrom.

Os PDFs do projeto viraram a estrutura do plano:

| Método dos PDFs | Para que serve | Onde aparece aqui |
|---|---|---|
| T.R.V.L (Tráfego, Relacionamento, Vendas, Lucro) | Ordem do funil | Reels atraem, Stories e comentários criam relacionamento, posts com APP vendem, métricas mostram o resultado |
| Fórmula dos 3 Formatos | Feed, Stories e Reels juntos | 3 carrosséis e 3 Reels por semana, mais Stories todo dia |
| Método A.C.E | Autoridade, Conexão, Engajamento que vende | Cada peça traz um pilar marcado |
| Fórmula A.T.O.M | Atenção, Tensão, Oportunidade, Movimento | Todos os carrosséis |
| Fórmula V.E.N.D.A | Verdade, Exemplo, Nova solução, Desejo, Ação | Roteiro dos Reels, adaptada à maternidade |
| Checklists | Hook, história, prova social, CTA, música e legenda na tela | Seção final do documento |

## Regras de ouro: o que manter e o que não usar

Mantive a estrutura dos PDFs e troquei tudo o que dependia de promessa de ganho, prova inventada ou escassez falsa, porque isso derruba a conta e a confiança.

| O que os PDFs sugerem | O que o plano faz no lugar |
|---|---|
| “Imagina fazer R$ 3.000 assim” e prints de ganhos | Sem promessa de renda. O desejo vira “uma rotina com mais apoio e menos culpa” |
| Prova social com nomes como Maria, Ana e Júlia | Só prova real: o que existe no app (14 guias, receitas e chás para a produção de leite), perguntas reais que chegam e depoimentos com autorização |
| “Valor real R$ 997, hoje R$ 397” e “só até hoje” | Urgência só quando for verdadeira: uma promoção com data real que você definir. Sem isso, o plano usa “Momento” (hoje à noite, antes da próxima mamada) |
| “Resultados em 7 dias” e “vendas automáticas” | Sem prazo de resultado. A meta é constância e aprender com os números toda semana |
| “Só fica com 100% quem é sócia” | Vender o seu próprio app, o Mamãe Nutre |
| “3 meses atrás eu estava assim” | Transformação de olhar (antes: dar conta de tudo sozinha; depois: pedir ajuda), sem números |

Três regras valem para todas as peças:

- Mensagem do app: “guias, receitas e chás para aumentar a produção de leite” (ajuste de 04/12). Fora isso, sem promessa de saúde: não falar em curar, resolver, prazo ou resultado garantido. Usar “apoiar”, “organizar” e “acolher”.
- Sem aviso médico (ajuste de 13/12): nenhuma peça leva “Conteúdo informativo. Não substitui orientação médica.”, nem na tela nem na legenda.
- Números e depoimentos reais. Quando o plano pedir uma pergunta ou depoimento, use os que realmente chegaram, com autorização e sem nome.

## Ritmo semanal e horários

São 8 publicações por semana (3 Reels, 3 carrosséis e, a partir de 15/12, 2 Reels extras feitos dos carrosséis) mais 1 Story por dia, sempre no horário de Brasília. TikTok: os 5 Reels e os 3 carrosséis (modo foto) no mesmo dia. Os horários são um ponto de partida para testar (ajuste de 14/12).

| Dia | Hora | Formato |
|---|---|---|
| Segunda | 12:00 | Carrossel |
| Terça | 12:00 a 22:00 (varia por vídeo) | Reels |
| Quarta | 20:00 | Carrossel |
| Quinta | 20:00 a 21:00 | Reels |
| Sexta | 13:30 | Carrossel |
| Sábado | 19:00 ou 20:00 | Reels |
| Domingo | Só Stories | Stories leves |
| Dias de carrossel | 19:00 | Reel extra com o conteúdo do carrossel (a partir de 15/12) |
| Todos os dias | 08h às 10h | 1 Story (antes: 3 a 5 por dia) |

- Pedido de venda: as peças de produto pedem APP ou RECEITAS. As outras pedem uma ação simples: comentar, salvar, marcar ou enviar.
- Reels: 14 a 18 segundos, vertical 1080x1920, legenda na tela, personagem animada.
- Carrosséis: 1080x1350, de 5 a 7 slides, ou imagem única nos posts 8 e 9.
- Áudio dos Reels: som baixo e suave. No TikTok (conta pessoal) use a biblioteca completa. No Instagram, o áudio original ou da biblioteca de Reels.
- Depois de 2 semanas, abra as estatísticas do perfil, veja os horários mais ativos e mova as publicações para os picos reais.
- Feriados: 24/12, 25/12 e 1/1 têm menos alcance. Essas peças são mais leves.

## Semana 0 (2 a 6/dez): preparação e primeiros Reels

Os 3 primeiros Reels entram já nesta semana. Os carrosséis começam na segunda, 7/dez.

- [x] Qua 02/12: nome do perfil “Brotinho de Mãe | Maternidade”, @brotinhodemae, foto de perfil .
- [ ] Qua 02/12: bio em 4 linhas (modelo abaixo) e link do app na bio do Instagram.
- [x] Qua 02/12: cadastrar o Mamãe Nutre na Kiwify e ter o link de venda (sem ele o APP não converte).
- [ ] Qui 03/12: criar os Destaques: Comece aqui, Dicas, Mitos, App, Perguntas e Carinho.
- [ ] Qui 03/12: deixar a resposta da palavra APP pronta no direct (modelo abaixo).
- [ ] Sex 04/12: separar as hashtags e as legendas da semana .
- [ ] Dom 06/12, 20:00: Stories leves e agendar a semana 1.

### Modelo de bio

Apoio e carinho para a sua maternidade Dicas, acolhimento e rotina de quem amamenta App Mamãe Nutre: guias, receitas e chás para aumentar a produção de leite Comente APP nos posts

### Resposta automática para APP

Oi, mamãe! Que bom que você comentou 💛 O Mamãe Nutre é um app de apoio e informação para quem amamenta, com 14 guias, receitas e chás para aumentar a produção de leite. Aqui está o link: [LINK]. Se ficar com dúvida, me responde por aqui.

### Resposta para “funciona?”

O Mamãe Nutre é um app de apoio e informação para a rotina de quem amamenta. Ele não substitui o acompanhamento de um profissional de saúde 💛

| Dia | Hora | Formato | Peça | Pilar | Ação pedida |
|---|---|---|---|---|---|
| Qua 02/12 | 19:00 | Reel 1 | Frases que toda mãe de recém-nascido já ouviu | Conexão | Comentar e marcar uma mãe |
| Sex 04/12 | 20:00 | Reel 2 | Coisas que ninguém avisa sobre as primeiras semanas | Conexão | Salvar |
| Sáb 05/12 | 19:00 | Reel 3 | E você, mamãe? Já cuidou de você hoje? | Autoridade | Contar o checklist e comentar APP |

### Qua 02/12, 19:00: Reel 1 “Frases que toda mãe de recém-nascido já ouviu”

- [x] Postado no TikTok
- [x] Postado no Instagram
- [x] Comentários respondidos na primeira hora
- [ ] Compartilhado nos Stories com enquete “Você já ouviu isso?”

Pilar: Conexão. Tipo: orgânico, sem chamada de venda. Objetivo: identificação, comentários e compartilhamento. (17 s).

Telas

- “Frases que toda mãe de recém-nascido já ouviu:”
- “Dorme quando o bebê dormir!”
- “Aproveita, que passa rápido!”
- “Nossa, mas você está tão calma!”
- “Mas o que a gente mais precisa ouvir é: você está indo bem, mamãe.”
- “Marque uma mãe que precisa ouvir isso hoje.”

Legenda TikTok

Qual dessas você mais ouviu? 😅 Conta aqui e marca uma mãe que precisa ouvir que está indo bem 💛

Hashtags TikTok: #maternidade #maedeprimeiraviagem #recemnascido #maternidadereal #mamae. Capa: Frases que toda mãe já ouviu. Comentário fixado: Qual dessas você mais ouviu? Conta pra gente 👇

Legenda Instagram

Qual dessas você mais ouviu? 😅 Marca aqui nos comentários uma mãe que precisa ouvir hoje que está indo bem 💛 Salva este Reels para lembrar nos dias difíceis.

Hashtags Instagram: #maternidade #maedeprimeiraviagem #recemnascido #maternidadereal #maesdeinstagram. Primeiro comentário: Qual foi a frase que mais te marcou? 👇

### Sex 04/12, 20:00: Reel 2 “Coisas que ninguém avisa sobre as primeiras semanas”

- [ ] Postado no TikTok
- [ ] Postado no Instagram
- [ ] Comentários respondidos na primeira hora
- [ ] Compartilhado nos Stories com a caixa “O que você queria ter sabido antes?”

Pilar: Conexão. Tipo: orgânico. Objetivo: acolhimento e salvamentos. (18 s).

Telas

- “Coisas que ninguém avisa sobre as primeiras semanas:”
- “Você vai se sentir cansada e emocionada ao mesmo tempo.”
- “O dia vira mamadas, fraldas e cochilos.”
- “Nenhum dia é igual ao outro.”
- “Ninguém nasce sabendo. Todo mundo está aprendendo.”
- “Você está indo bem, mamãe. Salve para lembrar nos dias difíceis.”

Legenda TikTok

O que ninguém te conta sobre as primeiras semanas 💛 Salva para lembrar nos dias difíceis. Qual dessas você mais sentiu?

Hashtags TikTok: #maternidade #primeirassemanas #maedeprimeiraviagem #recemnascido #maternidadereal. Capa: O que ninguém avisa sobre as primeiras semanas. Comentário fixado: Qual dessas você mais sentiu? Conta aqui 👇

Legenda Instagram

O que ninguém avisa sobre as primeiras semanas 💛 Se você está nessa fase, saiba que cada dia é um aprendizado. Salva este Reels para os dias difíceis e envia para uma mãe que precisa ouvir isso.

Hashtags Instagram: #maternidade #primeirassemanas #maedeprimeiraviagem #recemnascido #maternidadereal #maesdeinstagram. Primeiro comentário: Qual dessas foi a mais verdadeira para você? 👇

### Sáb 05/12, 19:00: Reel 3 “E você, mamãe? Já cuidou de você hoje?”

- [ ] Link do app pronto antes de postar
- [ ] Postado no TikTok
- [ ] Postado no Instagram
- [ ] Comentários respondidos na primeira hora (quem comentou APP recebe o link no direct)

Pilar: Autoridade. Tipo: orgânico com apresentação leve do app (aparece o celular e o “Comente APP” no final). Objetivo: salvamentos e primeiros interessados. (15 s). No TikTok o link em comentário não é clicável e a bio só libera link com 1.000 seguidores: envie pelo direct.

Telas

- “E você, mamãe? Já cuidou de você hoje?”
- “Cuidar de você também faz parte da rotina.” Checklist: bebi água, descansei 10 minutos, pedi ajuda, comi bem.
- “No Mamãe Nutre tem guias, receitas e chás para aumentar a produção de leite.”
- “Quer conhecer? É só comentar APP.”

Legenda TikTok

E você, mamãe? Já cuidou de você hoje? 💛 Quantos itens do checklist você já fez? Conta aqui!

Hashtags TikTok: #maternidade #autocuidado #maedeprimeiraviagem #amamentacao #rotinademae. Capa: Você já cuidou de você hoje? Comentário fixado: Quantos itens você já fez hoje? 👇

Legenda Instagram

E você, mamãe? Já cuidou de você hoje? 💛 Salva este checklist e conta nos comentários quantos itens você já fez. Quer conhecer o Mamãe Nutre, um app com guias, receitas e chás para aumentar a produção de leite? Comente APP.

Hashtags Instagram: #maternidade #autocuidado #maedeprimeiraviagem #amamentacao #rotinademae #maesdeinstagram. Primeiro comentário: Quantos itens você já fez hoje? 👇

## Semana 1 (7 a 13/dez): Comece com acolhimento

A semana 1 abre os carrosséis e fala do cansaço, da pausa e da culpa, as dores mais comuns de quem está começando.

| Dia | Hora | Formato | Peça | Pilar | Ação pedida |
|---|---|---|---|---|---|
| Seg 07/12 | 12:00 | Carrossel 1 | Ninguém avisa que amamentar cansa | Conexão | Comentar EU |
| Ter 08/12 | 12:00 | Reel 4 | Ninguém te avisa que amamentar cansa assim | Conexão | Marcar uma mãe |
| Qua 09/12 | 20:00 | Carrossel 2 | Pausa de 2 minutos | Conexão | Contar a pausa e salvar |
| Qui 10/12 | 21:00 | Reel 5 | 3h da manhã (produto) | Engajamento que vende | APP |
| Sáb 12/12 | 13:30 | Carrossel 3 | 3 mitos que dão culpa | Autoridade | Comentar 1, 2 ou 3 |
| Dom 13/12 | 19:00 | Reel 6 | 3 coisas antes de amamentar | Autoridade | Salvar |

### Seg 07/12, 12:00: Carrossel 1 “Ninguém avisa que amamentar cansa”

- [ ] Postado
- [ ] Comentários respondidos na primeira hora
- [ ] Compartilhado nos Stories
- [ ] Postado no TikTok em modo foto (teste)

Pilar: Conexão. Modelo: Desabafo. Fórmula: A.T.O.M. Ação: comentar EU. (6 slides).

Slides

- (Atenção) “Preciso confessar: ninguém me avisou que amamentar cansa.”
- (Tensão) “Eu achava que ia ser só colo e fofura.”
- (Tensão) “Aí vieram as madrugadas, a dúvida e o corpo pedindo pausa.”
- (Oportunidade) “Se essa é a sua rotina, você não está fazendo nada errado.”
- (Oportunidade) “Cansaço não é falta de amor. É sinal de que você está dando muito de si.”
- (Movimento) “Quer um cantinho de apoio todo dia? Comente EU e siga o perfil.”

Legenda

Preciso confessar uma coisa: ninguém me avisou que amamentar cansa tanto. 💛 Tem dia leve e tem dia que pesa. E os dois fazem parte. Se você se identificou, comente EU aqui embaixo. Quero saber que você está por aqui. E se conhece uma mãe que precisa ouvir isso hoje, envie este post para ela. 🤍 Hashtags: #maternidadereal #amamentação #puerpério #mãe #mamãe #dicasdemãe #bebê Resposta aos comentários: “Que bom ter você aqui, mamãe! 💛”

### Ter 08/12, 12:00: Reel 4 “Ninguém te avisa que amamentar cansa assim”

- [ ] Postado no TikTok
- [ ] Postado no Instagram
- [ ] Comentários respondidos na primeira hora
- [ ] Compartilhado nos Stories com enquete “Você se identificou?”

Pilar: Conexão. Tipo: orgânico. Objetivo: identificação, comentários e marcações. (18 s).

Telas

- “Ninguém te avisa que amamentar cansa assim.”
- “Cansa o corpo, a cabeça e o coração.”
- “Tem dia que a única pausa é o cochilo do bebê.”
- “Mas tem aquele olhar que faz tudo valer a pena.”
- “Você está fazendo o seu melhor, mamãe.”
- “Marque uma mãe que sente isso também.”

Legenda TikTok

Ninguém te avisa que amamentar cansa assim 💛 Marque uma mãe que sente isso também.

Hashtags TikTok: #amamentacao #maternidade #maedeprimeiraviagem #maternidadereal #rotinademae. Capa: Ninguém avisa que amamentar cansa. Comentário fixado: Quem aí se identificou? Conta aqui 👇

Legenda Instagram

Ninguém te avisa que amamentar cansa assim 💛 Se você se identificou, marque uma mãe que precisa ouvir hoje que está fazendo o seu melhor. Salva este Reels para os dias difíceis.

Hashtags Instagram: #amamentacao #maternidade #maedeprimeiraviagem #maternidadereal #rotinademae #maesdeinstagram. Primeiro comentário: Qual parte mais pesa na sua rotina? 👇

### Qua 09/12, 20:00: Carrossel 2 “Pausa de 2 minutos”

- [ ] Postado
- [ ] Comentários respondidos na primeira hora
- [ ] Compartilhado nos Stories

Pilar: Conexão. Modelo: Descoberta. Fórmula: A.T.O.M. Ação: contar a pausa e salvar. (6 slides).

Slides

- (Atenção) “Descobri que uma pausa de 2 minutos já conta.”
- (Tensão) “Eu esperava ter uma hora livre para cuidar de mim.”
- (Tensão) “Essa hora nunca chegava. E eu me sentia culpada.”
- (Oportunidade) “Então tentei o pequeno: beber água, respirar fundo, sentar sem celular.”
- (Oportunidade) “Dois minutos não resolvem tudo, mas mudam o tom do dia.”
- (Movimento) “Qual pausa de 2 minutos você consegue fazer hoje? Conte nos comentários.”

Legenda

Nem sempre dá para ter uma hora só para você. Mas dois minutos às vezes dá. ☕ Beber água, respirar fundo, sentar sem pressa. Pequeno, e já é cuidado. Qual pausa de 2 minutos você vai fazer hoje? Me conta aqui. 👇 Salve este post para lembrar nos dias corridos. Hashtags: #autocuidadomaterno #maternidade #mãedeprimeiraviagem #puerpério #mamãe #rotinademãe

### Qui 10/12, 21:00: Reel 5 “3h da manhã”

- [ ] Postado no TikTok
- [ ] Postado no Instagram
- [ ] Comentários respondidos na primeira hora (quem comentou APP recebe o link no direct)
- [ ] Compartilhado nos Stories

Pilar: Engajamento que vende. Tipo: produto. Objetivo: apresentar o app para quem se identificou com a rotina. (15 s).

Telas

- “3h da manhã… será que estou fazendo certo?”
- “Respira. Tudo bem se for difícil. Você está aprendendo.”
- “Eu uso um app com guias, receitas e chás para aumentar a produção de leite.”
- “Quer conhecer? É só comentar APP.”

Legenda TikTok

3h da manhã e a dúvida de sempre: será que estou fazendo certo? 🌙 Você não está sozinha. Comenta APP que eu te conto como organizo minha rotina.

Hashtags TikTok: #amamentacao #maternidade #maedeprimeiraviagem #rotinademae #appparamaes. Capa: 3h da manhã e a dúvida. Comentário fixado: Comenta APP que eu te envio as informações 💛

Legenda Instagram

3h da manhã e a dúvida de sempre: será que estou fazendo certo? 🌙 Se você se identificou, saiba que não está sozinha. O Mamãe Nutre é um app com guias, receitas e chás para aumentar a produção de leite. Comente APP para conhecer.

Hashtags Instagram: #amamentacao #maternidade #maedeprimeiraviagem #rotinademae #maesdeinstagram. Primeiro comentário: Se você já passou por isso, conta aqui 👇

### Sáb 12/12, 13:30: Carrossel 3 “3 mitos que dão culpa”

- [ ] Postado
- [ ] Comentários respondidos na primeira hora
- [ ] Compartilhado nos Stories
- [ ] Postado no TikTok em modo foto (teste)

Pilar: Autoridade. Modelo: Descoberta (mitos). Fórmula: A.T.O.M. Ação: comentar 1, 2 ou 3 e enviar a uma amiga. (6 slides).

Slides

- (Atenção) “3 mitos que fazem muita mãe se sentir culpada.”
- (Tensão) Mito 1: “Mãe de verdade nasce sabendo.” Ninguém nasce sabendo. Aprende-se todo dia.
- (Tensão) Mito 2: “Pedir ajuda é fraqueza.” Pedir ajuda também é cuidar do seu bebê.
- (Tensão) Mito 3: “Se está difícil, estou fazendo errado.” Difícil não quer dizer errado.
- (Oportunidade) “Você não precisa dar conta de tudo sozinha.”
- (Movimento) “Qual mito você já acreditou? Comente o número 1, 2 ou 3.”

Legenda

Quantas vezes você já se sentiu culpada por algo que ninguém te ensinou? 🤍 São 3 mitos que pesam muito: mãe nasce sabendo, pedir ajuda é fraqueza e difícil é sinônimo de errado. Qual deles você já acreditou? Comente 1, 2 ou 3. Envie para uma amiga que está passando por isso. Hashtags: #mitosdamaternidade #maternidadereal #culpamaterna #mamãe #amamentação #apoioàmãe

### Dom 13/12, 19:00: Reel 6 “3 coisas que eu queria ter sabido antes de amamentar”

- [ ] Postado no TikTok
- [ ] Postado no Instagram
- [ ] Comentários respondidos na primeira hora
- [ ] Compartilhado nos Stories com a caixa “O que você acrescentaria?”

Pilar: Autoridade. Tipo: orgânico (dica). Objetivo: salvamentos e comentários. (18 s).

Telas

- “3 coisas que eu queria ter sabido antes de amamentar:”
- “1. Cada mamada é diferente da outra.”
- “2. Pedir ajuda faz parte do caminho.”
- “3. Você não precisa ser perfeita.”
- “Você está aprendendo junto com o bebê.”
- “Salve para lembrar. Qual você acrescentaria?”

Legenda TikTok

3 coisas que eu queria ter sabido antes de amamentar 💛 Qual você acrescentaria? Salva para lembrar.

Hashtags TikTok: #amamentacao #maternidade #maedeprimeiraviagem #dicasdemae #primeirassemanas. Capa: 3 coisas que eu queria ter sabido. Comentário fixado: Qual você acrescentaria na lista? 👇

Legenda Instagram

3 coisas que eu queria ter sabido antes de amamentar 💛 Salva este Reels para lembrar e conta nos comentários o que você acrescentaria. Se conhece uma gestante ou mãe de primeira viagem, envie para ela.

Hashtags Instagram: #amamentacao #maternidade #maedeprimeiraviagem #dicasdemae #primeirassemanas #maesdeinstagram. Primeiro comentário: O que você queria ter sabido antes? 👇

### Seg 14/12, 19:00: Reel extra (fora do plano) “Mãe de primeira viagem? Este perfil é para você”

Pedido de 14/12: um Reels a mais, fora do plano, para trazer as primeiras seguidoras. Não pede APP: pede para seguir. Combina com o dia (o S5 desmonta um mito, e “mitos desmontados” é uma das promessas do perfil).

- [ ] Postado no TikTok
- [ ] Postado no Instagram
- [ ] Comentários respondidos na primeira hora
- [ ] Compartilhado nos Stories (fundo “Saiu vídeo novo”, `entregas/seg-14-12/`)

Pilar: Conexão. Tipo: orgânico (apresentação do perfil). Objetivo: seguidores. (18 s).

Telas

- “Mãe de primeira viagem? Este perfil é para você.”
- “Aqui você encontra:” Dicas de amamentação / Mitos desmontados / Apoio de madrugada / Carinho sem julgamento
- “Mãe real conversando com mãe real.”
- “Você não está sozinha nessa.”
- “Siga o Brotinho de Mãe e vem com a gente.” (botão “Seguir”)

Legenda TikTok

Mãe de primeira viagem? Este perfil é para você 💛 Aqui tem dica de amamentação, mito desmontado e companhia de madrugada, sem julgamento. Me segue para não passar por isso sozinha.

Hashtags TikTok: #maedeprimeiraviagem #amamentacao #maternidade #maternidadereal #puerperio #recemnascido. Capa: Mãe de primeira viagem? Este perfil é para você. Comentário fixado: Quantas semanas tem o seu bebê? Me conta aqui 👇

Legenda Instagram

Se você é mãe de primeira viagem, este perfil é para você 💛 Por aqui eu falo de amamentação, desmonto os mitos que dão culpa e faço companhia nas madrugadas, sempre sem julgamento. Siga o @brotinhodemae para ver os próximos vídeos e envie para uma amiga que acabou de virar mãe ou que está esperando bebê.

Hashtags Instagram: #maedeprimeiraviagem #amamentacao #maternidade #maternidadereal #puerperio #maesdeinstagram. Primeiro comentário: Gestante ou já é mãe? Me conta aqui embaixo 👇

## Semana 2 (15 a 21/dez): O app e a rotina

A semana 2 apresenta o conteúdo do Mamãe Nutre com leveza e mostra a mudança de olhar de quem aprende a pedir ajuda.

| Dia | Hora | Formato | Peça | Pilar | Ação pedida |
|---|---|---|---|---|---|
| Ter 15/12 | 12:00 | Carrossel 4 | Por dentro do app Mamãe Nutre | Engajamento que vende | APP |
| Qua 16/12 | 15:00 | Reel 7 | Um chá simples para a sua rotina | Conexão | Contar a pausa favorita |
| Qui 17/12 | 20:00 | Carrossel 5 | Do “dou conta de tudo” ao “peço ajuda” | Conexão | Contar o que mudou |
| Sex 18/12 | 21:00 | Reel 8 | Por dentro do app (produto) | Engajamento que vende | APP |
| Sáb 19/12 | 13:30 | Carrossel 6 | 3 coisas antes de amamentar (para salvar) | Autoridade | Salvar e enviar |
| Dom 20/12 | 20:00 | Reel 9 | Você não precisa passar por isso sozinha | Conexão | Enviar a uma mãe |

### Ter 15/12, 12:00: Carrossel 4 “Por dentro do app Mamãe Nutre”

- [ ] Link do app pronto antes de postar
- [ ] Postado
- [ ] Comentários respondidos na primeira hora (quem comentou APP recebe o link no direct)
- [ ] Compartilhado nos Stories com sticker de link

Pilar: Engajamento que vende. Modelo: Prova social honesta (conteúdo real do app). Fórmula: A.T.O.M. Ação: comentar APP. (6 slides; o slide do aviso médico saiu em 13/12).

Slides

- (Atenção) “Quer saber o que tem dentro do app Mamãe Nutre?”
- (Tensão) “A rotina de quem amamenta tem muita dúvida e pouco tempo.”
- (Oportunidade) “Por isso reunimos tudo em um lugar só, no celular.”
- (Oportunidade) “14 guias de amamentação para consultar quando a dúvida aparecer.”
- (Oportunidade) “Receitas e chás para aumentar a produção de leite.”
- (Movimento) “Quer conhecer? Comente APP e eu te mando o link.”

Legenda

Por dentro do Mamãe Nutre. 🍼 Um app para quem amamenta: 14 guias de amamentação, receitas e chás para aumentar a produção de leite, tudo reunido para você consultar com calma. Quer conhecer? Comente APP e eu te envio o link por mensagem. Hashtags: #mamaenutre #amamentação #maternidade #appparamães #mamãe #puerpério

### Ter 15/12, 19:00: Reel extra do Carrossel 4 “Por dentro do app Mamãe Nutre”

Ajuste de 14/12: o carrossel do dia vira Reel, com os mesmos textos e a legenda adaptada. Personagem clara. (19,2 s com a última tela segurando 3 s.)

- [ ] Postado no Instagram
- [ ] Postado no TikTok
- [ ] Comentários respondidos na primeira hora (quem comentou APP recebe o link no direct)

Telas

- “Quer saber o que tem dentro do app Mamãe Nutre?”
- “A rotina de quem amamenta tem muita dúvida e pouco tempo.”
- “Para a amamentação e a produção de leite:” 14 guias para consultar / Receitas / Chás
- “Tudo em um lugar só, no celular.”
- “Quer conhecer? Comente APP e eu te mando o link.” (botão “APP”)

Legenda Instagram

Por dentro do Mamãe Nutre. 🍼 A rotina de quem amamenta tem muita dúvida e pouco tempo, então reunimos tudo no celular: 14 guias de amamentação, receitas e chás para aumentar a produção de leite, para você consultar com calma. Quer conhecer? Comente APP e eu te envio o link por mensagem.

Hashtags Instagram: #mamaenutre #amamentação #maternidade #appparamães #vidademae #puerpério. Primeiro comentário: Qual dúvida mais aparece aí na sua rotina? Me conta 👇

Legenda TikTok

O que tem dentro do app Mamãe Nutre 🍼 14 guias de amamentação, receitas e chás para aumentar a produção de leite, tudo no celular. Comenta APP que eu te mando o link.

Hashtags TikTok: #amamentacao #maternidade #vidademae #maternidadereal #puerperio #mamaenutre. Capa: Quer saber o que tem dentro do app Mamãe Nutre? Comentário fixado: Comenta APP que eu te mando o link 💛

### Qua 16/12, 15:00: Reel 7 “Um chá simples para a sua rotina de mãe”

- [ ] Postado no TikTok
- [ ] Postado no Instagram
- [ ] Comentários respondidos na primeira hora (quem comentou APP recebe o link no direct)
- [ ] Compartilhado nos Stories

Pilar: Conexão. Tipo: orgânico com menção leve ao app (no final aparece “Comente APP”). Objetivo: autocuidado e primeiros interessados. Atenção: o vídeo fala do momento de pausa, sem prometer efeito do chá. (18 s).

Telas

- “Um chá simples para a sua rotina de mãe.”
- “Sem pressa: ferva a água e escolha uma xícara bonita.”
- “Sente, respire fundo e tome devagar.”
- “Dois minutos só seus também contam.”
- “No Mamãe Nutre tem chás para aumentar a produção de leite.”
- “Quer conhecer? É só comentar APP.”

Legenda TikTok

Um chá simples e dois minutos só seus 🍵💛 Que horas é a sua pausa do dia?

Hashtags TikTok: #maternidade #autocuidado #vidademae #amamentacao #rotinademae. Capa: Dois minutos só seus. Comentário fixado: Qual é a sua pausa favorita do dia? 👇

Legenda Instagram

Um chá simples e dois minutos só seus 🍵💛 O Mamãe Nutre é um app com 14 guias de amamentação, receitas e chás para aumentar a produção de leite. Comente APP para conhecer. (Ajuste de 14/12: “14 guias de amamentação”.)

Hashtags Instagram: #maternidade #autocuidado #vidademae #amamentacao #rotinademae #maesdeinstagram. Primeiro comentário: Qual é a sua pausa favorita do dia? 👇

### Qui 17/12, 20:00: Carrossel 5 “Checklist da bolsa de passeio com o bebê” (v2 de 17/12)

Ajuste de 17/12: Reel e carrossel do mesmo dia não repetem assunto. O Reel extra de qui 17/12 fica com “pedir ajuda” e o carrossel passa a ser a bolsa de passeio. A versão anterior (“Do ‘dou conta de tudo’ ao ‘peço ajuda’”) está em `brotinho/carrossel-5-v1.json` e `entregas/versoes-anteriores/qui-17-12-carrossel5-v1/`. Os dias seguintes devem seguir a mesma regra: carrossel e Reel extra de assuntos diferentes.

- [ ] Postado
- [ ] Comentários respondidos na primeira hora
- [ ] Compartilhado nos Stories

Pilar: Conexão (utilidade para o dia a dia). Ação: salvar e enviar. (6 slides, personagem clara).

Slides

- “Vai sair com o bebê? Confira a bolsa antes de sair.”
- “Fraldas e lencinhos: leve a mais do que você acha que vai usar.”
- “Uma troca de roupa para o bebê e outra para você.”
- “Um paninho ou manta fina serve para quase tudo.”
- “Água e um lanchinho para você também, mamãe.”
- “Salve este post e envie para uma mãe que vai passear.”

Legenda

Antes de sair com o bebê, vale conferir a bolsa. 👜💛 Fraldas e lencinhos a mais, roupa extra para o bebê e para você, um paninho e água e lanchinho para você também. Salve este post para consultar na hora de sair e envie para uma mãe que vai passear com o bebê. O que nunca falta na sua bolsa? Conta nos comentários.

Hashtags: #vidademae #rotinademae #bolsadebebe #maternidade #dicasparamaes #maesdeinstagram. Primeiro comentário: O que nunca pode faltar na sua bolsa? 👇

### Qui 17/12, 19:00: Reel extra do Carrossel 5 “Do ‘dou conta de tudo’ ao ‘peço ajuda’”

Ajuste de 14/12: o carrossel do dia vira Reel, com os mesmos textos e a legenda adaptada. Personagem clara. (20,3 s.)

- [ ] Postado no Instagram
- [ ] Postado no TikTok
- [ ] Comentários respondidos na primeira hora

Telas: “Antes eu achava que mãe boa dá conta de tudo sozinha.” / “Eu recusava ajuda para não parecer fraca.” / “Terminava o dia exausta e dizendo ‘estou bem’.” / “Hoje eu entendo que pedir ajuda não tira nada de mim.” / “Hoje eu divido, descanso e peço colo também.” / “E você, o que mudou no seu olhar? Conte aqui nos comentários.”

Legenda Instagram

O que mudou no meu jeito de ver a maternidade: eu parei de tentar dar conta de tudo sozinha. 💛 Aprender a pedir ajuda foi uma das partes mais difíceis, e uma das mais importantes. E você? O que mudou no seu olhar desde que virou mãe? Conte nos comentários, eu vou ler todos.

Hashtags Instagram: #maternidadereal #vidademae #apoioàmãe #aprendizadomaterno #maternidade #maesdeinstagram. Primeiro comentário: Qual ajuda você já aprendeu a pedir? 👇

Legenda TikTok

Parei de tentar dar conta de tudo sozinha 💛 Pedir ajuda não tira nada de nenhuma mãe. O que mudou no seu olhar? Conta aqui.

Hashtags TikTok: #maternidadereal #vidademae #maternidade #apoioàmãe #rotinademae. Capa: Antes eu achava que mãe boa dá conta de tudo sozinha. Comentário fixado: Qual ajuda você já aprendeu a pedir? 👇

### Sex 18/12, 21:00: Reel 8 “Por dentro do app”

- [ ] Postado no TikTok
- [ ] Postado no Instagram
- [ ] Comentários respondidos na primeira hora (quem comentou APP recebe o link no direct)
- [ ] Compartilhado nos Stories

Pilar: Engajamento que vende. Tipo: produto (com “Comente APP”). Objetivo: mostrar o que tem dentro do Mamãe Nutre. (15 s).

Telas

- “Quer saber o que tem dentro do app?”
- “São 14 guias de apoio à amamentação.”
- “Mais receitas e chás para aumentar a produção de leite.”
- “Quer conhecer? É só comentar APP.”

Legenda TikTok

O que tem dentro do Mamãe Nutre? 14 guias, receitas e chás para aumentar a produção de leite 💛 Comenta APP que eu te conto como acessar.

Hashtags TikTok: #amamentacao #maternidade #vidademae #appparamaes #rotinademae. Capa: O que tem dentro do app. Comentário fixado: Comenta APP que eu te envio as informações 💛

Legenda Instagram

O que tem dentro do Mamãe Nutre? 14 guias de apoio à amamentação, receitas e chás para aumentar a produção de leite. Comente APP para conhecer.

Hashtags Instagram: #amamentacao #maternidade #vidademae #appparamaes #rotinademae #maesdeinstagram. Primeiro comentário: Qual parte você quer ver primeiro: guias, receitas ou chás? 👇

### Sáb 19/12, 13:30: Carrossel 6 “3 coisas que eu queria ter sabido antes de amamentar”

- [ ] Postado
- [ ] Comentários respondidos na primeira hora
- [ ] Compartilhado nos Stories
- [ ] Postado no TikTok em modo foto (teste)

Pilar: Autoridade. Modelo: Descoberta (lista para salvar). Fórmula: A.T.O.M. Ação: salvar e enviar. (6 slides).

Slides

- (Atenção) “3 coisas que eu queria ter sabido antes de amamentar.”
- (Tensão) 1: “É normal ter dúvida. Quase toda mãe tem.”
- (Tensão) 2: “Descanso e água fazem parte da sua rotina também, não só a do bebê.”
- (Oportunidade) 3: “Procurar ajuda profissional (médico ou consultora de amamentação) é sinal de cuidado.”
- (Oportunidade) “Salve este post para voltar quando a dúvida bater.”
- (Movimento) “Quer mais conteúdo assim? Siga @brotinhodemae.”

Legenda

Se eu pudesse voltar no tempo, leria isto antes de começar. 📌 As três coisas que eu queria ter sabido antes de amamentar. Salve para consultar depois e envie para uma mãe ou gestante que precisa ler isto. Hashtags: #amamentação #gestante #vidademãe #dicasdemãe #maternidade #bebê

### Sáb 19/12, 19:00: Reel extra “Pequenas vitórias de mãe que ninguém aplaude”

Reel extra de dia de carrossel (ajuste de 14/12), com assunto diferente do Carrossel 6 (ajuste de 17/12) e sem antecipar o Reel 9 (acolhimento, dom 20/12). Personagem clara. (17,3 s.)

- [ ] Postado no Instagram
- [ ] Postado no TikTok
- [ ] Comentários respondidos na primeira hora

Telas: “Pequenas vitórias de mãe que ninguém aplaude.” / “Tomar banho sem ninguém chamar.” / “Comer a comida ainda quente.” / “Sair de casa com todo mundo pronto.” / “Isso também é conquista, mamãe.” / “Qual foi a sua vitória de hoje? Conte nos comentários.”

Legenda Instagram

Tem vitória de mãe que ninguém aplaude: banho sem interrupção, comida ainda quente, sair de casa com todo mundo pronto. 💛 Isso também é conquista. Qual foi a sua vitória de hoje? Conte nos comentários, eu vou ler todos.

Hashtags Instagram: #maternidadereal #vidademae #rotinademae #maternidade #maes #maesdeinstagram. Primeiro comentário: Marque uma mãe que merece um aplauso hoje 👇

Legenda TikTok

Pequenas vitórias de mãe que ninguém aplaude 💛 Qual foi a sua de hoje? Conta aqui.

Hashtags TikTok: #maternidadereal #vidademae #rotinademae #maternidade #maes. Capa: Pequenas vitórias de mãe que ninguém aplaude. Comentário fixado: Qual foi a sua vitória de hoje? 👇

### Sáb 19/12, 19:00: Reel do Carrossel 6 “3 coisas que eu queria ter sabido antes de amamentar”

Pedido de 19/12: mesmo conteúdo do carrossel, mas feito como Reel (telas, personagem e som). Personagem clara. (22,9 s.) Telas: “3 coisas que eu queria ter sabido antes de amamentar.” / “1. É normal ter dúvida. Quase toda mãe tem.” / “2. Descanso e água fazem parte da sua rotina também.” / “3. Procurar ajuda profissional é sinal de cuidado.” / “Cuidar de você também faz parte da amamentação.” / “Salve para voltar quando a dúvida bater e envie para uma mãe.”

Legenda Instagram

Se eu pudesse voltar no tempo, leria isto antes de começar. 📌 As três coisas que eu queria ter sabido antes de amamentar: dúvida é normal, descanso e água fazem parte da sua rotina, e procurar ajuda profissional (médico ou consultora de amamentação) é sinal de cuidado. Salve este Reels para voltar quando a dúvida bater e envie para uma mãe ou gestante que precisa ler isto.

Hashtags Instagram: #amamentacao #gestante #vidademae #dicasdemae #maternidade #maesdeinstagram. Primeiro comentário: Qual dessas três você mais precisava ouvir? 👇

Legenda TikTok

3 coisas que eu queria ter sabido antes de amamentar 💛 Salva para voltar quando a dúvida bater e envia para uma mãe ou gestante.

Hashtags TikTok: #amamentacao #gestante #vidademae #dicasdemae #maternidade. Capa: 3 coisas que eu queria ter sabido. Comentário fixado: Qual dessas três você mais precisava ouvir? 👇

### Dom 20/12, 20:00: Reel 9 “Você não precisa passar por isso sozinha”

- [ ] Postado no TikTok
- [ ] Postado no Instagram
- [ ] Comentários respondidos na primeira hora (se alguém relatar tristeza forte, sugerir conversar com o médico ou um profissional de saúde)
- [ ] Compartilhado nos Stories com o botão “Enviar”

Pilar: Conexão. Tipo: orgânico (acolhimento). Objetivo: compartilhamentos e envios para outras mães. (18 s).

Telas

- “Você não precisa passar por isso sozinha.”
- “Tem dia que pesa. E tudo bem.”
- “Conversar com outra mãe lembra que você não está só.”
- “Aceitar ajuda não é fraqueza.”
- “Você é a mãe que o seu bebê precisa.”
- “Envie para uma mãe que precisa ouvir isso.”

Legenda TikTok

Você não precisa passar por isso sozinha 💛 Envie para uma mãe que precisa ouvir hoje.

Hashtags TikTok: #maternidade #maternidadereal #vidademae #puerperio #maes. Capa: Você não está sozinha. Comentário fixado: Para quem você enviaria este vídeo? 👇

Legenda Instagram

Você não precisa passar por isso sozinha 💛 Envie este Reels para uma mãe que precisa ouvir hoje e salve para os dias mais pesados.

Hashtags Instagram: #maternidade #maternidadereal #vidademae #puerperio #maes #maesdeinstagram. Primeiro comentário: Marque aqui uma mãe que merece ouvir isso 👇

## Semana 3 (22 a 28/dez): Perguntas reais e Natal

A semana 3 usa as perguntas reais que chegaram e traz peças mais leves para o Natal.

| Dia | Hora | Formato | Peça | Pilar | Ação pedida |
|---|---|---|---|---|---|
| Ter 22/12 | 12:00 | Carrossel 7 | As perguntas que mais chegam aqui | Engajamento que vende | Mandar a pergunta |
| Qua 23/12 | 22:00 | Reel 10 | Mensagem para a mãe acordada de madrugada | Conexão | Enviar a uma mãe |
| Qui 24/12 | 20:00 | Carrossel 8 | Mamãe, hoje você deu conta | Conexão | Palavra de carinho |
| Sex 25/12 | 12:00 | Reciclagem | Repostar o Reels com mais salvamentos e envios | Engajamento | A do Reels original |
| Sáb 26/12 | 13:30 | Carrossel 9 | Um minuto de colo para você (Natal) | Conexão | Contar como está o dia |
| Dom 27/12 | 20:00 | Reciclagem | Repostar o segundo melhor Reels, com nova capa e legenda | Engajamento | A do Reels original |

### Ter 22/12, 12:00: Carrossel 7 “As perguntas que mais chegam aqui”

- [ ] Já chegaram pelo menos 3 perguntas reais (sem elas, adie o post e antecipe o Carrossel 9 ou 11)
- [ ] Slides 2 a 4 trocados pelas perguntas reais, sem nome nem foto
- [ ] Postado
- [ ] Comentários respondidos na primeira hora

Pilar: Engajamento que vende. Modelo: Prova social honesta. Fórmula: A.T.O.M. Ação: mandar a pergunta. (6 slides). Os slides 2 a 4 têm perguntas de exemplo e devem ser trocados.

Slides

- (Atenção) “As perguntas que mais chegam aqui.”
- (Tensão) “Isso é normal?” (troque por pergunta real)
- (Tensão) “Estou fazendo certo?” (troque por pergunta real)
- (Tensão) “Como organizo a minha rotina?” (troque por pergunta real)
- (Oportunidade) “Eu respondo o que posso e indico profissional quando for o caso.”
- (Movimento) “Qual é a sua pergunta? Mande na caixinha dos Stories ou nos comentários.”

Legenda

As perguntas de vocês viram conteúdo aqui. 💛 Separei as que mais chegaram. Qual é a sua? Deixe nos comentários ou na caixinha dos Stories. Se a dúvida for de saúde, indico procurar seu médico ou uma consultora de amamentação. Hashtags: #dúvidasdemãe #maternidadereal #amamentação #mamãe #apoioàmãe

### Qua 23/12, 22:00: Reel 10 “Mensagem para a mãe acordada de madrugada”

- [ ] Postado no TikTok
- [ ] Postado no Instagram
- [ ] Comentários respondidos na primeira hora
- [ ] Compartilhado nos Stories à noite com o adesivo de horário

Pilar: Conexão. Tipo: orgânico (frase animada, cenário de noite). Objetivo: acolhimento, salvamentos e envios. (18 s).

Telas

- “Se você está acordada agora, essa mensagem é para você.”
- “Você está cuidando de uma vida inteira.”
- “Ninguém vê o quanto você faz. Mas eu vejo.”
- “Respira. Seu melhor de hoje já é suficiente.”
- “Amanhã tem mais um dia. E você não está sozinha.”
- “Envie para uma mãe que precisa ouvir isso.”

Legenda TikTok

Se você está acordada agora, essa mensagem é para você 🌙💛 Envie para uma mãe que precisa ouvir.

Hashtags TikTok: #maternidade #madrugada #vidademae #maternidadereal #recemnascido. Capa: Para a mãe acordada agora. Comentário fixado: Quem está acordada agora? Conta aqui 👇

Legenda Instagram

Se você está acordada agora, essa mensagem é para você 🌙💛 Salva este Reels para as madrugadas difíceis e envie para uma mãe que precisa ouvir.

Hashtags Instagram: #maternidade #madrugada #vidademae #maternidadereal #recemnascido #maesdeinstagram. Primeiro comentário: Que horas são aí e você está acordada? 👇

### Qui 24/12, 20:00: Carrossel 8 “Mamãe, hoje você deu conta”

- [ ] Postado
- [ ] Comentários respondidos na primeira hora
- [ ] Compartilhado nos Stories

Pilar: Conexão. Modelo: Desabafo (imagem única, cenário de noite). Ação: deixar uma palavra de carinho. (1 imagem).

Texto na imagem: “Mamãe, hoje você deu conta. Mesmo cansada, você fez muito.”

Legenda

Mamãe, se hoje foi corrido, cansativo ou bagunçado, leia isto: você deu conta do jeito que dava. 🤍 Escreva nos comentários uma palavra de carinho para outra mãe. Hashtags: #mamãe #maternidadereal #acolhimento #mãe #puerpério

### Sex 25/12, 12:00: Reciclagem de Reels (véspera de Natal)

- [ ] Escolhi o Reels com mais salvamentos e envios nas estatísticas
- [ ] Troquei a capa e a primeira frase da legenda
- [ ] Postado no TikTok e no Instagram
- [ ] Comentários respondidos na primeira hora

Pilar: Engajamento. Use o vídeo campeão das semanas 0 a 2, sem arquivo novo. Se o campeão for de produto (Reel 5 ou 8), mantenha o pedido de APP.

### Sáb 26/12, 13:30: Carrossel 9 “Um minuto de colo para você”

- [ ] Postado (dia de menor alcance, peça leve, sem venda)
- [ ] Comentários respondidos
- [ ] Compartilhado nos Stories

Pilar: Conexão. Modelo: Momento (Natal, imagem única). Ação: contar como está o dia. (1 imagem).

Texto na imagem: “O melhor presente de hoje: um minuto de colo para você também. Feliz Natal, mamãe.”

Legenda

No meio da correria do Natal, não esqueça de você. 🎄 Respire um minuto, beba água, receba um abraço. Você também é parte da festa. Feliz Natal, mamãe! Conte aqui como está sendo o seu dia. 💛 Hashtags: #natal #mamãe #maternidade #feliznatal #maternidadereal

### Dom 27/12, 20:00: Reciclagem de Reels

- [ ] Escolhi o segundo melhor Reels pelas estatísticas
- [ ] Troquei a capa e a legenda
- [ ] Postado no TikTok e no Instagram
- [ ] Comentários respondidos na primeira hora

Pilar: Engajamento. Repita o segundo melhor Reels, com capa e legenda novas.

## Semana 4 (29/dez a 2/jan): Receitas, retrospectiva e ano novo

A semana 4 fecha o plano com receitas e chás, a retrospectiva do ano e o convite para começar 2027 com um hábito pequeno.

| Dia | Hora | Formato | Peça | Pilar | Ação pedida |
|---|---|---|---|---|---|
| Ter 29/12 | 12:00 | Carrossel 10 | Receitas e chás: o que tem no app | Engajamento que vende | RECEITAS |
| Qua 30/12 | 19:00 | Reciclagem | Repostar o terceiro melhor Reels | Engajamento | A do Reels original |
| Qui 31/12 | 20:00 | Carrossel 11 | O que a maternidade me ensinou neste ano | Conexão | Comentar a lição |
| Sex 01/01 | 20:00 | Reciclagem | Reels de fim de ano (repostar o melhor) | Engajamento | A do Reels original |
| Sáb 02/01 | 13:30 | Carrossel 12 | Um pequeno hábito para começar o ano | Engajamento que vende | APP |

### Ter 29/12, 12:00: Carrossel 10 “Receitas e chás: o que tem no app”

- [ ] Link do app pronto antes de postar
- [ ] Postado
- [ ] Comentários respondidos na primeira hora (quem comentou RECEITAS recebe o link no direct)
- [ ] Compartilhado nos Stories

Pilar: Engajamento que vende. Modelo: Prova social honesta (conteúdo real do app). Fórmula: A.T.O.M. Ação: comentar RECEITAS. (6 slides; o slide do aviso médico saiu em 13/12).

Slides

- (Atenção) “Receitas e chás para a rotina de quem amamenta: o que tem no app.”
- (Tensão) “Muita mãe quer ideias práticas, mas não tem tempo para pesquisar.”
- (Oportunidade) “No Mamãe Nutre há receitas e chás para aumentar a produção de leite, para consultar na hora.”
- (Oportunidade) “São ideias de rotina, feitas para facilitar o seu dia.”
- (Oportunidade) “Sem promessas milagrosas: cada corpo é único.”
- (Movimento) “Quer conhecer? Comente RECEITAS e eu te envio o link.”

Legenda

Ideias práticas para a rotina, reunidas num lugar só. 🍵 No Mamãe Nutre há receitas e chás para aumentar a produção de leite, para consultar no dia a dia, sem promessa de resultado: cada corpo é único. Comente RECEITAS e eu te envio o link. Hashtags: #mamaenutre #amamentação #receitasfáceis #maternidade #mamãe

### Qua 30/12, 19:00: Reciclagem de Reels

- [ ] Escolhi o terceiro melhor Reels pelas estatísticas
- [ ] Troquei a capa e a legenda
- [ ] Postado no TikTok e no Instagram
- [ ] Comentários respondidos na primeira hora

Pilar: Engajamento. Se já houver números suficientes, peça a mim um vídeo novo no tema campeão.

### Qui 31/12, 20:00: Carrossel 11 “O que a maternidade me ensinou neste ano”

- [ ] Postado
- [ ] Comentários respondidos na primeira hora
- [ ] Compartilhado nos Stories

Pilar: Conexão. Modelo: Transformação (retrospectiva). Fórmula: A.T.O.M. Ação: comentar a lição. (6 slides).

Slides

- (Atenção) “O que a maternidade me ensinou neste ano.”
- (Tensão) “Que o descanso também é trabalho.”
- (Tensão) “Que comparar a minha rotina com a dos outros só pesa.”
- (Oportunidade) “Que pedir ajuda é força, não fraqueza.”
- (Oportunidade) “Que dia difícil não apaga o amor que eu dou.”
- (Movimento) “E você, o que aprendeu? Comente a sua lição.”

Legenda

O ano está acabando e eu quis parar para agradecer. 🤍 A maternidade me ensinou muito: descansar, pedir ajuda, ter paciência comigo. E você? Qual foi a sua maior lição? Comente aqui e vamos fazer disso um cantinho de apoio. Hashtags: #retrospectiva #maternidadereal #aprendizados #mamãe #apoioàmãe

### Sex 01/01, 20:00: Reciclagem de Reels de fim de ano

- [ ] Escolhi o Reels pelas estatísticas
- [ ] Troquei a capa e a legenda, com um desejo de feliz ano novo
- [ ] Postado no TikTok e no Instagram
- [ ] Comentários respondidos na primeira hora

Pilar: Engajamento. Repita um Reels de acolhimento (Reel 2, 9 ou 10) com a legenda “Feliz virada, mamãe 💛”.

### Sáb 02/01, 13:30: Carrossel 12 “Um pequeno hábito para começar o ano”

- [ ] Link do app pronto antes de postar
- [ ] Postado
- [ ] Comentários respondidos na primeira hora (quem comentou APP recebe o link no direct)
- [ ] Compartilhado nos Stories

Pilar: Engajamento que vende. Modelo: Momento (começo de ano). Fórmula: A.T.O.M. Ação: comentar APP. (5 slides). Só use preço, bônus ou prazo se existirem de verdade.

Slides

- (Atenção) “Um pequeno hábito para começar o ano com mais leveza.”
- (Tensão) “Escolha uma pausa de 2 minutos por dia.”
- (Oportunidade) “Escolha também uma hora para pedir ajuda.”
- (Oportunidade) “Pequeno hábito, repetido, vira rotina.”
- (Movimento) “Quer apoio no começo do ano? Comente APP e eu te envio o link do Mamãe Nutre.”

Legenda

Não precisa de lista gigante de metas. Um pequeno hábito já muda o ano. ✨ Escolha uma pausa por dia e uma hora para pedir ajuda. Se quiser conhecer o Mamãe Nutre, comente APP e eu te envio o link. Hashtags: #anonovo #maternidade #mamãe #hábitos #autocuidadomaterno

## Stories: rotina diária e ciclo de 7 dias

Os Stories ocorrem todos os dias. Até 14/12 eram de 3 a 5 por dia; de 15/12 em diante é 1 por dia, de manhã (08h às 10h), o clipe principal do ciclo (ajuste de 14/12). Fazem o papel de relacionamento do método T.R.V.L: bastidores, dúvidas e depoimentos reais. Cada clipe é o story principal do dia e o sticker interativo é colocado no app, na parte de baixo da tela. Regra: 1 sticker interativo por dia.

| Dia | Peça | Tema | Sticker | Status |
|---|---|---|---|---|
| Até 04/12 | S1 | Apresentação | Enquete: gestante ou já sou mãe | postado |
| Até 04/12 | S4 | Por dentro do app | Link do app e caixinha de dúvidas | postado |
| Sáb 05/12 | S3 | Lembrete de cuidado | Enquete: já bebeu água hoje (no próprio clipe) | feito |
| Dom 06/12 | S5 | Mito ou verdade | Enquete: mito ou verdade (resposta à tarde) | feito (v2) |
| Seg 07/12 | S6 | Bastidores | Caixinha: qual vídeo quer ver | feito |
| Ter 08/12 | S7 | Carinho da noite | Caixinha: palavra de carinho | feito |
| Qua 09/12 | S1 | Apresentação (ciclo 2) | Enquete: gestante ou já sou mãe | feito |
| Qui 10/12 | S2 | Rotina real (estreia) | Controle deslizante: como está o seu dia | feito (BrotinhoS2, `entregas/qui-10-12/`) |
| Sáb 12/12 | S3 | Lembrete de cuidado (ciclo 2) | Enquete: já bebeu água hoje (no próprio clipe) | feito (`entregas/sab-12-12/`) |
| Dom 13/12 | S4 | Por dentro do app (ciclo 2) | Link do app (a caixinha do dia fica no story do Reel 6) | feito (`entregas/dom-13-12/`) |
| Seg 14/12 | S5 | Mito ou verdade (ciclo 2) | Enquete: mito ou verdade (resposta à tarde, caixinha à noite) | feito (`entregas/seg-14-12/`) |
| Ter 15/12 | S6 | Bastidores (ciclo 2, personagem clara, 1 Story no dia) | Caixinha: qual vídeo quer ver | feito (`stories/s6c.json`, `entregas/ter-15-12/`) |
| Qua 16/12 | S7 | Carinho (ciclo 2, personagem clara, de manhã) | Caixinha: palavra de carinho | feito (`stories/s7c.json`, `entregas/qua-16-12/`) |
| Qui 17/12 | S1 | Apresentação (ciclo 3, personagem clara, de manhã) | Enquete: gestante ou já sou mãe | feito (`stories/s1c.json`, `entregas/qui-17-12/`) |
| Sáb 19/12 | S3 | Lembrete de cuidado (ciclo 3, personagem clara, de manhã) | Enquete: já bebeu água hoje (no próprio clipe) | feito (`stories/s3c.json`, `entregas/sab-19-12/`) |

- [ ] Depois de 08/12, repetir o ciclo todas as semanas com os mesmos clipes e stickers novos. Até qui 10/12: qua S1, qui S2, sex S3, sáb S4, dom S5, seg S6, ter S7. Do sáb 12/12 em diante (ajuste de 12/12, tudo um dia depois): sáb S3, dom S4, seg S5, ter S6, qua S7, qui S1, sex S2.
- [ ] Compartilhar todo Reels e todo carrossel nos Stories no mesmo dia, com enquete ou caixinha.
- [ ] Guardar os melhores nos Destaques.

Textos dos clipes

- S1: “Oi, mamãe! Aqui é o Brotinho de Mãe.” “Um cantinho de apoio e carinho para a sua maternidade.” “Em que fase você está? Responda na enquete!”
- S2: “Como está o seu dia hoje, mamãe?” “Tem dia leve. Tem dia que pesa.” “Arraste o emoji e me conta.”
- S3: “Lembrete rápido da mamãe:” “Já bebeu água hoje?” “Dois minutos de pausa também contam.” “Toque na enquete e me conta.”
- S4: “Quer saber o que tem no app Mamãe Nutre?” “14 guias, receitas e chás para aumentar a produção de leite.” “Toque no link para conhecer.” “Dúvidas? Me manda uma mensagem.”
- S5: Mito ou verdade? “Mãe de verdade nasce sabendo.” “Você já ouviu isso? O que você acha?” “Vote na enquete: mito ou verdade?” (o clipe só pergunta; a resposta vem num story à tarde: “É mito! Ninguém nasce sabendo. Toda mãe aprende no dia a dia.”, e à noite a caixinha “Que outro mito você quer que eu desmonte?”. Versão anterior, que já respondia no próprio clipe: `stories/s5-v1.json`.)
- S6: “Bastidores: de onde vêm as ideias dos vídeos?” “Das dúvidas e das histórias de vocês.” “Qual vídeo você quer ver? Conta na caixinha!”
- S7: “Mamãe, hoje você deu conta.” “Mesmo cansada, você fez muito.” “Escreva na caixinha uma palavra de carinho para outra mãe.”

## Modelos, hashtags e checklists

Use estes modelos e checklists em todas as peças.

### Checklist de cada Reels

- [ ] Hook nos 3 primeiros segundos
- [ ] História ou situação real da mãe
- [ ] Chamada para ação clara e única
- [ ] Música adequada, em volume baixo
- [ ] Legenda na tela, sem ficar atrás dos botões do app
- [ ] Capa definida (texto sugerido na ficha)
- [ ] Legenda da plataforma colada (não a mesma nas duas) e hashtags no final

### Checklist de cada carrossel

- [ ] Gancho no slide 1, com no máximo 12 palavras
- [ ] História ou situação real da mãe
- [ ] Prova social verdadeira (conteúdo do app, pergunta real ou depoimento autorizado)
- [ ] Chamada para ação única e simples no último slide
- [ ] Formatação atraente: texto grande, no máximo 20 palavras por slide
- [ ] Nenhuma promessa de resultado, ganho ou saúde

### Checklist diário

- [ ] Postar no horário do calendário
- [ ] Responder todos os comentários na primeira hora
- [ ] Enviar o link no direct para quem comentou APP ou RECEITAS
- [ ] Postar os Stories do dia e colocar o sticker
- [ ] Anotar as perguntas que se repetem (viram o Carrossel 7 e novos vídeos)

### Respostas prontas para comentários

- “Como compro?” ou “Quanto custa?”: “Oi! Te mando as informações agora por mensagem 💛”
- “Funciona?”: “O Mamãe Nutre é um app de apoio e informação para a rotina de quem amamenta. Ele não substitui o acompanhamento de um profissional de saúde 💛”
- Pergunta sobre saúde, dúvida de produção de leite, dor ou problema com o bebê: “Que bom que você trouxe isso. Para esse caso, o melhor é conversar com o seu médico ou uma consultora de amamentação 💛”

## Métricas e ajustes

Todo domingo, gaste 15 minutos anotando os números da semana e decidindo o que repetir. Compare as peças entre si, não com números de internet.

| O que anotar | Onde ver | O que decidir |
|---|---|---|
| Visualizações, seguidores novos e envios dos Reels | Estatísticas do Reels | Quais Reels repostar e quais temas pedir em vídeos novos |
| Salvamentos e compartilhamentos dos carrosséis | Estatísticas do post | Quais temas viram novos carrosséis |
| Comentários APP e RECEITAS | Comentários e direct | Se a chamada funciona. Se não, teste “Link na bio” ou uma pergunta antes do APP |
| Cliques no link e vendas | Link da bio e Kiwify | Se a mensagem do direct e a página de vendas precisam de ajuste |
| Horários mais ativos | Estatísticas > Público | Mover as publicações para os picos reais depois de 2 semanas |

- [ ] Domingo da semana 1 (13/12): anotar os números e ver quais horários funcionaram.
- [ ] Domingo da semana 2 (20/12): manter só os 2 melhores horários e repetir os temas das 3 peças com mais salvamentos e envios.
- [ ] Domingo da semana 3 (27/12): escolher os Reels das reciclagens e pedir novos vídeos nos temas campeões.
- [ ] Domingo da semana 4 (3/01): balanço do mês e planejamento de janeiro.
