# Som no Kore

Plugin comunitário independente que mostra o player oficial do Spotify dentro da área de plugins do Kore. Não é um produto oficial da Spotify.

1. Instale pelo catálogo comunitário do Kore e abra o painel **Som no Kore**.
2. Cole um link direto do Spotify para música, playlist, álbum, artista, programa ou episódio.
3. Clique em **Abrir player** e depois em reproduzir no player.

Não usa chave de API, não pede senha, não guarda o link e não carrega o Spotify antes de clicar em abrir. Ao abrir, o player oficial se conecta ao Spotify. Reprodução completa depende do conteúdo, do Spotify e do suporte de mídia protegida do aplicativo. Uma prévia não equivale a reprodução completa. Não promete áudio em segundo plano ao fechar o painel.

## Vitrine

ID `som-no-kore` • Branch `main` • Versão `0.1.0` • Categoria **Integração**. O Kore usa a categoria interna `audio`. Mantenha `kore.json` e `index.js` na raiz.

## Testes

`node --test test.cjs` verifica a validação dos links e a integração com um painel simulado. No desktop do Kore, instale pelo catálogo ou por URL e cole um link conhecido. Confirme que o player aparece e que o áudio é realmente audível; anote se o Spotify tocar só uma prévia e se o áudio encerra ao fechar o painel.
