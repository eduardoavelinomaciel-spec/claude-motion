@AGENTS.md

## Git: um branch só (decisão da usuária, 17/12/2026)
Todo o trabalho (Cara de Rica, Brotinho e qualquer outro projeto) fica no branch `main`. Esta regra vale por cima do branch que o ambiente cria para cada sessão.
- No início da sessão: `git fetch origin main && git checkout main && git pull --ff-only origin main`.
- Commit e push sempre no `main` (`git push origin main`). Não criar nem usar outros branches.
- Se o push for recusado porque o `main` remoto andou: `git pull --no-rebase origin main`, resolver sem perder nada e enviar de novo.

## Brotinho de Mãe: Projeto @brotinhodemae (Instagram e TikTok)

Vale por cima das regras antigas em `brotinho/COMANDOS.md` e `brotinho/ROTEIROS.md`. Peças: `brotinho/CRONOGRAMA_7_DIAS.md`. Mídia: `brotinho/INVENTARIO_MIDIA.md` (os caminhos `midia/` são `brotinho/midia/`).

Meta principal: 1ª venda do app de amamentação **Mamãe Nutre** sem deixar o perfil com cara de catálogo.

### 1. Regras técnicas fixas
- Formato: **100% Reels** (sem carrosséis).
- Duração alvo: **7.0s exatos** nos dois horários.
- Ritmo: **2 vídeos por dia** (`12h` e `19h`), sempre com **7 horas de intervalo**.
- Visual: cenário de fundo fixo (**sem piscar**), **fonte oficial do projeto** e áudio original 100% mutado nos cortes de vídeo real.
- Renderização: **nunca renderizar localmente**. Atualizar apenas o necessário e disparar `.github/workflows/render_video.yml` para publicar o MP4 final nas **Releases**.
- Já postados (ignorar na seleção de inéditos): vídeo da madrugada, `reels_cozinha_pronto.mp4` e `reels_mae_pronto.mp4`.

### 2. Proteção contra selo automático "Reel original de..." (vídeos cedidos pela Patrícia)
- Nos vídeos das 19h que usam arquivos cedidos pela Patrícia, aplique sempre:
  - Leve zoom/reenquadramento (**108% a 115%**), deslocando a posição dos pixels (e removendo a pessoa recortada no canto inferior esquerdo do vídeo de 59s).
  - Ajuste sutil de brilho e contraste.
  - Áudio original **100% mutado** (música instrumental em alta no volume **5%** adicionada direto no Instagram).
  - Camadas próprias do `@brotinhodemae` preservadas: capa ilustrada (`0.5s`), legenda/faixa na fonte oficial, tela legível do app (`2.0s`) e card final animado (`1.2s`).

### 3. Estrutura híbrida de 7.0s por horário
- **12h (identificação e compartilhamento — foco em C / Conexão do A.C.E):**
  - `0.0s–0.5s`: capa ilustrada no frame `00:00` com hook curto (A — Atenção).
  - `0.5s–5.8s` (`5.3s`): cena ou animação de identificação materna (POV, Desabafo ou Listagem curta), sem promessa comercial na tela.
  - `5.8s–7.0s` (`1.2s`): personagem sorrindo de boca fechada, sem mostrar os dentes (`"face": "feliz"`), com frase de acolhimento (`"Um dia de cada vez 🌱"`), deixando a chamada do app só para as 19h.
- **19h (prova real e app — foco em A / Autoridade e E / Engajamento do A.C.E):**
  - `0.0s–0.5s`: capa ilustrada no frame `00:00` com título da estratégia (sem trava proibindo promessas; manter inclusive `"Rotina simples, leite garantido no dia"`).
  - `0.5s–3.8s` (`3.3s`): prova real da mãe com o leite (foto ou vídeo limpo com a proteção da seção 2).
  - `3.8s–5.8s` (`2.0s`): corte suave único para uma tela legível do app **Mamãe Nutre**, já rolando desde o início, sem capa ou imagem parada antes (recortando a parte inferior quando vier do vídeo de 59s para remover a pessoa no canto).
  - `5.8s–7.0s` (`1.2s`): card final animado da personagem sorrindo de boca fechada, sem mostrar os dentes (`"face": "feliz"`), com `"Conheça o app Mamãe Nutre 🌱"` (texto neutro, nunca usar `"Comente APP"` nem citar `"link na bio"`).

### 4. Calendário e método aplicado
- Calendário ativo começa em **quinta, 24/12/2026** (Dia 3 original), mantendo domingo em **27/12/2026**, segunda em **28/12/2026** e movendo o Dia 1 original para **terça, 29/12/2026** e terminando em **sexta, 01/01/2027** (18 Reels; 24/12 às 12h é o especial de Natal e o vídeo que estava lá, "3 coisas que cansam", ficou guardado, sem data, porque 01/01 às 12h também é de Ano Novo; 25/12 às 12h também é de Natal; os dois de quarta, 23/12, passaram para 31/12; às 19h de 31/12 entrou o especial de Ano Novo, e o "Olha esse resultado" ficou guardado, sem data). Saídas em pastas `AAAA-MM-DD/` (`12h.mp4`, `19h.mp4`, `legendas.txt`) nas Releases.
- **Semana seguinte pronta: sábado, 02/01, a sexta, 08/01/2027** (14 Reels com a `morena`, Release `brotinho-2027-01-02-a-08`).
- **Semana de 09/01 a 15/01/2027 também pronta** (14 Reels, estreia da `ruiva`, Release `brotinho-2027-01-09-a-15`; as 19h usam cenas de `midia/video_cozinha.mp4`, liberado pela usuária em 30/12). A próxima começa em 16/01 com a `claraTranca`.
- **Personagem intercalada por semana (pedido da usuária, 29/12/2026; `ruiva` aprovada em 30/12/2026):** rodízio de três, uma semana cada, na ordem `morena`, `ruiva`, `clara` (campo `"mae"` no JSON de cada Reel, sempre preenchido). Semanas de sábado a sexta: até 01/01/2027 às 12h `clara` (já pronta); 02/01 a 08/01 `morena` (já pronta; estreia em 01/01 às 19h); 09/01 a 15/01 `ruiva` (estreia, já pronta); 16/01 a 22/01 `claraTranca`; 23/01 a 29/01 `morena`; segue o rodízio. Nunca misturar personagens na mesma semana. **Cabelo novo da `clara` (aprovado em 30/12/2026):** trança de lado, castanho escuro; em toda peça nova dela usar `"mae": "claraTranca"`. O valor `clara` (cachos) fica só para as peças antigas, até 01/01/2027; `claraCoque` e `claraChanel` foram recusadas, não usar. Vale por cima da regra da `clara` em `brotinho/COMANDOS.md`.
- Espinha fixa (T.R.V.L + A.C.E + V.E.N.D.A + A.T.O.M): **Atenção** (capa `0.5s`) -> **Tensão / Exemplo Real / Prova** (miolo `5.3s`) -> **Oportunidade / Desejo** -> **Movimento neutro** (card final `1.2s`).
- Não entregar o passo a passo completo dos protocolos de graça nos vídeos das 19h.

### 5. Publicação e venda fora do vídeo
- **Instagram:** música instrumental em alta no volume **5%**; legenda curta (12h com pergunta leve de identificação; 19h ligando o alívio da cena ao cuidado diário, sem escrever `"link na bio"`). **Sempre com hashtags** (4 por legenda, pedido da usuária).
- **TikTok:** legenda curta com no máximo **2 hashtags** e sem citar link clicável na bio.
- **Vitrine (sem Story diário obrigatório):** destaque único `"Mamãe Nutre"` montado uma vez com sticker de link, 1 vídeo das 19h fixado, resposta pronta para comentário/Direct e mesmo nome/foto no TikTok. Reavaliar após **6 vídeos das 19h** (anotação interna — nunca publicar na legenda).

### 6. Controle de postagens
- Tudo fica em `STATUS.md`, na raiz (sem planilha externa). Quando a usuária disser "postei DATA HORARIO", trocar o status da linha para `postado`, preencher visitas, cliques e vendas se ela informar (nunca inventar números) e enviar ao `main`.
- Nos posts das 19h, atualizar também a contagem "X de 6". Ao chegar a 6, pedir os números e preencher a revisão.
