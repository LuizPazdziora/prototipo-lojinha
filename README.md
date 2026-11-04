# Lojinha Compre Fácil — protótipo de e-commerce

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?logo=githubpages&logoColor=white)

Protótipo navegável de uma loja online de roupas, implementado em **HTML, CSS e JavaScript puro** (sem frameworks) a partir de um design no Figma.

**🔗 Demonstração:** https://luizpazdziora.github.io/prototipo-lojinha/

| Desktop | Mobile |
| --- | --- |
| ![Página inicial no desktop](docs/screenshot-desktop.png) | <img src="docs/screenshot-mobile.png" alt="Página inicial no celular" width="260" /> |

## Funcionalidades

- Página inicial com destaques e atalhos por categoria (feminino/masculino)
- Catálogo com **busca**, **filtro por categoria** e **ordenação por preço**
- Página de produto com seleção de **tamanho** e **quantidade**
- **Carrinho** com alteração de quantidades, remoção de itens e resumo de valores
- *Checkout* simulado (entrega e pagamento via Pix, boleto ou cartão) e tela de confirmação
- Layout responsivo e navegação em página única (SPA) controlada por estado em JavaScript

> É um protótipo de interface: não há back-end, e nenhum dado de pagamento é enviado ou armazenado.

## Como executar localmente

```bash
git clone https://github.com/LuizPazdziora/prototipo-lojinha.git
cd prototipo-lojinha
python -m http.server 8765
```

Acesse `http://127.0.0.1:8765/`. O site é publicado no GitHub Pages a partir da raiz da branch `main`.

## Estrutura

```text
├── index.html   # estrutura das telas (home, catálogo, produto, carrinho, checkout)
├── styles.css   # layout responsivo e tema visual
├── app.js       # catálogo de produtos, estado da aplicação e renderização das telas
└── assets/      # logo, ícones, banners e fotos dos produtos
```

## Créditos

- Design de referência criado no Figma (o rodapé do site mantém o crédito original: Anna Farlepa).
- Imagens usadas apenas para fins de estudo, sem uso comercial.

## Autor

**Luiz Fernando Pazdziora Costa** — Sistemas de Informação e Negócios (ESPM) · [GitHub](https://github.com/LuizPazdziora)
