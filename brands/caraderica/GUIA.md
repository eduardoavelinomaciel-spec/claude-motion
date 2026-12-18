# Cara de Rica Skincare — guia de produção

Leia este arquivo, `STATUS.md` (o que já existe e o que falta) e `plano-compacto.md` (a semana pedida). Em dúvida sobre o conteúdo de um dia, vale `plano-original.md` (cópia do doc original), com as decisões de `STATUS.md` por cima. Não use os arquivos do guia de postagem antigo (visual anterior).

## Decisões já aprovadas (não mudar sem pedido)
- Visual: identidade v1 (creme, rosé, sálvia, dourado, vinho; Instrument Serif + Inter). Paleta e fontes em `src/caradericaskincare/theme.ts`.
- Fundo sem bolhas. Ondas de água (`Ripples` em `brand.tsx`) saem do objeto principal quando algo pousa na tela.
- Som: só efeitos sonoros sincronizados ao que aparece, sem música. Efeitos gravados em `public/audio/mixkit/`, gerados em `sfx/synth.py`. Exemplo: `sfx/cues/caradericaskincare_reel1.py`.
- Sem preço (R$) nos vídeos, Stories, slides e legendas.
- Story nunca pede "salve": quem assiste não consegue salvar Story. Use enviar, responder ou figurinha.
- Entrega: só versão com som.
- O plano fala em "música instrumental leve": ignorar, vale a regra de efeitos acima.

## Modelos (copie e adapte, não recrie do zero)
| Peça | Componente | Timeline | Som |
|---|---|---|---|
| Reel (lista de itens, erro → jeito certo) | `src/caradericaskincare/Reel1.tsx` | `timelines/caradericaskincare-reel1.json` | `sfx/cues/caradericaskincare_reel1.py` |
| Carrossel (7 slides, capa animada) | `src/caradericaskincare/CarrosselComeceAqui.tsx` | `timelines/caradericaskincare-carrossel-capa.json` | `sfx/cues/caradericaskincare_carrossel_capa.py` |
| Reel Mito ou Verdade (4 afirmações, contagem, placar) | `src/caradericaskincare/MitoVerdade.tsx` (só trocar o JSON) | `timelines/caradericaskincare-mito-parte1.json` | `sfx/cues/caradericaskincare_mito.py --timeline <json>` |
| Carrossel com capa digitada | `src/caradericaskincare/CarrosselConfessar.tsx` | `timelines/caradericaskincare-post1-capa.json` | — |
| Stories 7 s | `src/caradericaskincare/StoriesComeceAqui.tsx`, `StoriesLancamento.tsx` | `timelines/caradericaskincare-story*.json` | `sfx/cues/caradericaskincare_story.py` |

Peça nova = arquivo novo em `src/caradericaskincare/`, timeline nova em `timelines/`, composição registrada em `src/Root.tsx`.

## Fluxo econômico
1. Para cada peça: escrever a timeline, adaptar o modelo, renderizar só stills de checagem (`npx remotion still ... --scale=0.5`) e uma folha de contato.
2. Prévia: 5 s do primeiro Reel da semana (`--frames=0-299`) para aprovação, só se o pedido pedir prévia.
3. Render final, mux, `node scripts/wave.mjs` no mp4.
4. Saída em `out/caraderica/<AAAA-MM-DD>-<peça>/`: mp4 do Reel; para carrossel, **uma única versão dos slides** (decisão de 18/12: a usuária posta só uma; não gerar `instagram/` e `tiktok/` separados; formato a confirmar) e `legendas.txt` (legenda do plano sem preço + hashtags; TikTok curta).
   Sempre mandar as legendas (decisão da usuária): copiar para `brands/caraderica/legendas/<AAAA-MM-DD>.txt`, inclusive em dia só de Stories (texto da figurinha e aviso de dica).
5. Enviar cada arquivo direto no chat, sem zip; nunca reenviar arquivo já enviado (se mudou, só o alterado). Commit e push no `main` (ver CLAUDE.md).
6. Resposta final curta: lista do que foi feito por dia e o que depende de dado real (enquetes, comentários). Sempre com as legendas (Instagram e TikTok) no chat, em bloco pronto para copiar.

Renderizar com `REMOTION_BROWSER=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome` neste ambiente.
