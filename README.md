# SoccerGame

Jogo de futebol que roda no navegador e pode ser instalado no celular ou no computador como um app (funciona offline depois da primeira abertura).

- 5 níveis de dificuldade, partidas 11 contra 11, câmera de transmissão e replays
- Premier League e LaLiga 26/27 com elencos completos, Champions League no formato atual e Copa do Mundo com 48 seleções
- Carreira de jogador e de técnico, mercado de transferências, evolução dos jogadores
- Faltas, cartões e suspensões, pênaltis e faltas com o chute desenhado com o dedo
- 6 idiomas: português, inglês, espanhol, francês, italiano e alemão

## Publicar no GitHub Pages

1. Envie esta pasta para um repositório chamado `soccer-game`, na branch `main`.
2. No repositório, abra **Settings → Pages** e em **Source** escolha **GitHub Actions**.
3. O workflow `Publicar no GitHub Pages` roda sozinho a cada envio. Ao terminar, o jogo fica em
   `https://SEU-USUARIO.github.io/Soccer-Game/`

Este jogo: https://oanonimomilionario.github.io/Soccer-Game/.

## Instalar

- **Android (Chrome):** abra o link do jogo e toque em **Instalar app** (ou menu ⋮ → **Adicionar à tela inicial**).
- **iPhone/iPad (Safari):** toque em **Compartilhar → Adicionar à Tela de Início**.
- **Computador (Chrome/Edge):** clique no ícone de instalar na barra de endereço.

O jogo abre em tela cheia e na horizontal. O progresso fica salvo no próprio aparelho.

## Rodar no computador

Abra um servidor na pasta (o modo offline só funciona via `http://`, não abrindo o arquivo direto):

```
python3 -m http.server 8000
```

e acesse `http://localhost:8000`.

## Modo offline

O `sw.js` guarda todos os arquivos do jogo no aparelho. A lista é gerada por `tools/build-sw.py`, que o GitHub Actions roda antes de cada publicação; com isso, quem já instalou recebe a versão nova na próxima abertura.

## Créditos

Escudos dos clubes e seleções: FootyLogos. Marcas, escudos e nomes pertencem aos seus donos; este é um projeto de fã, sem fins comerciais.
