# SoccerGame 3D

Versão do SoccerGame com jogadores em 3D. Ela fica nesta linha (`soccergame-3d`) e não altera a versão 2D, que continua na `main`.

**Instalar no Android:** abra a página de [Releases](https://github.com/oanonimomilionario/Soccer-Game/releases), escolha a mais recente com o nome **SoccerGame 3D** e baixe **SoccerGame-3D.apk**. O app instala ao lado do SoccerGame 2D, com progresso próprio.

O APK é gerado pelo workflow `Gerar APK SoccerGame 3D` a cada envio para a linha `soccergame-3d`. Precisa de Android 7 ou mais novo.

---

# SoccerGame

Jogo de futebol que roda no navegador e pode ser instalado no celular ou no computador como um app (funciona offline depois da primeira abertura).

- 5 níveis de dificuldade, partidas 11 contra 11, câmera de transmissão e replays
- Premier League, LaLiga e Ligue 1 26/27 com elencos completos, Champions League no formato atual e Copa do Mundo com 48 seleções
- Carreira de jogador e de técnico, mercado de transferências, evolução dos jogadores
- Faltas, cartões e suspensões, pênaltis e faltas com o chute desenhado com o dedo
- 6 idiomas: português, inglês, espanhol, francês, italiano e alemão

## Instalar no Android (APK)

1. Abra **https://github.com/oanonimomilionario/Soccer-Game/releases/latest** no celular.
2. Toque em **SoccerGame.apk** para baixar.
3. Abra o arquivo baixado e toque em **Instalar**. Se o Android pedir, permita instalar apps do navegador ou do gerenciador de arquivos.

O jogo abre em tela cheia, na horizontal, e roda sem internet. O progresso (carreiras, copas, galeria, opções) fica salvo na memória do celular, dentro do app. Cada versão nova instala por cima da anterior e mantém o progresso; só desinstalar o app apaga os dados.

O APK é gerado automaticamente pelo GitHub Actions (workflow `Gerar APK Android`) a cada envio para a branch `main` e aparece na página de Releases.

## Versão web (GitHub Pages)

1. Envie esta pasta para um repositório chamado `soccer-game`, na branch `main`.
2. No repositório, abra **Settings → Pages** e em **Source** escolha **GitHub Actions**.
3. O workflow `Publicar no GitHub Pages` roda sozinho a cada envio. Ao terminar, o jogo fica em
   `https://SEU-USUARIO.github.io/Soccer-Game/`

Este jogo: https://oanonimomilionario.github.io/Soccer-Game/.

## Instalar a versão web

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
