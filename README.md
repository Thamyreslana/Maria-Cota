<p align="center"><img src="logo.svg" width="96" alt="Logo do Maria Cota: um círculo com uma fatia de bolo"></p>

# Maria Cota

Um site que **lê uma carteira e conta, em português simples, o que aconteceu com as cotas dela**. A pessoa cola o endereço, e cada evento técnico do contrato (emissão, transferência, bloqueio, resgate) vira uma frase com data, quantidade e contraparte, com um clique para a evidência original no explorador de blocos.

Projeto feito para o **Desafio 05 do Hacklab Glina 2026**, no nível **Médio**: os dados vêm de um contrato de cotas publicado de verdade na rede de teste **Sepolia**. Quem ainda não conhece os termos tem um **"Entenda os termos"** opcional, que explica tudo com a comparação de um bolo.

**Ver o site:** `https://thamyreslana.github.io/maria-cota/` 

**Ver o vídeo:** `https://youtu.be/NNTKlLLRmX0` 


**Ver os slides:** `https://drive.google.com/file/d/1SG7TAkBIdaDeDEOTO8HEp-4rmWJeCS9h/view?usp=drive_link` 

## O desafio

A promessa da tokenização é poder conferir por conta própria o que aconteceu com o seu ativo. Mas um explorador de blocos mostra hashes, endereços e códigos que quem não é técnico não consegue ler. O desafio pede a página **"verifique sua cota"**: a pessoa informa uma carteira e recebe uma linha do tempo, em linguagem humana, do que aconteceu com as cotas dela, sem perder a ligação com a evidência original.

Isso inclui:

- ler o saldo e os eventos do contrato na rede de teste a partir do endereço da carteira;
- contar **emissão, transferência, bloqueio e resgate** em ordem, com data, quantidade e contraparte;
- um clique para a transação original no explorador de blocos;
- dizer com clareza o que **não** foi possível confirmar: dado ausente, operação recusada, saldo que não bate.

## Entenda os termos: a ideia do bolo

A parte opcional "Entenda os termos" usa uma única comparação: **o fundo é um bolo dividido em 100 fatias**.

| No investimento | No bolo |
|---|---|
| Cota | Uma fatia do bolo |
| Carteira | O seu prato |
| Emissão | Cortar o bolo em fatias |
| Bloqueio | Uma fatia reservada, que não pode sair do prato por um tempo |
| Transferência | Passar a fatia para o prato de outra pessoa (o bolo continua com 100 fatias) |
| Resgate | Devolver a fatia e receber o dinheiro (sobram 99 fatias em circulação) |

## Para quem vai avaliar: teste em 1 minuto

1. Abra o link da demo. Nada para instalar, sem cadastro e sem login.
2. Toque numa das **carteiras de teste** (A, B, C ou D; cada botão diz o que aconteceu com aquela carteira) e depois em **Verificar**.
3. Leia a linha do tempo. Em qualquer momento, toque em **Ver detalhes** (rede, contrato, quantidade, data e transação) ou em **Ver evidência no explorador** para abrir a transação original no Blockscout.
4. A carteira de teste **C** ("O saldo não bate com o histórico") mostra o caso anômalo: o saldo do contrato não bate com o histórico de eventos, e a página avisa.

## Como o site funciona

**Página inicial: Verifique sua cota.** A pessoa cola o endereço de uma carteira (ou toca numa das carteiras de teste) e o site lê, direto da rede de teste, o saldo e todos os eventos do contrato. Aparece:

- um **resumo**: saldo no contrato, quanto está bloqueado e o saldo refeito a partir dos eventos, com a conferência entre os dois;
- a **linha do tempo**, do mais antigo ao mais recente, com cada momento contado pela guia **Lina** ("Em 3 de dezembro de 2026, você recebeu 3 cotas novas...");
- em cada momento, **duas camadas de leitura**: a frase em português e, logo abaixo, **Ver detalhes** com rede (Sepolia, chainId 11155111), contrato, nome técnico do evento, quantidade (unidades mínimas ÷ 10^6), de/para, data em Brasília e UTC, bloco (finalizado ou não), transação e o identificador único `transação:posição do evento`; mais o botão **Ver evidência no explorador** (um clique) e os dados brutos;
- em cada momento, a linha **O que este evento não prova**: uma emissão não prova pagamento nem que o lastro foi auditado; um resgate não prova que o dinheiro chegou à conta; uma transferência não diz quem é a pessoa da outra carteira;
- no resumo, a rede, o chainId e o intervalo de blocos lido (do bloco em que o contrato foi publicado até o bloco atual);
- o quadro **O que este registro prova, e o que fica fora dele**, que separa cota, token, carteira e documento de direitos;
- avisos claros quando falta um dado, quando uma operação foi recusada ou quando o saldo não bate.

**Opcional: Entenda os termos.** Para quem nunca ouviu falar de cota, token ou carteira, um botão abre 5 telas curtas, como slides:

1. **Abertura**: "você sabe o que é uma cota?". Quem já sabe volta direto para a verificação.
2. **O que é uma cota**: o bolo com 100 fatias e as fatias da Maria marcadas.
3. **Treino: a linha do tempo de uma cota**: a mesma leitura da página inicial, com carteiras inventadas e a explicação de cada momento no bolo.
4. **O registro prova e não prova**: o que o token mostra e o que ele não garante.
5. **Fechamento**: o que levar daqui e o botão para voltar à verificação.

O menu **Opções** liga e desliga a Lina, o **dicionário** e o **modo escuro**. O dicionário começa desligado: quando a pessoa liga, as palavras técnicas ficam sublinhadas e um toque mostra o significado. Tocar no logo volta para a página inicial.

Na página inicial, **os registros são reais** (rede de teste Sepolia), mas as cotas não valem dinheiro e o "Fundo Horta da Vila" é inventado. No "Entenda os termos", os dados são fictícios e servem só para explicar.

## Nível Médio: a página "Verifique sua cota" com dados reais

### O contrato na rede de teste

- **Rede:** Sepolia (número da rede 11155111), uma blockchain de teste: tudo é público e real, mas nada vale dinheiro.
- **Contrato:** [`0xA2A558feA9997Cc38753153C8cE3221E1Ac6C0dE`](https://eth-sepolia.blockscout.com/address/0xA2A558feA9997Cc38753153C8cE3221E1Ac6C0dE) — "Cota Fundo Horta da Vila (teste)", símbolo `MCOTA`.
- **Publicado no bloco:** 12266424 ([transação](https://eth-sepolia.blockscout.com/tx/0xe997a9db1aa424e9c9aa594117ab4a547b3977a0565cb7dfd379e68ab33d4842))
- **Código:** `CotaHortaDaVila.sol` · **ABI:** `abi.json` · **Endereços e transações:** `sepolia.json`
- **Código verificado:** publicado e conferido byte a byte (*exact match*) no [Sourcify](https://repo.sourcify.dev/11155111/0xA2A558feA9997Cc38753153C8cE3221E1Ac6C0dE) e no [Blockscout](https://eth-sepolia.blockscout.com/address/0xA2A558feA9997Cc38753153C8cE3221E1Ac6C0dE?tab=contract). Por isso o explorador mostra os eventos com nome e qualquer pessoa pode ler o código. No Etherscan a verificação automática não passou porque o limite diário do serviço tinha acabado; ele continua mostrando os dados brutos.

### Conferido com o padrão ERC-20

O contrato segue o [ERC-20](https://eips.ethereum.org/EIPS/eip-20): tem `name`, `symbol`, `decimals`, `totalSupply`, `balanceOf`, `transfer`, `transferFrom`, `approve`, `allowance` e os eventos `Transfer` e `Approval`.

- **Emissão** gera `Transfer` vindo do endereço zero (0x000…), como o padrão recomenda para tokens criados. **Resgate** gera `Transfer` indo para o endereço zero. Os eventos extras (`Emissao`, `Bloqueio`, `Desbloqueio`, `Resgate`, `OperacaoRecusada`) só acrescentam detalhes que o `Transfer` não tem, como o documento e o motivo.
- **O saldo refeito pelo site usa só os eventos `Transfer`**, que são o registro padrão de qualquer token ERC-20. Por isso o leitor também funciona, em parte, com outros tokens.
- **`decimals` é opcional no padrão.** Se um contrato não tiver, o site avisa e mostra unidades mínimas.
- **Um desvio de propósito:** o ERC-20 diz que `transfer` *deveria* falhar (reverter) quando não há saldo disponível. Aqui o contrato devolve `false` e grava o evento `OperacaoRecusada`, para que a operação bloqueada fique registrada nos eventos e a Lina possa contá-la. Num contrato real (como o ERC-20 da OpenZeppelin) a transação seria revertida: ela aparece no explorador como "falhou", mas **não deixa evento**, então um leitor só de eventos não a veria.
- **Controle de acesso:** há um único `administrador` que emite, bloqueia e resgata, como no padrão *Ownable*. A [OpenZeppelin](https://docs.openzeppelin.com/contracts/5.x/access-control) recomenda, para produtos reais, separar papéis (quem emite, quem bloqueia) com `AccessControl` e usar uma carteira com várias assinaturas. A função `corrigirSaldoSemEvento` é um defeito de propósito e não deveria existir num contrato real.

### Logs, reorganização da cadeia e por que não há indexador

- O site **não guarda cópia** dos eventos: a cada verificação ele pede à rede todos os logs do contrato desde o bloco em que foi publicado, em pedaços, e monta a linha do tempo do zero. Assim uma consulta repetida nunca duplica nada. Um indexador com cache é o nível Difícil.
- **Reorganização (reorg):** os blocos mais novos ainda podem ser trocados pela rede. O site pergunta qual é o último bloco **finalizado** e marca qualquer evento depois dele com o aviso "Ainda pode mudar". Logs que a rede devolve com `removed: true` (desfeitos por reorganização) são descartados.
- A ordem segue bloco → posição da transação → posição do evento, e cada evento é identificado pela transação + posição, sem repetição.

### Carteiras de teste (endereços públicos)

Nenhuma chave privada está publicada aqui. Só os endereços, que são públicos por natureza.

| Carteira | Endereço | O que mostra | Saldo final |
|---|---|---|---|
| Carteira vazia | [0x0c13…6838](https://eth-sepolia.blockscout.com/address/0x0c13Fb15911E60a023E2a402798df6203f8B6838) | Saldo zero, sem nenhum evento (zero confirmado, não é erro) | 0 |
| A · Recebeu, teve um bloqueio e enviou | [0xBdfE…b0d8](https://eth-sepolia.blockscout.com/address/0xBdfE2587FfD06CC5646424C806807213a061b0d8) | Emissão, bloqueio sem motivo, **operação bloqueada**, desbloqueio, transferência | 1,5 |
| B · Recebeu de outra carteira e resgatou | [0xB7Be…8220](https://eth-sepolia.blockscout.com/address/0xB7Be1a25ea569b001C627f5Fe0022aE823118220) | Recebimento de 1,5 cota, resgate sem valor pago informado | 1 |
| C · O saldo não bate com o histórico | [0xBc20…41BD](https://eth-sepolia.blockscout.com/address/0xBc20A972a6cBB2021ab8505B7580844725E841BD) | Emissão, transferência e **saldo que não bate**: o contrato diz 4, os eventos somam 3 | 4 (eventos: 3) |
| (sem botão) | [0x4BFf…2ac1](https://eth-sepolia.blockscout.com/address/0x4BFf2Bb4D61447118e5Bcbe41D0B95b91e9B2ac1) | Só recebe as 2 cotas da carteira C | 2 |

### Mapa de eventos

Cada evento técnico do contrato vira uma frase em português. As quantidades nos eventos estão sempre em **unidades mínimas**.

| Evento | Campos | Unidade | Frase traduzida (exemplo real) | Evidência |
|---|---|---|---|---|
| `Emissao` + `Transfer` (de 0x000…) | para, quantidade, documento | unidades mínimas (6 casas) | "Em 3 de dezembro de 2026, você recebeu 3 cotas novas, criadas pelo fundo e enviadas para a sua carteira." | [ver](https://eth-sepolia.blockscout.com/tx/0x4bf2b2f2507a3300bddb9242999291abb7eaa8d3899aa2f9a8979a91a835a7a7) |
| `Bloqueio` | carteira, quantidade, motivo | unidades mínimas | "1 cota da sua carteira foi bloqueada. Continua com você, mas não pode ser enviada enquanto o bloqueio durar." + aviso **Motivo não informado** | [ver](https://eth-sepolia.blockscout.com/tx/0x23fa578e3184edc9c7105409dfac3142a5b00ffdace6467762de1308f602ec22) |
| `OperacaoRecusada` | de, para, quantidade, motivo | unidades mínimas | "Você tentou enviar 3 cotas para a carteira de teste B, mas o contrato recusou (cotas bloqueadas). Nenhuma cota saiu da sua carteira." | [ver](https://eth-sepolia.blockscout.com/tx/0x71b9613a04bd944ca289e4269740008ddcd575ee3f8148e89c59958027f508da) |
| `Desbloqueio` | carteira, quantidade | unidades mínimas | "1 cota da sua carteira foi desbloqueada e voltou a poder ser enviada." | [ver](https://eth-sepolia.blockscout.com/tx/0xf1226e7983acf3230dc8f282d4edf404acdf752ef871cd90446a1fd4a9685b9c) |
| `Transfer` (entre carteiras) | de, para, quantidade | unidades mínimas | "Você enviou 1,5 cota para a carteira de teste B." / "Você recebeu 1,5 cota da carteira de teste A." | [ver](https://eth-sepolia.blockscout.com/tx/0xf4e4ec4ab5e05038154233b9a94c16810010dc11f83e42f8c4acbad23a8d972b) |
| `Resgate` + `Transfer` (para 0x000…) | carteira, quantidade, valor pago (centavos de real; 0 = não informado) | unidades mínimas / centavos | "Você resgatou 0,5 cota. Ela foi devolvida ao fundo e deixou de existir." + aviso **Valor pago não informado** | [ver](https://eth-sepolia.blockscout.com/tx/0x0d6fd2ca1ff4c62fc2dfaa2480aff2777c2acce4288bb915cf4fa9ca08aabc6d) |
| (nenhum evento) | — | — | Conferência: "O saldo não bate com o histórico: o contrato diz 4 cotas, os eventos somam 3." | [ver](https://eth-sepolia.blockscout.com/tx/0x110885c5603432d782e45c23965acea9d9705878d7431ed8475edd73eec0042e) |

Eventos que não estão no mapa não somem: aparecem como "Evento não reconhecido", com o link para a evidência.

### Casas decimais: unidade mínima × quantidade exibida

O contrato não guarda "1,5 cota". Ele só guarda números inteiros, em **unidades mínimas**. A função `decimals()` diz como converter: este contrato usa **6 casas decimais**.

| No contrato (unidades mínimas) | Conta | Na tela |
|---|---|---|
| 1000000 | 1000000 ÷ 10⁶ | 1 cota |
| 1500000 | 1500000 ÷ 10⁶ | 1,5 cota |
| 500000 | 500000 ÷ 10⁶ | 0,5 cota |

Se um contrato não informar `decimals()`, o site **não chuta**: mostra as quantidades em unidades mínimas e avisa que não conseguiu converter. No explorador de blocos, os valores dos eventos aparecem em unidades mínimas.

### Erros e dados ausentes

Erro de consulta e saldo zero **nunca** são a mesma resposta.

| Situação | O que a página diz |
|---|---|
| Endereço inválido (vazio, sem 0x, tamanho ou letra errada) | Explica o problema antes de consultar a rede |
| Rede errada (servidor de outra blockchain) | "Rede errada": nada foi lido |
| Servidor da rede fora do ar | "Não consegui falar com a rede de teste. Isso não quer dizer que a carteira esteja vazia." Tenta outros servidores antes e oferece uma **cópia gravada** das respostas reais para as carteiras de teste, sempre marcada como cópia, com data e bloco |
| Contrato inexistente no endereço | "Contrato não encontrado nesta rede" |
| Carteira sem eventos | "Saldo zero, confirmado" (a consulta funcionou) |
| Metadado ausente (nome, símbolo ou casas decimais) | Aviso específico; quantidades em unidades mínimas |
| Motivo de bloqueio ou valor de resgate vazio | Aviso no momento correspondente |
| Data do bloco não lida | "Numa data que não consegui confirmar" |
| Saldo do contrato diferente da soma dos eventos | "O saldo não bate com o histórico", com os dois números |

**Ordem e repetição:** os eventos são ordenados por bloco, posição da transação no bloco e posição do evento na transação (a emissão em lote coloca dois eventos no mesmo bloco). Eventos repetidos (mesma transação e mesma posição) são descartados, e cada consulta monta a linha do tempo do zero: verificar várias vezes não duplica nada.

### Testes

`testes.js` (20 testes) testa a tradução de cada tipo de evento, a reorganização da cadeia, a conversão de casas decimais, a ordem no mesmo bloco, a consulta repetida (identificador único transação:posição), o aviso do que o evento não prova, endereço inválido, rede errada, servidor fora do ar, contrato inexistente, carteira sem eventos, metadado ausente e saldo não lido. Ele lê o código direto do `index.html`.

```
node --test testes.js
```

### Como reproduzir (no computador)

1. Instale o Node.js 18 ou mais novo e, na pasta do projeto, rode `npm install ethers@6 solc@0.8.28`.
2. Rode `node reproduzir.js`. Na primeira vez ele cria `chaves.json` com carteiras novas e mostra o endereço do administrador. **Nunca publique esse arquivo** (o `.gitignore` já impede).
3. Mande ETH de teste para esse endereço usando uma torneira da Sepolia, como a do [Google Cloud](https://cloud.google.com/application/web3/faucet/ethereum/sepolia).
4. Rode `node reproduzir.js` de novo. Ele publica o contrato, faz as 9 transações de exemplo e grava tudo em `sepolia.json`.
5. No site, abra **Opções técnicas** na página inicial e cole o novo endereço do contrato e o bloco inicial.

### Teste no explorador sem ajuda

Pedimos a uma pessoa que, sem ajuda, abrisse uma das evidências e explicasse o que conseguiu confirmar. Roteiro: na página inicial, tocar na carteira de teste A ("Recebeu, teve um bloqueio e enviou"), tocar em "Ver evidência" no momento "Transferência" e responder: (1) a transação foi aceita? (2) de qual carteira para qual? (3) quanto? (4) por que o número no explorador é 1500000 e não 1,5?

Resultado: no teste com 5 pessoas (seção Teste de compreensão), todas conseguiram abrir a evidência sem ajuda; 3 de 5 responderam "Sim" e 2 de 5 responderam "Sim, mas não entendi para que ele servia".

### Transações reais criadas

| Passo | Transação |
|---|---|
| publicar o contrato | [ver](https://eth-sepolia.blockscout.com/tx/0xe997a9db1aa424e9c9aa594117ab4a547b3977a0565cb7dfd379e68ab33d4842) |
| Emissão em lote: 3 cotas para a carteira A e 5 para a carteira C (mesmo bloco) | [ver](https://eth-sepolia.blockscout.com/tx/0x4bf2b2f2507a3300bddb9242999291abb7eaa8d3899aa2f9a8979a91a835a7a7) |
| ETH de teste para o gás da carteira A | [ver](https://eth-sepolia.blockscout.com/tx/0x7c203e76721632ea0489bd4280a82e8493007606dd576e50a939fe4a82bb80d8) |
| ETH de teste para o gás da carteira C | [ver](https://eth-sepolia.blockscout.com/tx/0xf370ce0c4f25c5f7966c1ec4f2f1057a3aaf6e9dea50f895260be68961fff9be) |
| Bloqueio de 1 cota da carteira A, com o motivo em branco | [ver](https://eth-sepolia.blockscout.com/tx/0x23fa578e3184edc9c7105409dfac3142a5b00ffdace6467762de1308f602ec22) |
| Carteira A tenta enviar 3 cotas para a carteira B: o contrato recusa | [ver](https://eth-sepolia.blockscout.com/tx/0x71b9613a04bd944ca289e4269740008ddcd575ee3f8148e89c59958027f508da) |
| Desbloqueio de 1 cota da carteira A | [ver](https://eth-sepolia.blockscout.com/tx/0xf1226e7983acf3230dc8f282d4edf404acdf752ef871cd90446a1fd4a9685b9c) |
| Carteira A envia 1,5 cota para a carteira B | [ver](https://eth-sepolia.blockscout.com/tx/0xf4e4ec4ab5e05038154233b9a94c16810010dc11f83e42f8c4acbad23a8d972b) |
| Resgate de 0,5 cota da carteira B, sem valor pago informado | [ver](https://eth-sepolia.blockscout.com/tx/0x0d6fd2ca1ff4c62fc2dfaa2480aff2777c2acce4288bb915cf4fa9ca08aabc6d) |
| Carteira C envia 2 cotas para outra carteira | [ver](https://eth-sepolia.blockscout.com/tx/0xb28f5eaced2eedb451c4c7ec2e47fbf82637dd75617f1e29dc576995979eac9c) |
| Defeito de propósito: saldo da carteira C vira 4 sem nenhum evento | [ver](https://eth-sepolia.blockscout.com/tx/0x110885c5603432d782e45c23965acea9d9705878d7431ed8475edd73eec0042e) |


## Teste de compreensão

O nível Fácil pede um teste com 5 pessoas. As respostas são coletadas num Google Forms com 5 perguntas de múltipla escolha sobre o que o site explica. O arquivo `criar-formulario.gs` cria esse formulário automaticamente (rodando em script.google.com, pelo computador).

**Resultado (5 pessoas):** depois de usar o site, todas acertaram as 4 perguntas de compreensão:

| Pergunta | Acertos |
|---|---|
| O que é uma cota (uma parte de um fundo) | 100% |
| O que a carteira guarda (os tokens que representam as cotas) | 100% |
| O que acontece com uma cota bloqueada (continua sua, mas não pode ser enviada) | 100% |
| O que uma emissão prova (que as cotas foram criadas e enviadas, não que houve pagamento ou auditoria) | 100% |

Na quinta pergunta, sobre abrir a evidência no explorador de blocos, **todas conseguiram abrir**: 60% responderam "Sim" e 40% responderam "Sim, mas não entendi para que ele servia". É o ponto a melhorar: explicar melhor, antes do link, o que a pessoa vai encontrar no explorador.

Os dados pessoais das respostas ficam guardados com a equipe e não são publicados aqui.

## Tecnologia

- Um único arquivo `index.html`, sem instalação e sem servidor. A leitura da rede usa `fetch` com JSON-RPC, sem bibliotecas.
- HTML, CSS (Tailwind 3.4.16 já compilado dentro do arquivo) e JavaScript puro.
- A página inicial precisa de internet para ler a rede de teste e avisa com clareza quando não consegue. O "Entenda os termos" funciona offline; sem conexão, só as fontes são trocadas pelas do sistema.
- Contrato em Solidity 0.8.28 (`CotaHortaDaVila.sol`), publicado na Sepolia.

**Arquivos**

| Arquivo | Para que serve |
|---|---|
| `index.html` | O site inteiro |
| `logo.svg` | Logo |
| `CotaHortaDaVila.sol` | Código do contrato de cotas |
| `abi.json` | ABI do contrato (a "lista de botões" que ele oferece) |
| `std-input.json` | Entrada exata do compilador usada para verificar o código no Sourcify e no Blockscout |
| `sepolia.json` | Endereços públicos e transações reais criadas na rede de teste |
| `reproduzir.js` | Script que publica o contrato e cria as transações de exemplo |
| `testes.js` | Testes automáticos da tradução de eventos |
| `.gitignore` | Impede que o arquivo de chaves privadas seja publicado |
| `criar-formulario.gs` | Cria o Google Forms do teste de compreensão |

## Limitações

- Lê só eventos. Uma transação revertida de verdade não deixa evento, então não aparece; por isso o contrato de teste registra recusas como `OperacaoRecusada`.
- Sem indexador próprio: cada consulta lê a rede de novo, a partir do bloco em que o contrato foi publicado. Funciona para um contrato pequeno; um produto real precisaria de indexação com cache.
- Depende de servidores RPC públicos e gratuitos. Se todos falharem, a página diz que não conseguiu consultar (e não mostra zero).
- Eventos dos blocos mais recentes podem mudar se a rede se reorganizar; a página marca esses momentos como "Ainda pode mudar".
- O valor da cota em reais (oráculo do nível Difícil) não foi feito.
- Contrato com um único administrador e um defeito proposital (`corrigirSaldoSemEvento`) para demonstrar a detecção de divergência. Não serve para uso real.

## Dados fictícios

O "Fundo Horta da Vila", as personagens do "Entenda os termos" (Maria, Beto, Cris), os valores e os documentos citados são inventados. As transações são reais, mas na rede de teste Sepolia, onde nada vale dinheiro. As carteiras de teste foram criadas só para este projeto; as chaves privadas nunca foram publicadas.

## Componentes de terceiros e licenças

Nenhum componente com licença copyleft vai dentro do site.

| Componente | Onde | Licença |
|---|---|---|
| Tailwind CSS 3.4.16 | CSS já compilado dentro do `index.html` | MIT |
| Fontes Inter e Inter Tight | Carregadas do Google Fonts, sem modificação | SIL Open Font License 1.1 |
| Poses da Lina (kit oficial do Hacklab Glina) | Reduzidas e embutidas no `index.html` | Material cedido aos participantes do evento |
| ethers v6 | Só no `reproduzir.js` (ferramenta de quem reproduz, fora do site) | MIT |
| solc-js (compilador Solidity) | Só no `reproduzir.js`, para compilar o contrato; não vai no site | Pacote MIT; o compilador é GPL-3.0, usado apenas como ferramenta |
| Node.js (`node:test`) | Só para rodar `testes.js` | MIT |
| Servidores RPC públicos (PublicNode, 1RPC, Tenderly), Blockscout, Etherscan, Sourcify | Serviços acessados por link ou consulta; nenhum código copiado | Termos de uso de cada serviço |

O código deste projeto (site, contrato, testes e scripts) é de autoria da equipe, com ajuda das IAs descritas abaixo. O contrato traz `SPDX-License-Identifier: MIT`.

## Como publicar com o GitHub Pages

1. No repositório, abra **Settings** e depois **Pages**.
2. Em **Branch**, escolha `main` e a pasta `/ (root)`, e toque em **Save**.
3. Espere 1 ou 2 minutos e recarregue a página: aparece o endereço do site, no formato `https://thamyreslana.github.io/maria-cota/`.

## Como o projeto foi feito (e como as IAs ajudaram)

O Maria Cota foi feito em conversa com inteligências artificiais, mas **as ideias e as decisões de design foram minhas**. As IAs escreveram e ajustaram o código conforme eu pedia, sugeriram opções e apontaram o que faltava em relação ao desafio. Eu escolhia, recusava ou pedia outra coisa.

**As ferramentas**

- **Claude (Anthropic)**: montou a primeira versão do site, aplicou as mudanças que eu pedia, desenhou as opções de logo, revisou o site contra o enunciado do desafio e preparou o roteiro do teste e o formulário e a edição de vídeo.
- **Lovable**: usei para o rascunho inicial do protótipo. Ele ajudou a dar a primeira forma à ideia, mas confundiu alguns conceitos do desafio, e por isso o site foi refeito a partir daí.
- **Gemini (Google)**: usei para editar o HTML por conta própria. A versão que saiu daí virou a base do projeto.

**O caminho, passo a passo**

1. Pedi um site de uma página, em telas como slides, com uma guia (a Lina), um dicionário de termos e apenas dados fictícios.
2. Editei a primeira versão com o Gemini e mudei a estrutura. Depois pedi uma revisão crítica dessas mudanças e mantive minhas escolhas.
3. Escolhi o logo entre várias opções e pedi ajustes até chegar ao círculo com a fatia de bolo.
4. Pedi que o site usasse uma única comparação, o bolo, em todo o texto.
5. Pedi explicações mais completas no bloqueio, na transferência e no resgate.
6. Ajustei o visual das fatias de bolo e o destaque das fatias da Maria, testando várias versões.
7. Comparei o site com o enunciado do desafio e transformei a Tela 3 em "Verifique sua cota".
8. Preparei o teste de compreensão com pessoas reais.
9. Subi para o nível Médio: pedi a página "Verifique sua cota" com dados reais da rede de teste, com carteiras de exemplo (vazia, recebimento, transferência e operação bloqueada), mapa de eventos, explicação das casas decimais e testes de erro. O Claude escreveu o contrato, o leitor e os testes; eu consegui o ETH de teste na torneira e aprovei o acesso à rede.
10. Conversei com o mentor e reorganizei o site: a verificação da carteira virou a página inicial, e as telas do bolo viraram o "Entenda os termos" opcional, aproveitando todo o trabalho anterior.

**Decisões que foram minhas**

- **A verificação é a página inicial**: depois de conversar com o mentor, entendi que a proposta principal é ler uma carteira e traduzir para linguagem humana. A explicação com o bolo virou um "Entenda os termos" opcional.
- **Abertura do "Entenda os termos" sem a Lina**: primeiro planta a dúvida e só depois explica.
- **Sem botão "Continuar" no rodapé**: a história avança pelos botões de cada tela.
- **Dicionário e Lina dentro do menu "Opções"**: a tela fica mais limpa para quem está começando.
- **Uma metáfora só, o bolo**: cota é fatia, carteira é prato, e emissão, bloqueio, transferência e resgate viram ações com a fatia.
- **"Linha cronológica" com "momentos"** no lugar de "linha de metrô" com "estações".
- **O aviso da Lina só no começo e no fim**: ela avisa uma vez que só explica e guia, sem repetir isso em cada etapa.
- **Bloqueio como algo que pode acontecer**, e não algo pelo qual toda cota passa.
- **As fatias da Maria ficam no lugar**, marcadas com um contorno vermelho, em vez de separadas num prato.
- **"Sua carteira"** no lugar de uma terceira personagem, com a Lina falando com "você".
- **A Lina muda de pose conforme o que ela conta**: acena na chegada, segura a prancheta na emissão, alerta no bloqueio, mostra o cofrinho no resgate, compara quando o saldo não bate e comemora quando tudo confere.
- **O logo**: um círculo com uma fatia de bolo levemente solta.
- **Um atalho para quem já entende**: na abertura do "Entenda os termos", "Já tenho uma boa noção, quero verificar" volta direto para a verificação.

## Créditos

Feito por Thamyres Lana para o Hacklab Glina 2026, com a ajuda de IAs como descrito acima. A personagem Lina é a guia do Hacklab Glina.

Este site é educativo e não é recomendação de investimento.
