@AGENTS.md

## Git: um branch só (decisão da usuária, 17/12/2026)
Todo o trabalho (Cara de Rica, Brotinho e qualquer outro projeto) fica no branch `main`. Esta regra vale por cima do branch que o ambiente cria para cada sessão.
- No início da sessão: `git fetch origin main && git checkout main && git pull --ff-only origin main`.
- Commit e push sempre no `main` (`git push origin main`). Não criar nem usar outros branches.
- Se o push for recusado porque o `main` remoto andou: `git pull --no-rebase origin main`, resolver sem perder nada e enviar de novo.

## Brotinho de Mãe: regras fixas dos vídeos (versão híbrida, 23/12/2026)
Valem para todos os vídeos do @brotinhodemae (Instagram e TikTok) e por cima de qualquer regra anterior em `brotinho/COMANDOS.md` ou nas partes antigas de `brotinho/ROTEIROS.md`. Meta: 1ª venda do app Mamãe Nutre sem cara de catálogo. Títulos, caminho de venda e reavaliação: início de `brotinho/ROTEIROS.md`. Peças da semana: `brotinho/CRONOGRAMA_7_DIAS.md`. Mídia e tempos de corte: `brotinho/INVENTARIO_MIDIA.md` (arquivos em `brotinho/midia/`).

- **Formato:** só Reels, 7,0 s exatos, 2 por dia (12h e 19h, 7 h de intervalo). Cenário de fundo fixo, sem piscar. Fonte oficial Fredoka 600.
- **12h (atrair e gerar compartilhamentos):** 0,0-0,5 s capa ilustrada no frame 00:00 | 0,5-5,8 s identificação materna, legenda curta | 5,8-7,0 s personagem sorrindo com frase de acolhimento (ex.: "Um dia de cada vez 🌱"). Sem app e sem promessa comercial na tela. Templates: POV, Desabafo, Listagem curta.
- **19h (mostrar valor):** 0,0-0,5 s capa ilustrada no frame 00:00 | 0,5-3,8 s mãe real com o leite, em foto ou vídeo limpo (3,3 s) | 3,8-5,8 s uma única tela legível do app (2,0 s, corte suave único) | 5,8-7,0 s card final animado com "Conheça o app Mamãe Nutre 🌱". Não entregar o passo a passo completo. Templates: Antes/Depois, Descoberta, Transformação, Prova Social.
- **Vídeo real:** áudio original mutado. No vídeo de 59 s, recortar a parte inferior para tirar a pessoa do canto.
- **Texto neutro:** nunca "Comente APP", "comente QUERO" nem "link na bio", em tela ou legenda.
- **Legendas (entregar com cada vídeo):** Instagram curta (12h com pergunta leve de identificação; 19h ligando o alívio da cena ao cuidado diário) e lembrar da música instrumental em alta no volume 5%. TikTok curta, no máximo 2 hashtags.
- **Clipes:** ignorar os já postados (vídeo da madrugada, `reels_cozinha_pronto.mp4`, `reels_mae_pronto.mp4`). Escolher a janela com ffprobe e ffmpeg (1 quadro/s, baixa resolução), sem ler vídeos inteiros: melhor luz, estabilidade e foco no leite ou na expressão. Movimento real desde o início, sem corte no meio de fala, final com pausa natural ou sorriso.
- **Listar inéditos:** só a tabela arquivo | duração total | início sugerido | fim sugerido | o que aparece (janela de 3,3 s para 19h, 5,3 s para 12h).
- **Render:** nunca local; atualizar o necessário e disparar `.github/workflows/render_video.yml`, que publica o MP4 nas Releases.
