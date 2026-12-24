# Monzy: vídeos diários no canal FhaaB Gamer

Pasta separada do Zé Órbita. Nada daqui vai para as contas do Zé Órbita, e nada do Zé Órbita vai para o FhaaB Gamer.

## Regras do dono (24/12/2026, valem acima das anteriores)

- 3 SHORTS por dia no YouTube, canal FhaaB Gamer (UCi8CZ6fV7Ei6evgk2FBpruQ). Leitura e comentários: Windsor `youtube`, conta 254098. Nunca usar a conta 243498 (Zé Órbita).
- Primeiro o JOGO, depois o Monzy. Motivo do dono: quem não conhece o jogo não vai querer o Monzy. Cada Short explica algo do PokeIdle.io e só no terço final apresenta o Monzy.
- Link do jogo (indicação do dono): https://pokeidle.io/?ref=EBGLAL5. Link do Monzy: https://monzy-app.pages.dev. Na descrição, nessa ordem, dizendo que o primeiro é link de indicação.
- Deixar claro, na fala e na tela, que nestes primeiros meses o mensal está em promoção por R$ 4,90. Não inventar data de fim nem preço futuro.
- ENVIO SÓ PELO BUFFER, canal FhaaB Gamer (upload_asset por url; create_post youtube, type short, categoryId 20). Horários: 11:40, 16:40 e 20:40 (Brasília), com customScheduled. O Windsor aceita 1 envio por dia e essa vaga é do Zé Órbita.
- As ferramentas não criam comentário novo nem fixam: deixar o texto pronto no resumo.

## Formato

- Vertical, 1080x1920, 30 a 55 s, 30 quadros por segundo. Links de Shorts não são clicáveis (https://support.google.com/youtube/answer/13748639): mostrar os endereços na tela.
- Um assunto por Short, gancho visual nos 2 primeiros segundos, pergunta no final. Não repetir roteiro.
- Partir de `monzy/v2`: roteiro.py (falas dos 3), voz.py, main.js (cenas; `?v=a|b|c`), render.py (`python3 render.py a still 1 5` ou `python3 render.py a saida.mp4`). Servidor local na porta 8798, dentro da pasta da versão. Cada vídeo leva cerca de 1 minuto.
- Usar gravações de tela reais assim que o dono mandar. Até lá, "telas ilustrativas" e bichinhos inventados.

## Fatos confirmados do jogo (lidos em https://pokeidle.io em 24/12/2026)

- Jogo online de Pokémon feito por fãs, sem afiliação oficial. Roda no navegador, no computador e no celular, com a mesma conta. Login local, Google ou Discord.
- Grátis, sem barra de energia. A loja de Diamantes tem VIP, boosts e cosméticos; nenhuma hunt, região, boss, ginásio ou fila de PvP é paga.
- NÃO tem modo offline: só roda com a aba aberta. Nunca dizer "dormindo" ou "com o PC desligado".
- Escolhe nick e inicial. O pokémon anda até o selvagem e luta sozinho. O corpo fica 30 s no chão para jogar a Pokébola. As automações cuidam de revive, poção e venda de loot.
- 752 hunts, com nível, tipos e drops próprios. O Hunt Analyser mostra XP e Coins por hora.
- Shiny: 1 em 24.000 por encontro; 796 formas; captura anunciada ao servidor inteiro.
- Casa com XP Share: o registrado recebe de 25% a 100% do XP da hunt.
- PvP ranqueado 1x1 automático a partir do nível 80, equipe de até 5, temporada mensal, de Bronze a Challenger.
- Mercado da Comunidade cobra em Gemas. Gemas envolvem dinheiro real e cripto: não falar em ganhar dinheiro nem em saque.
- Limite de 4 contas por pessoa: informado pelo dono. A página de Termos (https://pokeidle.io/terms) não abriu em 24/12; tentar de novo.

## O que pode e o que não pode

- Só falar de recurso que já está na versão pública (https://github.com/kartema12345/monzy-atualizacoes/releases) e confirmado na memória ou no site.
- Falar em 4 contas, nunca em "várias" ou "ilimitadas". Sem personagens de Pokémon, sem promessa de ganho, sem depoimento, número de usuários ou vaga inventados.
- Não divulgar o farming de pontos da Twitch e da Kick: simular audiência é o tipo de coisa que essas plataformas combatem.
- Não divulgar o up automático (Auto) até o dono confirmar que leu os Termos do PokeIdle.io e que é permitido.
- Avisar no vídeo ou na descrição que é um projeto independente, não oficial.
- Fatos de preço: grátis, 1 conta; mensal R$ 4,90, 4 contas, 30 dias, sem renovação automática; vitalício R$ 99,90. Conferir o site antes de cada vídeo.

## Fila (jogo primeiro, Monzy no final)

1. PvP automático: como funciona a partir do nível 80 | Monzy: 4 contas
2. XP Share da casa: treinar um pokémon sem usar ele | Monzy: guia Começando agora
3. Grátis de verdade? O que é pago e o que não é | Monzy: grátis com 1 conta
4. Primeiros níveis: o que fazer primeiro (dicas do dono) | Monzy: guia Começando agora
5. Quanto vale o seu shiny? | Monzy: Precificador (Pro)
6. Conta principal em XP e as outras em shiny | Monzy: 4 contas lado a lado
7. 30 segundos: por que você perde captura | Monzy: aviso de shiny
8. PC ou celular: dá pra usar a mesma conta | Monzy: programa de Windows
9. Do Bronze ao Challenger: os ranks do PvP | Monzy: 4 contas
10. Shiny barato no Mercado da Comunidade | Monzy: Ajudante do Mercado
11. Como instalar o Monzy com segurança e o aviso do Windows

## Prontos sem publicar

- 03 `monzy/monzy_03_shiny_1_em_24_mil.mp4` | 42 s | título e descrição em `monzy/monzy_03_descricao.txt` | entregue ao dono em 24/12 para ele subir à mão, se quiser: conferir no canal antes de enviar
- 04 `monzy/monzy_04_qual_hunt_escolher.mp4` | 40 s | título e descrição em `monzy/monzy_04_descricao.txt` | mesma observação

## Limite de envio (descoberto em 24/12/2026)

- O Buffer recusou o 2º e o 3º Short do dia: "maximum number of posts YouTube allows in a day (1)". Zapier e Metricool estão ligados só ao canal do Zé Órbita: não usar para o Monzy.
- Para chegar a 3 por dia, o dono precisa ligar o FhaaB Gamer em outra rota (sugestão: uma segunda conexão do YouTube no Zapier). Até lá: 1 por dia pelo Buffer e os outros entregues prontos.

## Agendados

- 24/12/2026 11:40 | 02 Esse jogo de Pokémon luta sozinho enquanto você toma café | Buffer 6b2cff572880381f195115cf | `monzy/monzy_02_jogo_que_luta_sozinho.mp4` | confirmar se saiu e passar para Publicados

## Publicados

- 23/12/2026 16:55 | 01 PokeIdle.io: 4 contas em 1 janela com o Monzy (mensal em promoção: R$ 4,90) | id I-4T_Y-0E14 | https://www.youtube.com/watch?v=I-4T_Y-0E14 | Buffer 6b2c274bee91708c6ecb0b3a | 74 s | arquivo `monzy/monzy_01.mp4`, projeto `monzy/v1` | 5 views em 24/12 8:17
- 22/12/2026 11:46 | Short "Como upar no PokeIdle.io dormindo", postado fora desta rotina | id FuK11zsHuok | 37 views em 23/12, 46 em 24/12 8:17

## Comentários respondidos (ids)

