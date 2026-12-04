
# 🧶 Alice Atelier — Catálogo Editorial & Portfólio Artesanal

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Status-Em_Desenvolvimento-DF9EEB?style=flat-square)

> **Vitrine digital e catálogo editorial para peças artesanais em crochê sob encomenda.**  
> 🔗 **[[Acessar Demonstração Online](https://matteodibasilio.github.io/alice-atelier/)](#)** *(adicione aqui o link da Vercel ou GitHub Pages)*

---

## 📖 Sobre o Projeto

O **Alice Atelier** é uma marca artesanal sediada em **Anápolis (GO)** especializada em peças de crochê para casa e mesa posta — incluindo tapetes, passadeiras e jogos americanos confeccionados à mão, resgatando saberes transmitidos por herança familiar.

### Problema e Decisão de Arquitetura
Por se tratar de uma produção artesanal de baixa escala e alta personalização (com prazo de confecção entre **20 e 40 dias** e precificação sob medida), um e-commerce tradicional com carrinho de compras, gateway de pagamento e banco de dados traria complexidade desnecessária tanto para a artesã quanto para o cliente.

A solução foi projetar um **catálogo digital leve e editorial** (zero backend), focado em:
- Valorizar a textura e o acabamento manual das peças através de uma direção de arte acolhedora.
- Reduzir o atrito na jornada de compra por meio de **links pré-preenchidos para o WhatsApp**, direcionando o cliente diretamente para a solicitação de orçamento.
- Deixar transparentes as regras de encomenda, prazos de produção e modalidades de envio (entrega local em Anápolis ou envio via Correios).

---

## 🎨 Arquitetura Visual & Foco em CSS

O grande pilar técnico deste repositório é o desenvolvimento da interface utilizando **CSS puro (sem frameworks externos)**, explorando o cruzamento entre **Engenharia de Software e Design de Interface (UI/UX)**.

### 1. Design Tokens & Paleta de Cores (`CSS Custom Properties`)
Toda a identidade visual foi estruturada em variáveis CSS no `:root` para garantir consistência cromática, manutenibilidade e contraste adequado entre elementos terrosos e acentos delicados:

| Token | Hex | Aplicação na Interface |
| :--- | :---: | :--- |
| `--color-earth` | `#4D351E` | Tipografia principal, bordas editoriais e elementos de ancoragem |
| `--color-taupe` | `#7C7575` | Textos secundários, descrições técnicas e metadados das peças |
| `--color-blush` | `#FFBEDF` | Superfícies de destaque suave, tags e seções de respiro |
| `--color-lilac` | `#DF9EEB` | Detalhes interativos, estados de foco e acentos visuais |
| `--color-sun` | `#FFE41C` | Pontos de atenção pontuais e chamadas para ação (CTAs) |

### 2. Tipografia Editorial
- Uso da família tipográfica serifada **Cochin** para títulos e destaques, conferindo uma estética clássica, autoral e tátil que remete ao trabalho manual e editorial, contrastando com a leitura limpa das especificações de cada peça.
- Escala tipográfica fluida (`clamp()`) para adaptação harmônica entre telas móveis e desktops.

### 3. Layout Responsivo & Galerias (`CSS Grid` + `Flexbox`)
- **Mobile-First:** Como a principal origem de tráfego vem de redes sociais e links compartilhados via WhatsApp, todo o fluxo de navegação foi priorizado para dispositivos móveis.
- **Vitrine Modular:** Uso de `CSS Grid` (`auto-fit` / `minmax`) para organizar as categorias de produtos (*Tapete Simples*, *Passadeira*, *Jogo Americano Tradicional*), preservando a proporção das fotografias sem cortes abruptos.
- **Microinterações:** Transições suaves (`transition`) nos cartões de produto, botões de orçamento e estados de `:hover` / `:focus-visible` para acessibilidade.

---

## ✨ Funcionalidades

- **Catálogo Categorizado:** Exibição detalhada das peças de cama, mesa e decoração com foco visual no ponto e acabamento.
- **Conversão Direta via WhatsApp:** Botões de ação que geram mensagens dinâmicas já identificando a peça de interesse para agilizar o orçamento.
- **Guia de Encomendas:** Seção dedicada explicando prazos de produção (20 a 40 dias), escolha de cores/fios e logística de entrega (Anápolis-GO e Correios).
- **HTML5 Semântico:** Estruturação otimizada para acessibilidade e indexação básica (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`).

---

## 🗂️ Estrutura de Arquivos

```text
alice-atelier/
├── index.html          # Estrutura semântica do catálogo e seções institucionais
├── css/
│   ├── reset.css       # Normalização de estilos entre navegadores
│   ├── variables.css   # Tokens de cores, tipografia (Cochin) e espaçamentos
│   └── style.css       # Layout em Grid/Flexbox, componentes e media queries
├── js/
│   └── main.js         # Geração de links dinâmicos para WhatsApp e interações
└── assets/
    └── img/            # Logotipo e fotografias otimizadas das peças
