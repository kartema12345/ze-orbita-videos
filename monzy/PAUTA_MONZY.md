# Monzy: vídeos diários no canal FhaaB Gamer

Pasta separada do Zé Órbita. Nada daqui vai para as contas do Zé Órbita, e nada do Zé Órbita vai para o FhaaB Gamer.

## EXPLICAR O QUE É DECK EM TODO SHORT (dono, 01/01/2027: "quem não joga não sabe, precisa dizer o que ele faz pra ajudar no jogo também")

- Nunca falar "melhor deck do PokeIdle" sem explicar antes. Duas falas, umas 9 s no total:
  1. O QUE É: "Já ouviu falar em deck? É um programa que abre até 4 contas do jogo numa janela só." (variar o começo a cada Short)
  2. O QUE FAZ: "O Monzy é o melhor deck do PokeIdle: [duas ajudas]". Escolher 2, as que combinam com o vídeo: avisa de shiny no Mercado, ajuda a pôr preço (Precificador), guia pra quem começa (Começando agora).
- Na tela: "O QUE É UM DECK?" com a janela real do Monzy, "ATÉ 4 CONTAS numa janela só", depois os itens reais do menu, cada um com a ajuda em poucas palavras. Cenas prontas em `monzy/v14/main.js`: `deck1` e `deck2('shi','pre')`.
- Na descrição, a mesma explicação em um parágrafo. Na voz, "déqui".
- Parte final inteira (deck, preço, live, link): até 18 s. Os 29, 30 e 31 são os primeiros assim; os 26, 27 e 28 já tinham subido sem ela.

## LIÇÕES DO ZÉ ÓRBITA (dono, 01/01/2027: "use a experiência coletada do zeorbita" e "sempre faça isso")

- TODO DIA, antes do roteiro: ler `SABEDORIA.md` (partes de YouTube) e os 2 dias mais novos de `ESTUDO.md`. Só ler: não editar nada do Zé. Trazer para cá só o que vale para YouTube e gravação de jogo, em uma linha, dizendo se é medido, indício ou palpite. O que vier de Instagram, Facebook ou TikTok não vale como prova aqui.
- MEDIDO AQUI em 01/01/2027 (6 Shorts: 11, 12, 17, 20, 21 e 22): quase todo mundo fica até uns 5 s e perto da METADE sai entre 5 e 10 s. No segundo 10 restam de 38% a 60%; no 30, de 10% a 37% (o Monzy entrava perto dos 30 s e quase ninguém via). No índice do YouTube (0,5 = típico), de 5 a 10 s estamos em 0,05 a 0,21: bem abaixo. O Zé tem a mesma queda, com 0,29 a 0,53. Parte dela pode ser efeito da medição.
- REGRAS QUE SAÍRAM DISSO (ajuste, não prova):
  1. Quadro 0 com a coisa mais forte à vista, entendida sem ler.
  2. Entre 4 e 8 s, segundo gancho MAIOR: pergunta com chute, virada ou rodada nova. Proibido ali: "No PokeIdle, abre o mapa...", explicação, lista de números.
  3. Não entregar a resposta e parar: emendar na próxima pergunta em menos de 1 s. Prometer a mais difícil logo na primeira fala e mostrar o andamento (2 DE 4).
  4. Pergunta fácil que faça comentar até uns 15 s, e não só no fim.
  5. Um número por vez; no máximo 2 nos primeiros 15 s, quando o tema deixar.
  6. Jogo com 20 a 25 s e vídeo com 35 a 42 s, para o Monzy entrar perto dos 20 s. Encurtar sozinho não destravou o Zé: o que se busca é mais gente chegar ao Monzy.
  7. Acabar logo depois da pergunta final, sem pausa. Legenda nunca cobre o assunto.
  8. Não gastar tempo com capa nem com teste de título: no Zé, título testado falhou, e quase ninguém vê capa de Shorts.
- TESTE: os 29, 30, 31 e os 3 seguintes usam as regras 2 a 6. Partida: mediana de 47% no segundo 10 (os 6 medidos). Meta: 55% ou mais em 4 de 6. Decidir com 48 h no ar e curva liberada. Ler pelo Windsor: campos `video`, `elapsed_video_time_ratio`, `audience_watch_ratio`, `relative_retention_performance`, com filtro `video in [...]`.
- Medir também em 48 h: vídeo com 0 ou poucas views nas primeiras 2 h não é falha.

## PREÇO DO MONZY (dono, 29/12/2026, vale acima das regras de preço mais abaixo)

- O mensal fica em R$ 4,90 até 23/03/2027 (data do site; o dono confirmou em 29/12 que só sobe daqui a uns 2 meses e pouco). ATÉ LÁ, SITE QUE NÃO ABRE NÃO TRAVA A PROGRAMAÇÃO: programar normalmente e não pedir confirmação a ele.
- Só parar e avisar se o site abrir e mostrar outro valor, ou se o dono disser que mudou. Nada com R$ 4,90 pode ser programado para depois de 23/03/2027.

## HASHTAGS (dono, 29/12/2026: "coloque bastante # nos vídeos pra alcançar mais gente")

- Todo Short leva 15 hashtags na descrição, na última linha: 5 do vídeo (começando por #pokeidle #pokemon e o Pokémon que aparece) e 10 fixas: #pokemonbrasil #pokeidleio #jogodepokemon #idlegame #jogosonline #jogogratis #gamesbrasil #gameplay #monzy #shorts.
- Só hashtag ligada ao vídeo, nada de tema alheio. O YouTube ignora todas acima de 60, e excesso ou hashtag enganosa pode tirar o vídeo da busca (https://support.google.com/youtube/answer/6390658). Até 3 aparecem junto do título.
- Vídeo já enviado: editar pelo Windsor (update_video_details, conta 254098, só `description`). O postador não edita.

## ANÚNCIO DA LIVE EM TODO SHORT (dono, 29/12/2026: "nos shorts avisa da minha live, faz anúncios dela")

- Todo Short novo tem uma cena só da live, de 3 a 4 s, depois do preço do Monzy e antes de "LINK NOS COMENTÁRIOS". Substitui a frase curta da live da seção abaixo; o painel do Monzy pode ir na mesma cena, em letra menor.
- NA TELA: "LIVE DE POKEIDLE" grande, "TWITCH: OFHAAB" em destaque e "quase todo dia". Fundo com gravação real do jogo. Sem link, sem selo "AO VIVO" aceso e sem imitar a tela ou o logo da Twitch.
- NA FALA, variar a cada Short, para não cansar. Modelos (na voz, "Ofáb"): "Quer ver o jogo ao vivo? O criador do Monzy faz live quase todo dia: ofhaab, na Twitch." | "Ficou com dúvida? Pergunta na live do ofhaab, na Twitch, quase todo dia." | "Vem jogar com a gente: live de PokeIdle no canal ofhaab, na Twitch."
- IMAGEM DA CENA: `monzy/gravacoes/tela_live_torre.jpg`, recorte limpo de um print da live mandado pelo dono em 29/12, com movimento lento de zoom. A tela inteira da live tem QR de doação, saldo, chat e nome de seguidor: não mostrar nada disso.
- VISTO NO PRINT (29/12/2026): Torre no andar 19 de 40, selvagens nível 1.120, +10% de dano; Mega Charizard Y shiny nível 4.962 (era 3.318 em 24/12); rank Mestre no PvP com 3.486 PR; evento de +125% XP. Bons temas novos: "o que é a Torre?" e "de 3.318 a 4.962 em 5 dias". Faltam gravações para os dois.
- Não inventar horário, número de espectadores, sorteio nem prêmio. Se o dono informar os horários, passar a dizer.
- No comentário, a linha da live vem logo depois do link do jogo. Na descrição, uma linha própria: "Live de PokeIdle quase todo dia na Twitch: canal ofhaab".
- Parte final (Monzy + live + fecho) com até 14 s; o jogo continua sendo a maior parte e o começo do vídeo.

## O CRIADOR TAMBÉM JOGA (dono, 29/12/2026, vale para todos os próximos Shorts)

- Na parte do Monzy, dizer na fala E mostrar na tela: o criador do Monzy também é jogador e tira as dúvidas da galera. Dois caminhos: mensagem no painel do Monzy, ou a live dele na Twitch, canal OFHAAB (nome corrigido pelo dono: ofhaab, com O na frente; não é fhaab), onde geralmente está ao vivo o dia todo.
- Fala modelo: "E o criador também joga: tira sua dúvida no painel do Monzy, ou na live, no canal Ofhaab, na Twitch." Na voz, escrever "Ofáb". Na tela: "O CRIADOR TAMBÉM JOGA" e "Dúvidas: painel do Monzy ou Twitch: OFHAAB" (só o nome, sem link).
- Dizer "quase sempre em live"; nunca "ao vivo agora" nem prometer resposta na hora. Encurtar o resto do Monzy para a parte dele ficar em até 12 s e o Short em até 50 s.
- Descrição: a mesma informação, sem link. Comentário: linha própria com https://www.twitch.tv/ofhaab.
- Os Shorts 20, 21 e 22 já estavam enviados: levam isso só na descrição e no comentário.

## PADRÃO ATUAL: JOGO REAL NA TELA (aprovado pelo dono em 24/12/2026: "agora ficou bom")

- LIBERADO: produzir e publicar neste estilo. O dono pediu: "sempre gere mais nesse pique". Modelos: `monzy/v5` (09, apresentação do jogo) e `monzy/v6` (10, dinheiro e torneios).
- COMO APRESENTAR O MONZY (pedido do dono, 25/12/2026, vale para todos os próximos Shorts): dizer na fala e mostrar na tela que o Monzy é "o melhor deck do PokeIdle". Na voz, escrever "déqui". É a frase de divulgação do dono: logo depois, mostrar um motivo real na tela (4 contas numa janela, Precificador, aviso de shiny). Não citar concorrentes nem inventar ranking, prêmio ou número de usuários. Começa no Short 14; os 11, 12 e 13 saíram sem ela.
- SEM LINK NA TELA e sem link no título (pedido do dono). No final: "LINK NOS COMENTÁRIOS" na tela e na fala. O comentário o dono cola e fixa: o postador publica o comentário, e ele só fixa. Links ficam fora da descrição também.
- Aviso dado ao dono: em Shorts, links em comentários e descrição NÃO são clicáveis (https://support.google.com/youtube/answer/13748639); clicáveis são os do perfil do canal e o "vídeo relacionado". Se ele confirmar que pôs os links no perfil, trocar a frase final para "link no perfil do canal".
- ASSUNTO PEDIDO PELO DONO: convencer pelas vantagens do jogo: vender shiny, Mercado, torneios, prêmio mensal, PvP. Usar números da tela do jogo ou do site oficial.
- LIMITE de honestidade: dizer "preço pedido" quando for anúncio; dizer que não é renda garantida e que é para maiores de 18; nunca "ganhe muito", "dinheiro fácil" ou valor que a pessoa vai ganhar. O próprio site do jogo diz que não promete rendimento.
- Recortes limpos em `monzy/gravacoes/` (ver LEIA.txt; `tela_*.jpg` são telas paradas: anúncio do Charizard, anúncio do Tyranitar, Mundial, Amador, prêmio do mês).
- Para montar: extrair dos recortes, com `fps=30`, os quadros para `f/<trecho>/0001.jpg` e gravar `nf.json` com a contagem. Mundo: recorte em pé de 374x664 (Pokémon grande) ou 330x586 (luta). Janelas centralizadas, fundo desfocado. Zoom lento, corte a cada 1 a 3 s.
- Som original fora. Nunca mostrar chat, saldo, menu Admin, notificação do Windows, painel da NVIDIA ou nome de vendedor.
- Próximos com o mesmo material: Mega Charizard ou Mega Gengar (compara as fichas); como ler o Hunt Analyser; quanto dano o Mega Tyranitar dá; Amador: o torneio pra quem tá começando; anúncio de 130 mil Gemas do Mega Tyranitar.

## Dinheiro no jogo: fatos conferidos (24/12/2026)

- NA TELA DO JOGO: Mundial 35.000 Gemas (US$ 350), último dia do mês, nível 300+. Amador 8.500 Gemas (US$ 85), dia 15, nível 100+, sem shiny, P5 nem lendário. Showdown 180 diamantes, toda quarta às 21h, nível 100+. Ranking de treinadores com "Prêmio do mês". Anúncios: Mega Charizard Y shiny 100 mil Gemas; Mega Tyranitar shiny 130 mil.
- SITE OFICIAL: saque a partir de 1.000 Gemas, em USDT pela Solana; Gema nunca é dada de graça; temporada mensal de PvP com prêmio para o topo; não promete ganho.
- BLOG DE FÃ (https://pokeidle.blog.br/pvp-pokeidle/ e /como-depositar-e-sacar-gemas-pokeidle/): PvP mensal divide 50% da comissão das vendas em Gema entre os 2.000 primeiros, com 10 partidas válidas no mês; saque a US$ 0,009 por Gema; equipe pode pedir documento a partir de 29/12/2026.

## REPROVADO PELO DONO (24/12/2026, vale acima de tudo)

- Bonecos inventados estão PROIBIDOS nos vídeos sobre o jogo: "não tem nada a ver com o jogo", "ninguém vai querer jogar". Os vídeos 02, 03 e 04 foram reprovados: não publicar. O 02 está como rascunho no Buffer (6b2cff572880381f195115cf).
- O jogo é de Pokémon e o vídeo tem de mostrar o jogo de verdade: GRAVAÇÃO DE TELA real do PokeIdle.io, feita pelo dono, em `monzy/gravacoes/`. Não desenhar Pokémon nem imitar a tela do jogo, e não baixar vídeo de outros canais.
- Sem gravação que sirva para o roteiro: não produzir nem publicar. Lembrar o dono, em uma frase, de qual gravação falta.
- Não repetir a mesma ideia com outra cor: cada Short do dia usa um FORMATO diferente da lista abaixo.
- Bonecos, cards e raposa só na parte do Monzy, e de preferência também com a tela real do Monzy.

## Animação gráfica sem o jogo: TAMBÉM NÃO SERVE (dono, 24/12/2026)

- "Como que você vai conquistar uma pessoa sem mostrar como é o jogo?" Todo Short precisa de trechos reais do jogo na tela. Os vídeos 05, 06 e 07 (`monzy/v3`) não saem como estão: roteiro, voz, relógio, contador e cartões servem por cima da gravação real.
- Primeira gravação que chegar: refazer os três com o jogo em tela cheia e mostrar ao dono antes de publicar.
- Outros ganchos confirmados no site oficial: 18 ginásios (campeão ganha +25% de dano do tipo); 25 bosses lendários; bicicleta de até +250% de velocidade; guerra de guilds automática todo dia às 19h de Brasília; 1.277 espécies; 796 formas shiny; PvP de Bronze a Challenger a partir do nível 80.

## Vídeo de teste, AGUARDANDO O DONO (24/12/2026)

- 08 `monzy/monzy_08_rota_charmander.mp4` | 47 s | rota do Charmander do 1 ao 150 em 4 hunts, cena contínua numa estrada (`monzy/v4`) | não publicar sem o sim dele. Rota é relato de youtubers em https://pokeidle.blog.br/onde-upar-pokeidle/ (Paras 1-20, Bulbasaur 20-40, Ivysaur 40-50, Parasect 50-150; evolui no 40 e no 80). Rotas prontas para os próximos: Squirtle (Geodude, Diglett, Rhyhorn, Onix, Charizard) e Bulbasaur (Geodude, Diglett, Rhyhorn, Rhydon ou Onix).

## Gameplay real que pode ser reutilizado (conferido na API do YouTube em 24/12/2026)

Canal Lorde Dos Games, licença Creative Commons (reutilização permitida com crédito), HD, sobre o PokeIdle.io:
- YAlodZWFHAo | O Pokémon MMO Que Caça Sozinho | 15:07
- FiF_kMwEX4c | Do zero ao RMT, parte 1 | 12:44
- eMe1D99TmSs | Do zero ao RMT 02 | 16:36
- awjpe8VnDn4 | Do zero ao RMT 03, o melhor shiny | 15:36
- Uq6nD3LJh4U | Do zero ao RMT 04 (apareceu no filtro Creative Commons; conferir a licença antes de usar)

Regras: conferir a licença de novo no dia do uso (status.license = creativeCommon); pôr na descrição título, canal, link do original, "licença Creative Commons Atribuição (CC BY), trechos editados"; não usar rosto, voz, nick nem link de indicação do autor; não dar a entender que ele apoia o Monzy. FALTA O ARQUIVO: daqui não dá para baixar do YouTube. Vídeos dos outros canais têm licença padrão: só ideias, nunca imagens. "Poke Idle World", "Ultimate Poke Idle" e "Poke Idle League" são OUTROS jogos: não confundir.
Material oficial: perfis @pokeidleio e @pedrofasi no X (não abrem daqui). Pedir liberação ao Fasi.

## O que dá view em Shorts de PokeIdle (24/12/2026)

- 27.636 | 5 DICAS pra começar + 1 dia de VIP grátis | Disk Gamer | 73 s
- 9.907 | rota do Charizard do 1.000 ao 5.000 em só 2 hunts | Só um minutinho | 44 s
- 8.229 | tem como deixar a Beast Ball só pro shiny? | Só um minutinho | 39 s
- 8.083 | Rodil ensinando a pegar shiny | corte de streamer | 61 s
- 5.653 | rota do Blastoise | 35 s ; 5.580 | vale trocar o inicial? | 48 s ; 4.300 | 3 regras do primeiro dia | 35 s
- Fraco: 4 contas ao mesmo tempo, app grátis | 970 ; "joga sozinho" em inglês | 857
- Leitura: ganha quem responde UMA dúvida prática, com nome de Pokémon e número no título, em 35 a 50 s. Ferramenta e "4 contas" rendem pouco como assunto: Monzy só no final.
- Concorrência: há ferramentas grátis para 4 contas (dsplacemnt/pokeidle-multiview, IdleDeck). O diferencial do Monzy a mostrar é aviso de shiny, Precificador e avaliador de hunts.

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

## Fatos novos do site oficial (25/12/2026, https://pokeidle.io e /app)

- Comissão do Mercado: 15% em Coins e 15% em Gema. Cadastro exige 18 anos ou mais. PvP a partir do nível 80, oito ranks. Ginásio a partir do nível 150. Mercado da tela: Vespiquen 1.100, Charmander 1.781, Gastly 3.300, Kabutops 3.350, Mega Steelix 7.000, Gengar 8.700, Mega Venusaur 125 mil, Mega Camerupt 102 mil (preços pedidos).

## O que pode e o que não pode

- Só falar de recurso que já está na versão pública (https://github.com/kartema12345/monzy-atualizacoes/releases) e confirmado na memória ou no site.
- Falar em 4 contas, nunca em "várias" ou "ilimitadas". Sem personagens de Pokémon, sem promessa de ganho, sem depoimento, número de usuários ou vaga inventados.
- Não divulgar o farming de pontos da Twitch e da Kick: simular audiência é o tipo de coisa que essas plataformas combatem.
- Não divulgar o up automático (Auto) até o dono confirmar que leu os Termos do PokeIdle.io e que é permitido.
- Avisar no vídeo ou na descrição que é um projeto independente, não oficial.
- Fatos de preço: grátis, 1 conta; mensal R$ 4,90, 4 contas, 30 dias, sem renovação automática. Conferir o site antes de cada vídeo.

## Shorts 11, 12 e 13 (25/12/2026, enviados à fila)

- PREÇO CONFERIDO em 25/12 11:45 no site: 30 dias R$ 4,90 (lançamento até 23/03/2027, depois R$ 11,90), 7 dias R$ 1,90, 90 dias R$ 12,90. Pro = 4 contas; grátis = 1. No Pix nada renova sozinho; assinatura no cartão é opcional. Na descrição, dizer "no Pix, não renova sozinho".
- 11 `monzy_11_charizard_x_gengar.mp4` | 44,5 s | DUELO de fichas: Charizard x Gengar, placar 2 a 2 | 25/12 12:14
- 12 `monzy_12_fraqueza_x4.mp4` | 37,3 s | DICA: ler fraqueza no Hunt Analyser, Larvesta x pedra ×4 | 25/12 16:40
- 13 `monzy_13_quanto_pedem.mp4` | 40,4 s | ADIVINHA: preço pedido, de 1.100 a 130 mil Gemas | 25/12 20:40
- Projeto dos três: `monzy/v7` (rodar `sh quadros.sh`, `python3 voz.py`, servidor na 8798, `python3 render.py a|b|c saida.mp4`; `folha.py` faz a grade de conferência).
- Trechos usados: 11 = fichas, cidade_charizard 8-13 s, monzy (lista 4/4). 12 = luta_dano 2,4-4 s, mapa inteiro, cidade_tyranitar, luta_dano2, luta_tyranitar. 13 = cidade_tyranitar, merc_limpo, tela_tyra, luta_tyranitar.
- MATERIAL QUASE ESGOTADO: sobram poucas ideias sem gravação nova. Pedir: shiny aparecendo e sendo capturado, uma luta de PvP inteira, boss, ginásio, e os primeiros minutos de uma conta nova.
- `merc.mp4` mostra nomes de vendedores em letra pequena: usar só `merc_limpo.mp4`. O original segue no repositório público; decisão do dono se quer tirar.

## Shorts 14, 15 e 16 (26/12/2026)

- PREÇO CONFERIDO em 26/12 às 7h08 no site, com o dono presente (a leitura veio de cópia guardada de 25/12): 30 dias R$ 4,90, preço de lançamento até 23/03/2027. De madrugada o pedido de permissão ficou sem resposta.
- Vídeos em `monzy/aguardando_preco/`; a fila aponta para lá: não mover nem apagar antes de publicar.
- LIMITE DO POSTADOR: 3 vídeos em 23h30. O 14 foi recusado às 11:40 porque o 11 saiu às 12:14 da véspera; passou para 11:50. Conferir essa conta antes de marcar o primeiro do dia.
- 14 `monzy_14_dez_regioes.mp4` | 41,7 s | CONTAGEM: as 10 regiões e o nível de cada | 11:50
- 15 `monzy_15_mundial_ou_amador.mp4` | 43 s | DÁ PRA ENTRAR?: Mundial (300+) ou Amador (100+) | 16:40
- 16 `monzy_16_iv_escondido.mp4` | 43,1 s | RAIO-X: o IV de cada atributo na ficha do Charizard | 20:40
- Projeto: `monzy/v8` (mesmos comandos da v7). Trechos usados: 14 = voo, mapa (abas e lista de Kanto), registro da Larvesta em luta_dano, luta_dano2, luta_tyranitar, cidade_charizard 3-6 s. 15 = tela_mund, tela_amad, cidade_charizard, cidade_tyranitar, lutas ao fundo. 16 = ficha (atributos e texto do IV), tela_tyra (só a ficha), hunt_larvesta 0,3-0,9 s, luta_dano.
- NA TELA DO JOGO: Kanto 1, Outland 150, Johto 200, Hoenn 500, Sinnoh 1.000, Unova 5.000, Kalos 10.000, Alola 25.000, Galar 40.000, Paldea 75.000. IV sorteado por atributo na captura, de 1 a 32, soma até 192. Larvesta: 15.607.797 XP com evento e boosts.
- A voz não foi conferida por transcrição (modelo bloqueado na rede). Nomes escritos por som no roteiro: ouvir Outland, Johto, Hoenn e Sinnoh.

## Medição de 26/12/2026, 6h20 (views)

- 11 Charizard x Gengar 366 | 09 Charizard shiny 171 | 01 4 contas 73 | 12 Hunt Analyser 62 | FuK11zsHuok 48 | 13 quanto pedem 17 (saiu às 20:40) | 10 US$ 1.000 12
- Leitura: o duelo de fichas foi o melhor. Dinheiro no título rendeu pouco até aqui.
- 11, 12 e 13 publicados e com comentário do canal. Nenhum comentário do público: nada a responder.

## Shorts 17, 18 e 19 (27/12/2026)

- PREÇO: em 27/12 às 6h11 o site não abriu (permissão sem resposta). O dono confirmou às 11h13, na conversa, que o mensal segue R$ 4,90, e mandou programar.
- A fila aponta para `monzy/aguardando_preco/`: não mover nem apagar os vídeos antes de publicar.
- 19 `monzy_19_nivel_no_pvp.mp4` | 45,6 s | O QUE MUDA?: 607 níveis de vantagem viram 47 no PvP | previsto 11:40
- 17 `monzy_17_nota_maior.mp4` | 49,1 s | CHUTE EM 3 RODADAS: quem tem a nota (N) maior | previsto 16:40
- 18 `monzy_18_mais_raro_que_shiny.mp4` | 42,8 s | ESCADA DA RARIDADE: 1 em 500, 24 mil, 150 mil | previsto 20:40
- Projeto: `monzy/v9` (mesmos comandos da v8). Trechos usados: 17 = cartões do merc_limpo sem preço (Dratini, Blastoise, 2 Gengar, Eevee, Mega Steelix), nota na ficha, luta_dano. 18 = drops do mapa (Hunt Analyser), cidade_charizard, lutas. 19 = "Poder no PvP" de ficha e ficha2, fila de PvP em cidade_charizard 6,6-8,2 s e luta_dano 1,2-5,5 s, cidade_charizard 5,6-6,8 s, cidade_tyranitar.
- NA TELA DO JOGO: Dratini 30 nota 6,735 x Blastoise 838 nota 5,036; Gengar 104 nota 6,655 x Gengar 1.321 nota 5,764; Eevee 44 nota 6,024 x Mega Steelix 2.465 nota 5,789. Larvesta: Cocoon Stone e Fire Stone 0,20%, Fragmento de Ovo Shiny 1 em 150.000 (com boosts ativos). PvP: Gengar 3.944 conta como 653, Charizard 3.337 como 606.
- VOZ CONFERIDA por transcrição (Whisper do sherpa-onnx, nos releases do GitHub k2-fsa/sherpa-onnx, tag asr-models: funciona daqui).
- MATERIAL ESGOTANDO DE VEZ: sem gravação nova, os próximos começam a repetir. Pedir: shiny aparecendo e sendo capturado, uma luta de PvP inteira, boss, ginásio, primeiros minutos de conta nova.

## Medição de 27/12/2026, 6h20 (views, dados do Windsor)

- 11 Charizard x Gengar 445 | 09 Charizard shiny 180 | 01 4 contas 160 | 12 Hunt Analyser 85 | 13 quanto pedem 60 | FuK11zsHuok 51 | 14 dez regiões 49 | 16 IV escondido 29 | 10 US$ 1.000 12 | 15 Mundial 11
- 14, 15 e 16 publicados e com comentário do canal. Nenhum comentário do público: nada a responder.
- Leitura: duelo segue na frente; torneio e dinheiro no título seguem fracos.

## Shorts 20, 21 e 22 (29/12/2026)

- LIBERADOS: o dono confirmou o preço em 29/12 às 8h30 e os três foram para a fila do postador. As linhas abaixo sobre espera são histórico.

- 29/12 às 6h11: o site do Monzy e o do jogo não abriram de novo (permissão sem resposta; o terminal também é bloqueado). Nada programado. Em 28/12 não saiu Short. O dono foi avisado por notificação às 6h20.
- Nada novo produzido em 29/12: estes três são os do dia. Arquivos da fila já com data de 29/12 (11:40, 16:40, 20:40); se passarem do dia, mudar data e nome.
- Vídeos reconferidos em 29/12: 1080x1920, 30 qps, som e textos certos, sem chat, saldo ou vendedor.

- PREÇO NÃO CONFERIDO: em 28/12 às 6h15 o site do Monzy e o do jogo não abriram (permissão sem resposta). NÃO foram programados. O dono foi avisado.
- 20 `monzy_20_quem_e_esse_pokemon.mp4` | 41,8 s | QUEM É ESSE?: shiny em blocos, 4 rodadas | previsto 11:40
- 21 `monzy_21_dois_venusaur.mp4` | 50,0 s | MESMO POKÉMON, 2 PREÇOS: o de nível 5.422 pede mais que o de 10.037 | previsto 16:40
- 22 `monzy_22_quantas_larvestas.mp4` | 44,7 s | CONTA NA TELA: 36 Larvestas, uns 12 minutos por nível | previsto 20:40
- Projeto: `monzy/v10` (mesmos comandos da v9). Trechos usados: 20 = desenhos do merc_limpo (Mega Blastoise, Tangrowth, Whiscash, Skorupi, Gastly, Swampert), voo, hit. 21 = os dois Mega Venusaur do merc_limpo, linha a linha. 22 = painel EM CAMPO do monzy.mp4 (barra de XP), registro em luta_dano, XP por hora do mapa, faixa do evento.
- NA TELA DO JOGO: Mega Venusaur 5.422, P4, IV 128, Q 1,499, N 7,844, 125 mil; outro (nome cortado, "Mega Venusaur (A...") 10.037, P1, IV 124, Q 1,702, N 7,408, 91,9 mil. Charizard 3.318: 549.958.700 XP para passar.
- Voz conferida por transcrição. O corte do começo das falas foi afrouxado na v10 (voz.py): usar essa versão.
- Não usar os 2 primeiros segundos de cidade_charizard com zoom no Centro Pokémon: aparecem nicks de jogadores.
- MATERIAL: para 29/12 não sobra ideia boa sem gravação nova. Pedir: shiny aparecendo e sendo capturado, PvP inteiro, boss, ginásio, primeiros minutos de conta nova.

## Medição de 28/12/2026, 6h20 (views, dados do Windsor)

- 11 Charizard x Gengar 449 | 09 Charizard shiny 181 | 01 4 contas 162 | 17 Dratini ou Blastoise 147 | 12 Hunt Analyser 93 | 14 dez regiões 83 | 13 quanto pedem 71 | 19 PvP 59 | FuK11zsHuok 57 | 16 IV 56 | 15 Mundial 22 | 18 raridade 20 (saiu às 20:40) | 10 US$ 1.000 12
- Leitura: duelo e adivinhação com dois Pokémon no título rendem mais (11 e 17). O 17 fez 147 em cerca de 14 horas.
- 17, 18 e 19 publicados e com comentário do canal. Nenhum comentário do público: nada a responder.

## Medição de 29/12/2026, 6h20 (views, dados do Windsor)

- 11 Charizard x Gengar 456 | 09 Charizard shiny 182 | 01 4 contas 169 | 17 Dratini ou Blastoise 157 | 12 Hunt Analyser 109 | 14 dez regiões 88 | 13 quanto pedem 76 | 19 PvP 74 | 16 IV 66 | FuK11zsHuok 62 | 18 raridade 54 | 15 Mundial 25 | 10 US$ 1.000 13
- Nenhum comentário do público: nada a responder.

## Medição de 30/12/2026, 6h20 (views, dados do Windsor)

- 20 Quem é esse Pokémon SHINY? 848 (17 curtidas, RECORDE, em cerca de 16 h) | 11 Charizard x Gengar 456 | 09 Charizard shiny 182 | 01 4 contas 170 | 17 Dratini ou Blastoise 159 | 12 Hunt Analyser 115 | 14 dez regiões 98 | 13 quanto pedem 79 | 21 dois Venusaur 75 | 19 PvP 74 | 18 raridade 70 | 16 IV 66 | 22 Larvestas 66 (saiu às 20:40) | FuK11zsHuok 64 | 15 Mundial 25 | 10 US$ 1.000 13
- Leitura: quiz com adivinhação é o melhor formato do canal até aqui. Repetir o FORMATO com Pokémon e pergunta novos, nunca a mesma sequência.
- 20, 21 e 22 publicados e com comentário do canal. Nenhum comentário do público: nada a responder.

## Shorts 23, 24 e 25 (30/12/2026)

- PREÇO: o site do Monzy e o do jogo não abriram (permissão sem resposta). Programados pela regra do dono de 29/12 (R$ 4,90 até 23/03/2027).
- 23 `monzy_23_tipo_x4.mp4` | 43,9 s | QUIZ DE TIPOS: qual tipo dá ×4, 4 rodadas | 11:40
- 24 `monzy_24_retido_sorteio.mp4` | 45,9 s | COMO FUNCIONA: botão Retido e sorteio dos 3 segundos no Mercado | 16:40
- 25 `monzy_25_sete_bonus.mp4` | 46,2 s | CONTAGEM: 7 bônus ligados ao mesmo tempo | 20:40
- Vídeos em `monzy/aguardando_preco/`: não mover nem apagar antes de publicar. Projeto: `monzy/v11` (mesmos comandos da v10), com a cena da live pronta (função `live`).
- Trechos usados: 23 = desenhos e tipos do merc_limpo (Mega Charizard Y, Swampert, Abomasnow, Mega Tyranitar), fraquezas da Larvesta no mapa, char, hit. 24 = botões Retido do merc_limpo (o do Gengar vira Comprar em cerca de 1 s), aviso do sorteio em luta_dano 3,2-4,9 s. 25 = lista de bônus do monzy.mp4, faixa do evento, faixa de +125% da tela_live_torre.
- NA TELA DO JOGO: "Este anúncio acabou de liberar: seu pedido entrou no sorteio de quem pediu nos primeiros 3 segundos." Bônus: VIP +50% XP, Boost Guild +10% XP, Boss Guild +5%, Sacrifício +20% XP, XP Boost Trainer, XP Boost Pokémon, evento +250% XP. Bônus Twitch e Kick aparecem sem relógio: não foram contados como ligados.
- As fraquezas do 23 (menos a da Larvesta) vêm da tabela clássica de Pokémon, não da tela do jogo: isso está escrito no vídeo e na descrição.
- VOZ: NÃO escrever "Ô Fáb" (a voz lê "ô circunflexo Fab"). Escrever "Ofáb", junto. Isso vale acima das seções de cima. Conferir sempre por transcrição.
- MATERIAL: sobra pouco. Ideia possível: "Quem é esse Pokémon?" parte 2, com Abomasnow, Mega Ampharos, Mega Camerupt, Kabutops, Vespiquen e Gastly. Pedir: shiny aparecendo e sendo capturado, PvP inteiro, Torre, boss, ginásio, primeiros minutos de conta nova.

## Medição de 01/01/2027, 6h20 (views, dados do Windsor)

- 20 Quem é esse Pokémon SHINY? 1.022 (RECORDE) | 11 Charizard x Gengar 459 | 24 Gengar Retido 330 | 09 Charizard shiny 185 | 01 4 contas 170 | 17 Dratini ou Blastoise 162 | 12 Hunt Analyser 118 | 14 dez regiões 107 | 23 tipo ×4 101 | 21 dois Venusaur 96 | 22 Larvestas 96 | 13 quanto pedem 83 | 18 raridade 78 | 19 PvP 74 | 16 IV 71 | FuK11zsHuok 67 | 25 sete bônus 64 | 15 Mundial 27 | 10 US$ 1.000 13
- Leitura: adivinhação com desenho segue na frente; o "como funciona" do Mercado (24) foi o segundo melhor dos últimos dias; o quiz só de tipos (23) rendeu pouco.
- 23, 24 e 25 publicados e com comentário do canal. Em 31/12 não saiu Short (nada na fila nem no histórico desse dia). Nenhum comentário do público: nada a responder.

## Shorts 26, 27 e 28 (01/01/2027)

- PREÇO: o site do Monzy e o do jogo não abriram (permissão sem resposta). Programados pela regra do dono de 29/12 (R$ 4,90 até 23/03/2027).
- 26 `monzy_26_so_um_pedaco.mp4` | 45,2 s | SÓ UM PEDAÇO: o desenho começa ampliado e abre, 4 rodadas | 11:40
- 27 `monzy_27_qual_inicial_na_frente.mp4` | 42,2 s | PLACAR: vantagem de tipo dos 3 iniciais nas 10 hunts nível 1 de Kanto (5 x 3 x 1) | 16:40
- 28 `monzy_28_cores_do_mercado.mp4` | 48,0 s | LEGENDA DAS CORES: as placas do Mercado, de cinza a dourado | 20:40
- Vídeos em `monzy/aguardando_preco/`: não mover nem apagar antes de publicar. Projeto: `monzy/v12` (mesmos comandos da v11).
- Trechos usados: 26 = desenhos de Kabutops, Vespiquen, Mega Camerupt e Mega Ampharos no merc_limpo. 27 = lista de Kanto do mapa (linha a linha), abas das regiões, desenhos de Charmander, Blastoise, Mega Venusaur e Mega Charizard Y. 28 = placas P, IV, Q e N do merc_limpo e as duas páginas inteiras.
- NA TELA DO JOGO: qualidade (Q) cinza de 0,858 a 1,099; verde de 1,118 a 1,296; azul de 1,379 a 1,499; roxo de 1,568 a 1,587; dourado 1,702 e 1,742. São os exemplos da gravação, não o limite oficial. "Na feira: 30d" pode ser tempo parado ou tempo que falta: não afirmar sem o dono confirmar.
- VOZ: não escrever "í vê" (a voz lê "i agudo"); escrever "i vê". Squirtle = "Squírtou".
- MATERIAL: quase todos os desenhos do merc_limpo já foram usados. Sem gravação nova, os próximos repetem. Pedir: outras páginas do Mercado shiny (rende "quem é esse?"), shiny aparecendo e sendo capturado, PvP inteiro, Torre, boss, ginásio, primeiros minutos de conta nova.

## Shorts 29, 30 e 31 (feitos em 01/01/2027 a pedido do dono, para 02/01/2027)

- JÁ ESTÃO NA FILA DE 02/01: a rotina desse dia só confere, não produz outros 3.
- 29 `monzy_29_qual_o_nome.mp4` | 37,7 s | A OU B: nome certo ou nome da evolução (Joltik, Litwick, Munna, Minccino) | 11:40
- 31 `monzy_31_cinco_dias.mp4` | 42,1 s | ANTES E DEPOIS: Charizard 3.318 a 4.962 em 5 dias, 328 níveis por dia | 16:40
- 30 `monzy_30_tipo_errado.mp4` | 39,6 s | ERRO QUE CUSTA CARO: lista "Resiste a" da Larvesta, planta ×0,25 contra pedra ×4 | 20:40
- Refeitos no mesmo dia com as lições do Zé e a explicação de deck. Projeto: `monzy/v14`, partir dele. Trechos usados: 29 = ícones da lista de Unova no mapa. 30 = lista "Resiste a", huntz, hit. 31 = painel do Charizard, tela_live_torre, faixa do evento, VIP e Boost Guild.
- SOBRA do mapa: ícones de Gothita, Karrablast, Klink, Lillipup, Mienfoo (Unova) e os 10 de Kanto.

## Medição de 02/01/2027, 6h20 (views, dados do Windsor)

- 20 Quem é esse Pokémon SHINY? 1.024 | 11 Charizard x Gengar 466 | 24 Gengar Retido 335 | 09 Charizard shiny 187 | 01 4 contas 171 | 17 Dratini ou Blastoise 168 | 26 Só um pedaço 145 (cerca de 16 h no ar) | 12 Hunt Analyser 126 | 14 dez regiões 117 | 23 tipo ×4 108 | 22 Larvestas 105 | 21 dois Venusaur 97 | 13 quanto pedem 88 | 18 raridade 81 | 19 PvP 77 | 27 três iniciais 76 | 16 IV 75 | 25 sete bônus 73 | FuK11zsHuok 68 | 28 cores do Mercado 38 (saiu às 20:40) | 15 Mundial 28 | 10 US$ 1.000 13
- Leitura: o "quem é esse?" parte 2 (26) saiu na frente dos outros do dia, mas bem longe do 20 (848 em 16 h). Um caso só: não prova que o formato cansou.
- Retenção no segundo 10: 24 com 48%, 23 com 50%, 25 com 65% (pouquíssima gente, não conta muito). No segundo 30: 17%, 17% e 29%. Igual à partida do teste (mediana 47%). 26 e 27 ainda sem curva.
- 26, 27 e 28 publicados e com comentário do canal.
- PREÇO: o site do Monzy não abriu (permissão sem resposta). Segue a regra do dono de 29/12.
- PRIMEIRO COMENTÁRIO DO PÚBLICO (no 28): jogador novo, há 3 dias no jogo, que chegou por um Short nosso. Perguntou se o AoE comprado soma com o que o inicial libera com 150 mil abates. O dono respondeu na hora e a conversa está com ele: a rotina não entrou.
- IDEIA DE SHORT vinda dele: "vale pôr AoE no inicial?". Resposta do dono: não compensa em quem não é shiny; melhor juntar Gema e comprar um bom shiny no Mercado. Blog de fã (https://pokeidle.blog.br/melhor-inicial-pokeidle/ e /wiki-pokeidle/): 150 mil abates do inicial liberam o "Ao2" (o alvo mais 1 selvagem colado, menos na Outland); o disco TM AoE acerta 11×11 em volta e é feito com 10 peças que caem de boss. Se somam ou não, não está escrito. FALTA GRAVAÇÃO: golpe em área numa hunt e a tela de abates do inicial.

## ENVIO PELO POSTADOR (24/12/2026, vale acima de qualquer regra de envio pelo Buffer)

- O FhaaB Gamer posta pelo postador próprio, no GitHub Actions: ler `postador/LEIA.md`. Testado e funcionando em 24/12. Até 3 em 24 horas.
- NÃO usar mais o Buffer nesse canal: os rascunhos de lá já saíram pelo postador ou foram reprovados.
- Para programar: vídeo em `monzy/`, um arquivo por Short em `postador/fila/AAAA-MM-DD_monzy_NN.json` e enviar ao GitHub. O envio da fila já dispara o robô.
- Horários: 11:40, 16:40 e 20:40 (Brasília). O comentário com os links sai sozinho; o dono só fixa.
- Conferir em `postador/estado.json`: `enviado` tem o id do vídeo. `erro` ou `conferir`: não reenviar sem checar o canal.

## Agendados

- 02/01/2027 11:40 | 29 JOLTIK ou GALVANTULA? | A ou B | id XWMJctE-1GA | postador
- 02/01/2027 16:40 | 31 CHARIZARD do 3.318 ao 4.962 | antes e depois | id NKxt1ZESVzw | postador
- 02/01/2027 20:40 | 30 tipo errado na LARVESTA | erro que custa caro | id twyQ-a_YjQg | postador

Apagados em 02/01/2027 (publicados há mais de 7 dias): vídeos 11, 12 e 13 e os arquivos da fila deles.
Apagados da pasta em 01/01/2027 (publicados há mais de 7 dias): vídeos 01, 09 e 10.

## Publicados

- 01/01/2027 11:40 | 26 Quem é esse Pokémon SHINY? Só um pedaço | só um pedaço | id gSzSor-P6v4 | postador | comentário publicado
- 01/01/2027 16:40 | 27 CHARMANDER, SQUIRTLE ou BULBASAUR | placar | id hl9WycrXEIA | postador | comentário publicado
- 01/01/2027 20:40 | 28 Placa DOURADA no Mega CAMERUPT | legenda das cores | id 9YblEPYH0XE | postador | comentário publicado
- 30/12/2026 11:40 | 23 Qual tipo dá ×4 no CHARIZARD? | quiz de tipos | id 1uPPA5-WdV8 | postador | comentário publicado
- 30/12/2026 16:40 | 24 GENGAR shiny liberou no Mercado | como funciona | id YLWf5Lqlk-c | postador | comentário publicado
- 30/12/2026 20:40 | 25 7 bônus ao mesmo tempo nesse CHARIZARD | contagem | id p7SUJ68CCh8 | postador | comentário publicado
- 29/12/2026 11:40 | 20 Quem é esse Pokémon SHINY? | quem é esse | id tEtlp9SS6RY | postador | comentário publicado
- 29/12/2026 16:40 | 21 Mega VENUSAUR nível 5 mil mais CARO | mesmo Pokémon, 2 preços | id KseD7f0CoR8 | postador | comentário publicado
- 29/12/2026 20:40 | 22 Quantas LARVESTAS pro CHARIZARD | conta na tela | id 8UzMu96hDUA | postador | comentário publicado
- 27/12/2026 11:40 | 19 GENGAR nível 3.944 vira 653 no PvP | o que muda? | id SD-cxkOcbbg | postador | comentário publicado
- 27/12/2026 16:40 | 17 DRATINI nível 30 ou BLASTOISE nível 838 | chute em 3 rodadas | id Rbq0bFlW1o8 | postador | comentário publicado
- 27/12/2026 20:40 | 18 6x mais raro que SHINY | escada da raridade | id PZX2bblrcTk | postador | comentário publicado
- 26/12/2026 11:50 | 14 Do nível 1 ao 75 MIL: as 10 regiões | contagem | id ZDCWcN-Z5fU | postador
- 26/12/2026 16:40 | 15 Dia 31 tem MUNDIAL | dá pra entrar? | id 2gKnlW_QQnY | postador
- 26/12/2026 20:40 | 16 Mega CHARIZARD com IV 5 | raio-x da ficha | id FpI_By1XUds | postador
- 25/12/2026 12:14 | 11 Mega CHARIZARD x Mega GENGAR | duelo de fichas | id jWlkA_UsYLs | postador
- 25/12/2026 16:40 | 12 415 mil de dano com Mega TYRANITAR | dica do Hunt Analyser | id Eb8g2EuADPs | postador
- 25/12/2026 20:40 | 13 Quanto pedem num Mega TYRANITAR shiny? | adivinha | id WyxvtxoWTHk | postador
- 24/12/2026 16:40 | 09 Mega Charizard SHINY nível 3 mil no PokeIdle | apresentação do jogo | id 2iqdGo4Hl5A | comentário publicado | 140 views em 25/12 6h
- 24/12/2026 09:49 | 10 Tem gente pedindo US$ 1.000 nesse CHARIZARD do PokeIdle | dinheiro e torneios | id 0RjOpxzlpdE | https://www.youtube.com/shorts/0RjOpxzlpdE | postador | comentário publicado | 9 views em 25/12 6h
- 23/12/2026 16:55 | 01 PokeIdle.io: 4 contas em 1 janela com o Monzy (mensal em promoção: R$ 4,90) | id I-4T_Y-0E14 | https://www.youtube.com/watch?v=I-4T_Y-0E14 | Buffer 6b2c274bee91708c6ecb0b3a | 74 s | arquivo `monzy/monzy_01.mp4`, projeto `monzy/v1` | 5 views em 24/12 8:17, 26 em 25/12 6h
- 22/12/2026 11:46 | Short "Como upar no PokeIdle.io dormindo", postado fora desta rotina | id FuK11zsHuok | 37 views em 23/12, 46 em 24/12 8:17, 47 em 25/12 6h

## Comentários respondidos (ids)

- Ugxt0Son7-Wh6cO6Dzh4AaABAg (no 28, AoE no inicial): respondido pelo próprio dono em 01/01/2027, 23h. Não responder de novo, a não ser que ele peça.
