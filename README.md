# Vaspunch

Jogo de luta de rua para navegador. Abra `index.html` para jogar; mantenha os arquivos JavaScript, CSS, a pasta `characters` e as imagens junto ao jogo.

## Modos de jogo

Na tela inicial, escolha entre **Modo História** e **Modo Versus**.

- **História:** mapa e lutador são automáticos, nesta ordem: Bonde do Asfalto com Reyel → Empresa • Jabil com Victorya → Balbina abandonada com FanecoJJ. A campanha salva o próximo mapa no navegador. Ao concluir cada mapa, libera os trajes alternativos do lutador daquela campanha.
- **Versus:** duelo local para duas pessoas. P1 usa teclado (setas ou WASD; Z, X e C para golpes). P2 usa o primeiro controle conectado (direcional; A/✕ soco; X/□ e Y/△ golpes fortes). P1 e P2 escolhem lutadores separados na tela de roleta. As arenas usam as imagens atuais até chegarem as artes próprias do Versus.

Os mapas do modo História seguem estas campanhas:

- **Bonde do Asfalto:** a campanha original, terminando no General dos Crackudos.
- **Empresa • Jabil:** portaria → linha de produção → sala da chefia. Enfrente funcionários uniformizados; o chefe final é **Mineiro Arrombado**, com bata Jabil e óculos circulares.
- **Balbina abandonada:** cidade abandonada → UBS Balbina → sala de vacinação. Enfrente as criaturas da UBS e o **Médico Distorcido**.

Derrote todos os inimigos, espere o sinal **GO >** e caminhe até a borda direita para entrar na próxima área. A última área de cada campanha termina ao derrotar o chefe. Tentar novamente reinicia o mapa atual; no Versus, inicia a revanche com os mesmos lutadores.

Os três novos adversários têm seis quadros: guarda, dois passos, preparação do golpe, soco e reação ao dano. Ao serem derrotados, a reação inclina e desaparece antes da passagem ser liberada. Recortes e âncoras dos pés ficam em `campaigns.js`; as folhas PNG são transparentes.

Para servir localmente com Node.js: `node tests/serve.cjs`, depois abra `http://127.0.0.1:4173`. A rota `/__test` executa verificações de imagens, seleção, progressão, combate, morte e vitória no navegador; os controles de diagnóstico só existem nessa rota.

- **Setas ou WASD:** mover o lutador.
- **Z / J:** socar e quebrar aparelhos que podem soltar latas de cura.
- **X / K:** Impacto Azul, soco forte para a frente, disponível para todos (recarga: 5 s).
- **C / L:** especial exclusivo do personagem (recarga independente).
- **Celular:** direcional e botões SOCO, AZUL e ÚNICO.

| Personagem | Especial exclusivo | Recarga |
| --- | --- | --- |
| Reyel Gwynokami | Espada tecnológica verde com corte frontal em área | 8 s |
| Rafael Kujo | Bigodinho e velocidade dobrada durante 5 s | 10 s |
| Hideki Japacama | Lança Miku estilizada, balão “nico nico niii”, melodia e voz sintetizada | 8 s |
| Benchimol | Quipá e estrelas de Davi douradas pelas mãos | 8 s |
| Marcus Darkraven | Rajada de pães de queijo pelos punhos | 7 s |
| FanecoJJ | Mordida feroz com queixo que se estende | 7 s |
| Victorya Myttics | Rajada com dinossauro, Sonic, trem, quebra-cabeça e fidget spinner | 9 s |
| Kevin Goldenslayer | Grito “OOO CRAAAUDJEEEE” em balão e onda de impacto | 8 s |

Os especiais atacam na direção em que o personagem está olhando. A recarga aparece na arena e nos botões de toque. O som segue o botão de áudio do menu; a voz sintetizada depende das vozes disponíveis no navegador. A melodia do Hideki funciona sem arquivos de áudio externos.

Ao perder a última vida, a tela de fim mostra os oito lutadores no céu. Use **Tentar de novo** para reiniciar o mapa ou **Menu de modos** para voltar. No Versus, **Revanche** reinicia o duelo e **Escolher lutador** volta à roleta.

## Branches de personagens

A `main` reúne todos os especiais. Cada branch de personagem parte da mesma base compartilhada e contém apenas a implementação exclusiva daquele lutador, em `characters/<nome>.js`. As demais entradas são reservadas até a integração. As correções do chefe, o soco azul, os controles e a tela de morte pertencem à base comum.

Verificação local: `node tests/special-moves.test.cjs`.

## Controle (gamepad)

Controles com mapeamento padrão da Gamepad API, incluindo modelos compatíveis com Xbox e PlayStation:

- Analógico esquerdo ou direcional: mover; esquerda/direita selecionam lutadores no menu.
- A / ✕: soco; confirma nos menus e tenta novamente na tela de morte.
- X / □: soco especial azul.
- Y / △: especial exclusivo.
- B / ○: voltar; na tela de morte abre a seleção de lutadores.
- LB / L1 e RB / R1: traje anterior e próximo.
- Start / Options: confirmar nos menus.

Conecte o controle, dê foco à janela e aperte um botão para o navegador detectá-lo. Solte e pressione novamente para confirmar. O analógico tem zona morta de 25% para evitar movimento involuntário. Teclado e toque continuam disponíveis. Ao desconectar ou tirar o foco da janela, os comandos do controle são liberados. O navegador precisa oferecer a Gamepad API; se o arquivo local não expuser o controle, sirva a pasta por localhost ou HTTPS.

Teste do controle: `node tests/gamepad-input.test.cjs`.

## Balbina abandonada

Os três ambientes têm névoa animada, que fica estática quando a preferência de movimento reduzido está ativa. A campanha Balbina é separada do Bonde do Asfalto. As artes e os prompts estão nos arquivos vaspunch-balbina-*.png e balbina-cenarios-prompts.txt.

Teste da névoa: node tests/scene-fog.test.cjs.
