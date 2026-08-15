# ArenaCash

Site institucional da **ArenaCash** — uma empresa de investimentos e tecnologia que **não existe**.

> ⚠️ **Empresa fictícia.** A ArenaCash foi inventada pela [Product Arena](https://productarena.com.br)
> para servir de cenário nos cursos de produto e tecnologia. Nomes, números, produtos e resultados
> desta página são fictícios. Nada aqui é oferta, recomendação ou consultoria de investimento, e
> nenhum botão do site executa qualquer operação financeira.

## Para que serve este repositório

É o material de exemplo do curso **GitHub para Prototipação**, da Product Arena. Os alunos usam este
repositório para:

- explorar um repositório de verdade, com histórico, branches e Pull Requests (Dia 1)
- clonar pelo GitHub Desktop e comparar a pasta local com a versão na nuvem (Dia 1)
- ver um site publicado no GitHub Pages antes de publicar o próprio (Dia 1 e 2)

## Como rodar localmente

Site estático, sem build. Basta abrir o `index.html` no navegador — ou, se preferir servir por HTTP:

```bash
python3 -m http.server 4322
```

## Estrutura

```
ArenaCash/
├── index.html            ← a landing institucional
├── styles.css            ← componentes do site
├── colors_and_type.css   ← tokens do Design System da Product Arena
└── fonts/                ← Archivo, Inter e JetBrains Mono
```

## Identidade visual

Mesma do site do curso: vermelho Product Arena (`#FF494C`) sobre preto, Archivo para display,
Inter para texto e JetBrains Mono para números e dados. Os tokens vivem em `colors_and_type.css` —
não invente cor nem fonte fora dele.
