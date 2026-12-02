# Brotinho de Mãe: comandos de produção (qua 02/12 a qua 09/12)

Tudo roda no repositório `claude-motion`, branch `ccr-c24b9e7e-azytrr`.

## 1. Preparar (uma vez por sessão)

```bash
git clone -b ccr-c24b9e7e-azytrr https://github.com/eduardoavelinomaciel-spec/claude-motion.git
cd claude-motion && npm ci
```

## 2. Renderizar (sem gastar tokens: rode você mesmo no terminal)

```bash
sh scripts/brotinho.sh --draft BrotinhoR02            # rascunho + folha de 8 quadros em out/sheets/
sh scripts/brotinho.sh BrotinhoR02 r02                # vídeo final com som → entregas/brotinho-r02.mp4
sh scripts/brotinho.sh --still BrotinhoC01-1 c01-1    # imagem → entregas/c01-1.png
```

## 3. Pedidos para colar no Claude (um por mensagem)

Regra fixa: **Nunca excluir nada** (arquivos, componentes, versões, samples, entregas). Versões antigas vão para `entregas/versoes-anteriores/` e o código antigo fica ao lado do novo (ex.: `src/brotinho/v1/`).

Regras que economizam tokens, já embutidas nos pedidos:
- O roteiro está em `brotinho/ROTEIROS.md`. Não abrir os docs do plano.
- Copiar a peça mais parecida que já existe, sem reescrever do zero: Reel → `src/brotinho/BrotinhoR01.tsx`, Story → `src/brotinho/StoryS2.tsx`, som → `sfx/cues/brotinho-r01.py` ou `brotinho-s2.py`.
- Revisar só com `--draft` (8 quadros pequenos) e só reabrir quadros com problema.
- Não reler arquivos já editados, não buscar novos sons (usar `sfx/samples/meta-open-sound`).
- Entregar só a versão com som, em `entregas/`, e fazer commit no fim.

**Qui 03/12, Reel 2 + Stories S3**
```
Brotinho: faça o Reel 2 de brotinho/ROTEIROS.md como BrotinhoR02 (copie BrotinhoR01, mesma personagem e cenário; cada tela com uma reação visual da mãe/bebê) e o Story S3 como BrotinhoS3 (copie StoryS2: clipe + fundo da enquete). Timeline em timelines/, som em sfx/cues/ copiando os existentes. Revise com scripts/brotinho.sh --draft, renderize com o script, commit e me mande os arquivos.
```

**Sex 04/12, Stories S4 (app)**
```
Brotinho: faça o Story S4 de brotinho/ROTEIROS.md como BrotinhoS4 (copie StoryS2), mostrando um celular com o app Mamãe Nutre, mais um still de texto com o aviso médico. Revise com --draft, renderize, commit e me mande.
```

**Sáb 05/12, Reel 3 + Stories S5**
```
Brotinho: faça o Reel 3 (checklist de autocuidado, celular com o app, "Comente APP" e aviso médico no fim) como BrotinhoR03 copiando BrotinhoR01, e o Story S5 (mito ou verdade + still com a resposta) como BrotinhoS5 copiando StoryS2. Revise com --draft, renderize, commit e me mande.
```

**Dom 06/12, Stories S6**
```
Brotinho: faça o Story S6 (bastidores: a mãe com um caderninho de ideias) como BrotinhoS6 copiando StoryS2, e um fundo para a enquete Dica/Acolhimento. Revise com --draft, renderize, commit e me mande.
```

**Seg 07/12, Carrossel 1 + Stories S7**
```
Brotinho: crie um componente de carrossel 1080×1350 (src/brotinho/Carousel.tsx) na estética atual (parede pêssego, personagem em vinheta pequena, texto grande marrom, um destaque sálvia por slide, número do slide, seta "arraste" nos 5 primeiros) e registre os 6 slides do Carrossel 1 de brotinho/ROTEIROS.md como BrotinhoC01-1..6. Faça também o Story S7 (cenário de noite) copiando StoryS2. Renderize os stills com scripts/brotinho.sh --still, commit e me mande.
```

**Ter 08/12, Reel 4 + Stories S1**
```
Brotinho: faça o Reel 4 de brotinho/ROTEIROS.md como BrotinhoR04 copiando BrotinhoR01, e o Story S1 (apresentação) como BrotinhoS1 copiando StoryS2. Revise com --draft, renderize, commit e me mande.
```

**Qua 09/12, Carrossel 2**
```
Brotinho: registre os 6 slides do Carrossel 2 de brotinho/ROTEIROS.md como BrotinhoC02-1..6 usando src/brotinho/Carousel.tsx. Renderize, commit e me mande. Os Stories de hoje reusam BrotinhoS2 (já em entregas/).
```

Para fazer tudo de uma vez (mais tokens numa sessão só, menos idas e voltas):
```
Brotinho: produza todas as peças "a fazer" de brotinho/ROTEIROS.md seguindo brotinho/COMANDOS.md, uma de cada vez, com --draft antes do render final. Atualize o status na tabela, commit a cada peça e me mande tudo no fim.
```
