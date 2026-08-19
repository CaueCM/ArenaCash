# ArenaCash

Site institucional da **ArenaCash** — uma empresa de investimentos e tecnologia que **não existe**.

> ⚠️ **Empresa fictícia.** A ArenaCash foi inventada pela [Product Arena](https://productarena.com.br)
> para servir de cenário nos cursos de produto e tecnologia. Nomes, números, produtos e resultados
> desta página são fictícios. Nada aqui é oferta, recomendação ou consultoria de investimento, e
> nenhum botão do site executa qualquer operação financeira.

## Para que serve este repositório

É o material de exemplo do curso **GitHub para não desenvolvedores**, da Product Arena. Os alunos usam
este repositório para:

- explorar um repositório de verdade, com histórico, branches e Pull Requests (Dia 1)
- ler o `simulador.js` e descobrir por que o algoritmo indicou o que indicou (Dia 1)
- ver um site publicado no GitHub Pages antes de publicar o próprio (Dia 1)

## Como rodar localmente

Site estático, sem build. Basta abrir o `index.html` no navegador — ou, se preferir servir por HTTP:

```bash
python3 -m http.server 4322
```

## Estrutura

```
arena-cash/
├── index.html            ← a landing institucional
├── simulador.html        ← o simulador de indicação de investimento
├── simulador.js          ← o algoritmo que decide a indicação
├── styles.css            ← componentes do site
├── colors_and_type.css   ← tokens do Design System da Product Arena
├── favicon.svg
└── fonts/                ← Archivo, Inter e JetBrains Mono
```

## O simulador e o `simulador.js`

O [simulador](https://product-arena.github.io/arena-cash/simulador.html) recebe idade, salário e perfil de
investidor e indica um produto da mesa. A lógica inteira vive em
[`simulador.js`](simulador.js), num arquivo só, comentado em português.

Ele é material de exercício: os alunos leem esse arquivo para descobrir **por que** o simulador indicou
o que indicou — inclusive nos casos em que o resultado surpreende. Duas regras de aporte têm precedência
sobre a pontuação de risco, e é justamente aí que mora a parte interessante.

## Identidade visual

Mesma do site do curso: vermelho Product Arena (`#FF494C`) sobre preto, Archivo para display,
Inter para texto e JetBrains Mono para números e dados. Os tokens vivem em `colors_and_type.css` —
não invente cor nem fonte fora dele.
