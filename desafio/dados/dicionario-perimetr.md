# Dicionário de dados · Desafio Perimetr

## Contexto

O **Perimetr** (em russo, Периметр) foi um sistema soviético de retaliação automática desenvolvido nos anos 1980, apelidado no Ocidente de *Dead Hand*, a **Mão Morta**. A ideia era garantir uma resposta mesmo que o comando central fosse destruído: sensores de radiação, sismógrafos e o silêncio dos canais de comunicação serviam de sinal.

Esta base é **inteiramente sintética**. Os números foram inventados para a atividade e não reproduzem a operação de nenhum sistema real. O alvo, `armado`, indica se o sistema fictício entrou em modo de prontidão naquela janela, e não lançamento ou ataque.

## Arquivos

| Arquivo | Linhas | Uso |
| --- | --- | --- |
| `dados/perimetr_treino.csv` | 5.000 | Treino e validação. Tem a coluna `armado`. |
| `dados/perimetr_teste.csv` | 2.000 | Teste oculto. Mesmas colunas, **sem** `armado`. |

Cada linha é uma janela fictícia de 15 minutos de monitoramento.

## Campos

| Coluna | Tipo | Unidade | O que significa |
| --- | --- | --- | --- |
| `id` | inteiro | | Identificador da janela. **Não use como variável do modelo.** |
| `energia_sismica` | número | índice | Energia somada das leituras dos sismógrafos. |
| `umidade_pct` | número | % | Umidade relativa do ar. |
| `falhas_uplink_1h` | inteiro | contagem | Quedas do canal de comunicação com o comando na última hora. |
| `indice_bolsa` | número | pontos | Índice fictício de uma bolsa de valores estrangeira. |
| `radiacao_pico_msv` | número | mSv | Maior leitura de radiação na janela. |
| `neve_cm` | número | cm | Espessura da neve acumulada no solo. |
| `concordancia_sensores` | número | 0 a 1 | Quanto os diferentes tipos de sensor concordam entre si (1 = total). |
| `trafego_ferroviario` | número | vagões/h | Movimento de trens civis na região. |
| `minutos_desde_ping` | número | minutos | Tempo desde o último sinal recebido do comando central. |
| `placar_esportivo` | inteiro | gols | Gols do time da casa no último jogo transmitido pela rádio local. |
| `armado` | 0/1 | | **Alvo** (só no treino): 1 = modo armado, 0 = não armado. |

## Observações

- Nem toda coluna tem relação com o alvo. Descobrir quais ajudam faz parte do desafio.
- Algumas colunas têm valores ausentes (campos vazios no CSV), tanto no treino quanto no teste.
- As classes estão equilibradas: mais ou menos metade das janelas do treino tem `armado = 1`.
- O formato de entrega é um DataFrame `previsoes` com as colunas `id` e `previsao` (0 ou 1), uma linha para cada `id` do teste.
