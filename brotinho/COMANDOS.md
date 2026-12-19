# Brotinho de Mãe: como produzir (plano de 5 semanas, 02/12 a 02/01; do sáb 12/12 em diante tudo um dia depois, ver ajuste de 12/12 em ROTEIROS.md)

Tudo da Brotinho vive no branch `main` do repositório `claude-motion` (decisão de 17/12: um branch só para todos os projetos). O plano único é `brotinho/ROTEIROS.md` (as 5 semanas do doc, com os ajustes de 04/12: textos, datas, horários, legendas, hashtags, status). Os mesmos textos, já prontos para render, estão em `brotinho/semana-04-09.json`, `brotinho/reels/` e `brotinho/stories/`. Não existe outro plano: não abrir docs antigos nem outras branches.

Ao entregar as peças, sempre dizer o horário de postagem no Instagram e no TikTok de cada uma (horário de Brasília, tirado de `brotinho/ROTEIROS.md`; se a peça não vai para uma das redes, dizer isso). Mandar também, na mensagem, as legendas de cada peça (Instagram e TikTok), com hashtags, capa e comentário fixado/primeiro comentário, copiadas de `brotinho/ROTEIROS.md`; Stories sem legenda: dizer o texto/sticker.

Regra fixa (13/12): **sem aviso médico** (“Conteúdo informativo. Não substitui orientação médica.”) em nenhuma peça, tela ou legenda; ver ajuste de 13/12 em `ROTEIROS.md`.

Regras fixas (14/12): **o perfil é para todas as mães**, não só para mães de primeira viagem (textos, legendas e hashtags novos falam com todas; sem #maedeprimeiraviagem). **A partir de ter 15/12 a personagem principal é a clara** (morena recolorida, pele clara): toda peça nova, conforme for pedida, leva `"mae": "clara"` no JSON do Reel/Story e nas props de BrotinhoFundo/BrotinhoSlide. Peças já entregues não mudam. Também desde 14/12: **1 Story por dia**, **5 Reels por semana no Instagram** (2 extras nos dias de carrossel, às 19:00) e **8 posts por semana no TikTok** (os 5 Reels + os 3 carrosséis em modo foto). Ver ajuste de 14/12 em `ROTEIROS.md`.

Regra fixa (17/12): **a legenda do TikTok tem limite de 500 caracteres**, contando texto, emojis e hashtags juntos. Toda legenda de TikTok (e a do carrossel em modo foto) precisa caber nisso; conferir o tamanho antes de entregar e encurtar se passar. Em 17/12, a legenda do Carrossel 5 tem 397 caracteres com hashtags.

**Capa animada sempre (17/12):** todo carrossel novo sai com a capa animada do slide 1 (`sh scripts/brotinho.sh capa capa-cN '{...}'`, loop de 6 s, sem som, só Instagram; no TikTok em modo foto vai o slide 1 em PNG). Entra como item `arquivo` no dia em `semana-04-09.json` e na entrega, e o pacote para o Instagram leva a capa animada no lugar do slide 1.

**Assuntos diferentes (17/12):** Reel e carrossel do mesmo dia não repetem assunto.

Regra fixa: **nunca excluir nada** (arquivos, componentes, versões, samples, entregas). Versão antiga vai para `entregas/versoes-anteriores/` e o código antigo fica ao lado do novo.

## 1. Preparar (uma vez por sessão)

```bash
git clone -b ccr-f85833bc-8b2src https://github.com/eduardoavelinomaciel-spec/claude-motion.git
cd claude-motion && npm ci
```

## 2. Gerar o dia (sem o Claude, sem gastar tokens)

```bash
sh scripts/brotinho-semana.sh brotinho/semana-04-09.json sab-05-12   # um dia → entregas/sab-05-12/brotinho.sab5-...
sh scripts/brotinho-semana.sh brotinho/semana-04-09.json             # semana toda
```

Dias: `sex-04-12`, `sab-05-12`, `dom-06-12`, `seg-07-12`, `ter-08-12`, `qua-09-12`, `qui-10-12`, `sab-12-12`, `dom-13-12`, `seg-14-12`, `ter-15-12`, `qua-16-12`, `qui-17-12` (o conteúdo de sexta 11/12 foi para o sábado; a pasta antiga está em `entregas/versoes-anteriores/sex-11-12/`).

Uma peça só:

```bash
sh scripts/brotinho.sh reel r03 --draft   # rascunho + 8 quadros em out/sheets/ (revisão barata)
sh scripts/brotinho.sh reel r03           # final com som → entregas/brotinho-r03.mp4 + capa
sh scripts/brotinho.sh capa capa-c4 '{"total":6,"lines":["...","..."],"accent":2,"mae":"clara"}'   # capa de carrossel animada (loop de 6 s, sem som) → entregas/brotinho-capa-c4.mp4
```

## 3. Pedido curto para o Claude (um por dia)

```
Brotinho: gere o dia <dia> com sh scripts/brotinho-semana.sh brotinho/semana-04-09.json <dia>. Leia só brotinho/COMANDOS.md. Revise só o rascunho dos vídeos (--draft), marque "feito" no status de brotinho/ROTEIROS.md, faça commit e push no main e me mande entregas/<dia>/.
```

Para mudar um texto: edite `brotinho/ROTEIROS.md` e o mesmo texto em `semana-04-09.json` (stills e carrosséis) ou em `reels/`/`stories/` (vídeos).

## Postar sem perder qualidade

Os vídeos saem de `scripts/brotinho.sh` prontos para upload (H.264 1080x1920, cor padrão BT.709). A perda que sobra acontece no caminho e no app:

- Passar o arquivo para o celular sem recompressão: AirDrop, cabo, Google Drive/Dropbox (baixar o arquivo, não a prévia) ou WhatsApp como **documento**. Nunca como vídeo comum no WhatsApp/Telegram.
- TikTok: ligar "Permitir uploads em alta qualidade" (Configurações e privacidade › Economia de dados/Uso de dados, e também no botão de qualidade na tela de postar, quando aparecer). Postar no Wi-Fi.
- Instagram: ligar "Fazer upload na qualidade mais alta" (Configurações › Uso de dados e qualidade de mídia). Postar no Wi-Fi.
- Não editar nem cortar no editor do app (cada edição recomprime); usar o arquivo como está.
- Nos primeiros minutos o TikTok pode mostrar uma versão mais leve; a definição melhora depois do processamento.

## Como os arquivos se ligam

- `brotinho/reels/<nome>.json` e `brotinho/stories/<nome>.json`: roteiro curto (telas, rosto, bebê, prop). `brotinho/plan.py` vira timeline em `timelines/auto/`; `src/brotinho/BrotinhoReel.tsx` desenha e `sfx/cues/brotinho-reel.py` faz o som.
- Campo do roteiro inteiro: `"mae"` (`morena`, padrão, usada até 14/12; `clara`, obrigatória a partir de 15/12; `branca` é a personagem do Reel 1 original, guardada e sem uso).
- Campos de cada tela: `text` (2 linhas), `style` (`card`, `bubble`, `checklist`), `face` (neutra, cansada, exausta, forcado, sorriso, feliz, emocionada, pensativa), `bebe` (dormindo, acordado, agitado), `prop` (relogio, rabisco, susto, lagrima, tempo, duvida, zzz, celular).
- Última tela (`cta`): nos Reels fica 3 s a mais por padrão (pedido de 11/12); `"hold": <segundos>` no `cta` muda isso numa peça. Stories não ganham tempo extra. `propDy` numa tela desce o prop quando o card é alto (Reel 5).
- Capa animada de carrossel: `BrotinhoSlideCapa` (`src/brotinho/SlideAnim.tsx`), mesmo layout do slide 1, loop de 6 s em que o primeiro quadro é a capa inteira (é o que aparece no feed). Só para o Instagram (o modo foto do TikTok não aceita vídeo: lá vai o slide 1 em PNG).
- Stills: `BrotinhoTexto` (story de texto), `BrotinhoFundo` (fundo de enquete/caixinha), `BrotinhoSlide` (carrossel), em `src/brotinho/Stills.tsx`.
- Peças feitas à mão antes do modo econômico (não mexer, só reusar): BrotinhoR01, BrotinhoR02, BrotinhoS2, BrotinhoS3, BrotinhoS4, destaques (`entregas/destaques/`).
