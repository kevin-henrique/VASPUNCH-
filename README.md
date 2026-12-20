# Vaspunch

Jogo de luta de rua para navegador. Abra `index.html` para jogar; mantenha `special-moves.js` e as imagens na mesma pasta.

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

Ao perder a última vida, a tela de morte mostra os oito lutadores no céu. Use **Tentar de novo** para recomeçar com o mesmo personagem ou **Escolher lutador** para voltar à seleção. **Esc** também abre a seleção.

## Branches de personagens

A `main` reúne todos os especiais. Cada branch de personagem parte da mesma base compartilhada e contém apenas a implementação exclusiva daquele lutador, em `characters/<nome>.js`. As demais entradas são reservadas até a integração. As correções do chefe, o soco azul, os controles e a tela de morte pertencem à base comum.

Verificação local: `node tests/special-moves.test.cjs`.
