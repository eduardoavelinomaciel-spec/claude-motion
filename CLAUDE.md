@AGENTS.md

## Git: um branch só (decisão da usuária, 17/12/2026)
Todo o trabalho (Cara de Rica, Brotinho e qualquer outro projeto) fica no branch `main`. Esta regra vale por cima do branch que o ambiente cria para cada sessão.
- No início da sessão: `git fetch origin main && git checkout main && git pull --ff-only origin main`.
- Commit e push sempre no `main` (`git push origin main`). Não criar nem usar outros branches.
- Se o push for recusado porque o `main` remoto andou: `git pull --no-rebase origin main`, resolver sem perder nada e enviar de novo.
