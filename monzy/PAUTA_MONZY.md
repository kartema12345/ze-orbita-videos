# Monzy: vídeos diários no canal FhaaB Gamer

Pasta separada do Zé Órbita. Nada daqui vai para as contas do Zé Órbita, e nada do Zé Órbita vai para o FhaaB Gamer.

## REPROVADO PELO DONO (24/12/2026, vale acima de tudo)

- Bonecos inventados estão PROIBIDOS nos vídeos sobre o jogo: "não tem nada a ver com o jogo", "ninguém vai querer jogar". Os vídeos 02, 03 e 04 foram reprovados: não publicar. O 02 está como rascunho no Buffer (6b2cff572880381f195115cf).
- O jogo é de Pokémon e o vídeo tem de mostrar o jogo de verdade: GRAVAÇÃO DE TELA real do PokeIdle.io, feita pelo dono, em `monzy/gravacoes/`. Não desenhar Pokémon nem imitar a tela do jogo, e não baixar vídeo de outros canais.
- Sem gravação que sirva para o roteiro: não produzir nem publicar. Lembrar o dono, em uma frase, de qual gravação falta.
- Não repetir a mesma ideia com outra cor: cada Short do dia usa um FORMATO diferente da lista abaixo.
- Bonecos, cards e raposa só na parte do Monzy, e de preferência também com a tela real do Monzy.

## Estilo sem gravação (24/12/2026, AGUARDANDO APROVAÇÃO DO DONO)

- O dono disse que não vai gravar a tela ("não tem como ficar gravando") e pediu para criar a partir da pesquisa. Alternativa feita em `monzy/v3`: animação gráfica com números, relógio, quiz e avisos do jogo, sem nenhum personagem. Nomes de Pokémon só em texto.
- Prontos, NÃO publicados: `monzy_05_24_mil_pontos.mp4` (dados), `monzy_06_qual_inicial.mp4` (quiz, voz pf_dora), `monzy_07_tres_erros.mp4` (contagem). Publicar só depois do sim do dono.
- Se aprovado, este estilo passa a valer quando não houver gravação, sempre com formato visual novo.
- Outros ganchos confirmados no site oficial: 18 ginásios (campeão ganha +25% de dano do tipo); 25 bosses lendários; bicicleta de até +250% de velocidade; guerra de guilds automática todo dia às 19h de Brasília; 1.277 espécies; 796 formas shiny; PvP de Bronze a Challenger a partir do nível 80.

## Montagem com gravação real

- Tela em pé: gravação do jogo ocupa a largura toda, com zoom no que importa (o Pokémon, o brilho, a barra de vida, o número). Nada de tela inteira do PC pequenininha no meio.
- Cortes a cada 2 a 3 s. Abrir pelo melhor momento da gravação. Manter o som do jogo baixo sob a voz.
- Legendas, voz, trilha e cartão final: reaproveitar `monzy/v2` (voz.py, legenda, planos, fim).
- Esconder nick, chat, e-mail e saldo, se aparecerem.

## Formatos e ideias (jogo na maior parte, Monzy nos últimos 8 a 10 s)

1. FLAGRA: shiny aparecendo e sendo capturado | Monzy: aviso de shiny no Mercado
2. ESCOLHA: Bulbasaur, Charmander ou Squirtle? Vota nos comentários | Monzy: guia Começando agora
3. DUELO: 10 minutos na hunt A contra 10 na hunt B, com os números reais na tela | Monzy: avaliador de hunts
4. ADIVINHA: quanto vale esse shiny? Pausa e chuta | Monzy: Precificador
5. ERRO QUE CUSTA CARO: o time inteiro caiu e lá se foram 10% do XP do nível | Monzy: avaliador de hunts
6. CONTAGEM: 30 segundos para jogar a bola antes de o corpo sumir | Monzy: 4 contas numa janela
7. ANTES E DEPOIS: a evolução ao vivo | Monzy: guia
8. CHEFÃO: o Pokémon gigante contra o meu time | Monzy: 4 contas
9. QUEM GANHA?: PvP automático, para no meio e pergunta | Monzy: 4 contas
10. DO ZERO: primeiros 5 minutos numa conta nova, em 40 segundos | Monzy: grátis com 1 conta

## Fatos a mais (blog de fã https://pokeidle.blog.br, verificado por eles em 22/12/2026; conferir na gravação)

- Só para maiores de 18. Iniciais: Bulbasaur, Charmander e Squirtle.
- Área acima do nível do treinador fica trancada. O time todo caiu: perde 10% do XP do nível atual e volta ao Centro Pokémon com cura grátis.
- Evoluir pede o nível certo e uma pedra do tipo.
- DIVERGÊNCIA: PvP a partir do nível 80 (site oficial) ou 150 (blog). Não citar nível até conferir.
- Planos do Monzy: o vitalício saiu de venda por decisão do dono em 23/12. Não citar. Conferir os planos no site.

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
- Usar gravações de tela reais assim que o dono mandar. Sem gravação, não produzir.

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
- Fatos de preço: grátis, 1 conta; mensal R$ 4,90, 4 contas, 30 dias, sem renovação automática. Conferir o site antes de cada vídeo.

## Prontos sem publicar

(nenhum: 02, 03 e 04 reprovados)

## Limite de envio (descoberto em 24/12/2026)

- O Buffer recusou o 2º e o 3º Short do dia: "maximum number of posts YouTube allows in a day (1)". Zapier e Metricool estão ligados só ao canal do Zé Órbita: não usar para o Monzy.
- Para chegar a 3 por dia, o dono precisa ligar o FhaaB Gamer em outra rota (sugestão: uma segunda conexão do YouTube no Zapier). Até lá: 1 por dia pelo Buffer e os outros entregues prontos.

## Agendados

(nenhum)

## Publicados

- 23/12/2026 16:55 | 01 PokeIdle.io: 4 contas em 1 janela com o Monzy (mensal em promoção: R$ 4,90) | id I-4T_Y-0E14 | https://www.youtube.com/watch?v=I-4T_Y-0E14 | Buffer 6b2c274bee91708c6ecb0b3a | 74 s | arquivo `monzy/monzy_01.mp4`, projeto `monzy/v1` | 5 views em 24/12 8:17
- 22/12/2026 11:46 | Short "Como upar no PokeIdle.io dormindo", postado fora desta rotina | id FuK11zsHuok | 37 views em 23/12, 46 em 24/12 8:17

## Comentários respondidos (ids)

