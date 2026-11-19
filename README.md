# ♻️ EcoDescarte — Guia Interativo & Mapa de Reciclagem

O **EcoDescarte** é uma aplicação web interativa (*Single Page Application*) desenvolvida para orientar cidadãos sobre a separação, o armazenamento doméstico e o descarte ambientalmente adequado de resíduos sólidos, integrando um guia educativo a um localizador de ecopontos e postos de coleta seletiva.

---

## 📋 Funcionalidades Principais

* **Guia Interativo de Resíduos:** Catálogo de materiais com busca instantânea por palavra-chave (nome ou descrição) e filtragem rápida por categoria (*Reciclável*, *Perigoso*, *Eletrônico* e *Orgânico*).
* **Página de Detalhamento por Material:** Ao selecionar qualquer item no guia, o usuário acessa orientações práticas de armazenamento em casa, regras de descarte, alertas de impacto ambiental, curiosidades sobre economia circular e a recomendação automática do ponto de coleta mais próximo.
* **Mapa de Ecopontos Integrado:** Visualização interativa via *Google Maps Embed* com filtro por tipo de resíduo aceito, exibição de status de funcionamento, horários, telefone e botão direto para traçar rotas no Google Maps.
* **Geolocalização e Cálculo de Proximidade:** Uso da API de Geolocalização do navegador (*GPS*) aliado à fórmula matemática de *Haversine* para calcular a distância em quilômetros e ordenar os ecopontos do mais próximo ao mais distante.

---

## 🛠️ Tecnologias e Recursos Utilizados

* **HTML5:** Estruturação semântica das visões da aplicação (`Guia`, `Detalhes do Material` e `Mapa`).
* **CSS3 & Tailwind CSS (CDN):** Estilização responsiva, configuração de paleta de cores personalizada (`eco`), customização de barras de rolagem e container responsivo para o mapa.
* **JavaScript (ES6+):** Base de dados estruturada em arrays de objetos, manipulação dinâmica do DOM, sistema de filtros combinados, navegação entre abas e integração com geolocalização.
* **FontAwesome 6:** Biblioteca de ícones vetoriais para identificação visual dos materiais e ações.
* **Google Maps Embed & Directions API:** Exibição geográfica dos pontos de coleta e abertura de rotas externas.

---

## 📁 Estrutura de Arquivos do Projeto

```text
ecodescarte/
├── index.html      # Estrutura HTML das visões, cabeçalho, filtros, mapa e rodapé
├── style.css       # Importação de fontes, scrollbar personalizada e container do mapa
├── script.js       # Configuração do Tailwind, bases de dados, geolocalização e lógica SPA
└── README.md       # Documentação técnica e funcional do projeto
```

---

## 🧩 Arquitetura dos Módulos (`script.js`)

1. **Configuração Visual (`tailwind.config`):** Define a escala cromática personalizada `eco` (tons de verde do `50` ao `900`).
2. **Camada de Dados (`RESIDUOS_DB` e `PONTOS_COLETA_DB`):** Armazena os objetos dos resíduos (categoria, cor da lixeira, instruções e impactos) e os ecopontos cadastrados (endereço, horário, materiais aceitos e coordenadas geográficas).
3. **Geolocalização (`calcularDistanciaKm` e `obterMinhaLocalizacao`):** Captura latitude e longitude do usuário e reordena a lista de ecopontos por proximidade.
4. **Controle de Navegação (`switchTab`):** Alterna entre as visões da aplicação sem recarregar a página.
5. **Renderização Dinâmica (`renderGuiaCards`, `abrirDetalhesMaterial`, `renderListaPontos` e `renderDetalheCard`):** Gera os cartões, listas e painéis informativos conforme a interação e os filtros aplicados.

---

## 🚀 Como Executar o Projeto

1. Crie uma pasta local chamada `ecodescarte`.
2. Salve os arquivos `index.html`, `style.css` e `script.js` dentro dessa mesma pasta.
3. Abra o arquivo `index.html` em qualquer navegador moderno (Google Chrome, Microsoft Edge, Mozilla Firefox ou Safari).

> **Dica:** Para testar o botão **"Localizar meu GPS"** sem bloqueios de permissão do navegador, recomenda-se abrir o projeto através de um servidor local (como a extensão **Live Server** do VS Code) ou em ambiente `HTTPS`.

---

## 📄 Contexto Acadêmico

Projeto prático desenvolvido na **1ª Fase do curso de Análise e Desenvolvimento de Sistemas (ADS)**, aplicando fundamentos de desenvolvimento front-end puro (HTML5, CSS3 e JavaScript) voltados à educação ambiental e sustentabilidade urbana.