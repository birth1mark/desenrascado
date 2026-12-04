# 🐟 O Desenrascado: Sobrevivência Urbana em Lisboa (16-Bit)

> **Aventura gráfica retro 16-bit estilo LucasArts SCUMM e simulador de sobrevivência em Lisboa.**  
> Joga ao vivo em: **[https://desenrascado.pt](https://desenrascado.pt)** · Almanaque: **[https://desenrascado.pt/wiki](https://desenrascado.pt/wiki)**

[![Pagar um café](https://img.shields.io/badge/☕_Pagar_um_café-f59e0b?style=flat-square)](https://donate.stripe.com/14AfZh8sC6bagMa0dte3e00)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 🎮 Sobre o Jogo (*Edição LucasArts 2.0*)

**O Desenrascado** é uma aventura gráfica e simulador de sobrevivência em pixel art 16-bit, construído de raiz em **HTML5 Canvas 2D** e **Vanilla JavaScript** sem frameworks externas.

Na pele de **Zé Desenrasca**, tens de gerir contas, sanidade, fome, roupa e carreira académica ou profissional durante 30 dias na capital portuguesa — enquanto o Senhorio **Sr. Jerónimo** cobra renda a cada 7 dias e os vizinhos dão alma ao bairro.

### 🌟 Destaques & Mecânicas

- **🎨 Estética 16-Bit LucasArts SCUMM:**
  - Tabuleiro contínuo `640×360` com calçada portuguesa (*Mar Largo*), Elétrico 28 com sino interativo, lâmpadas em Y-sort e ciclos de dia, pôr-do-sol dourado, noite e chuva.
  - Consola panorâmica SCUMM nos interiores: cenários desimpedidos em cima com **NPCs animados em corpo inteiro**, retratos VGA em camadas e árvores de diálogo em baixo.
  - **Áudio *iMUSE* procedural** via Web Audio API com filtragem quente estilo SoundBlaster, guitarra portuguesa no Miradouro, chuva atmosférica e gaivotas sobre o Tejo.

- **🗺️ 10 Espaços de Lisboa & Carreiras:**
  1. 🎓 **Instituto Superior Técnico (IST)** — Estuda cadeiras sequenciais até ao canudo e leciona investigação.
  2. 🏢 **IEFP & Tech Hub** — Formações profissionais, consultoria e carreira tecnológica.
  3. 🏦 **Caixa & Multibanco** — Depósitos a prazo com juros, banca e progresso na carreira financeira.
  4. 👔 **Modas Chiado** — Fatos pombalinos, traje académico, consertos e ateliê de D. Zulmira.
  5. 🛒 **Mercearia da Cátia** — Mantimentos para casa, lembranças, carreira comercial e Caderno de Fiado.
  6. 🍺 **Tasca do Ti Zé** — Bica da manhã, imperiais, bitoques, festas de Santo António e Caderno de Fiado.
  7. 🗝️ **Gabinete do Senhorio** — Upgrade de habitação, pagamento de renda semanal e biscates.
  8. 🏠 **Casa / Teto** — Descanso, refeições caseiras, vida a dois e **decoração colecionável visível no quarto**.
  9. ⛺ **Acampada na Marginal** — Cantina solidária, assembleia popular e apoio jurídico contra despejos.
  10. 🎸 **Miradouro de Santa Catarina** — Pôr-do-sol no Tejo, guitarra portuguesa progressiva e Feira da Ladra (terças e sábados).

- **💛 Elenco Vivo, Memória Social & Ritmo Semanal:**
  - **Prólogo jogável no Dia 1** e **Noite de Santo António (Dia 13)** com arraial e balões no Tejo.
  - **6 mini-arcos de história (3 episódios cada)** com regalias permanentes e lembranças diárias.
  - **Ritmo semanal (Seg–Dom)**: Feira da Ladra, Sextas de Fado à noite, Domingos românticos, dilemas matinais interativos no jornal e bilhetes do parceiro em casa.

- **📜 Certidão Oficial & Purgatório Infinito:**
  - Gera uma certidão vertical **1080×1920 px (9:16)** com carimbo oficial, estatísticas da partida e QR Code pronta para partilhar via Web Share API.

---

## 🛠️ Arquitetura Web & Android

- **`index.html` + `wiki.html`**: Aplicação Web responsiva com PWA (`manifest.json`), suporte offline e enciclopédia sem spoilers em `/wiki`.
- **`game.min.js`**: Motor compilado a partir do código-fonte e executado numa IIFE isolada para proteção do estado de jogo.
- **`assets/`**: Spritesheets, retratos 16-bit, interiores panorâmicos e objetos colecionáveis.
- **Versão Android**: Espelho offline mantido no repositório irmão Android sem trackers nem compras integradas.

---

## 🚀 Como Correr Localmente

Podes jogar online em **[https://desenrascado.pt](https://desenrascado.pt)** ou servir os ficheiros estáticos localmente:

```bash
git clone https://github.com/birth1mark/desenrascado.git
cd desenrascado
python3 -m http.server 8080
```

Abre `http://localhost:8080` no navegador.

---

## 👤 Autor & Apoio

Desenvolvido por **[birth1mark](https://github.com/birth1mark)** · Portfolio: **[birth1mark.com](https://birth1mark.com/)**

☕ **Apoiar o Criador**: Se gostas de *O Desenrascado* e queres apoiar projetos indie gratuitos, podes [pagar um café](https://donate.stripe.com/14AfZh8sC6bagMa0dte3e00).

---

## 📄 Licença

Distribuído sob licença [MIT](LICENSE).
