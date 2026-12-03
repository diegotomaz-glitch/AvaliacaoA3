/* ==========================================================================
   CONFIGURAÇÃO DO TAILWIND CSS (PALETA DE CORES ECO - MANTÉM O VISUAL)
   ========================================================================== */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        eco: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d'
        }
      }
    }
  }
};

/* ==========================================================================
   BASE DE DADOS COMPLETA DOS RESÍDUOS (ARRAY DE OBJETOS COM INFORMAÇÕES DETALHADAS)
   ========================================================================== */
const RESIDUOS_DB = [
  {
    id: 1,
    slug: "oleo-de-cozinha",
    nome: "Óleo de Cozinha Usado",
    categoria: "Perigoso",
    tagMapa: "Óleo de Cozinha",
    icone: "fa-dumpster-fire",
    resumo: "Nunca despeje na pia. Espere esfriar, armazene em PET e leve ao ecoponto.",
    lixeira: "Ponto de Coleta / PET",
    corHex: "#b45309",
    armazenamento: [
      "Deixe o óleo esfriar completamente na frigideira ou panela antes de manusear.",
      "Utilize um funil limpo para despejar o líquido dentro de uma garrafa PET descartável.",
      "Mantenha a garrafa bem tampada em local fresco e fora do alcance de crianças ou animais.",
      "Não misture o óleo com água, detergente ou resíduos de comida."
    ],
    descarte: [
      "Quando a garrafa PET estiver cheia, certifique-se de que a tampa está bem rosqueada.",
      "Leve a garrafa a um ponto de coleta cadastrado, ecoponto municipal ou cooperativa.",
      "Alguns supermercados e postos de combustível mantêm tanques coletores dedicados."
    ],
    impactoAmbiental: "1 único litro de óleo de cozinha despejado no esgoto pode contaminar cerca de 25 mil litros de água potável e encarecer o tratamento de esgoto municipal.",
    curiosidade: "O óleo reciclado é transformado em sabão artesanal, tintas, lubrificantes e biodiesel ecológico."
  },
  {
    id: 2,
    slug: "garrafa-pet",
    nome: "Garrafa PET e Frascos Plásticos",
    categoria: "Reciclável",
    tagMapa: "Plástico",
    icone: "fa-bottle-water",
    resumo: "Lave com pouca água, retire o rótulo e amasse para reduzir o volume.",
    lixeira: "Plástico (Vermelho)",
    corHex: "#dc2626",
    armazenamento: [
      "Passe um pouco de água de reuso para retirar restos de suco, refrigerante ou condimentos.",
      "Retire tampas e rótulos quando possível para facilitar a triagem nas cooperativas.",
      "Amasse e pressione a garrafa com as mãos para reduzir até 70% do volume ocupado.",
      "Guarde em sacos limpos dedicados apenas aos materiais recicláveis secos."
    ],
    descarte: [
      "Deposite no recipiente Vermelho da Coleta Seletiva (Plástico).",
      "Entregue para catadores e cooperativas de reciclagem da sua região.",
      "Certifique-se de que o plástico não esteja engordurado com restos de comida industrial."
    ],
    impactoAmbiental: "Uma garrafa PET pode levar mais de 400 anos para se decompor na natureza, fragmentando-se em microplásticos nocivos à fauna marinha.",
    curiosidade: "Cerca de 20 garrafas PET recicladas podem ser transformadas em fibra sintética para fabricar uma camiseta esportiva."
  },
  {
    id: 3,
    slug: "pilhas-e-baterias",
    nome: "Pilhas e Baterias",
    categoria: "Eletrônico",
    tagMapa: "Pilhas e Baterias",
    icone: "fa-battery-quarter",
    resumo: "Não misture com lixo comum. Contêm metais pesados tóxicos.",
    lixeira: "Logística Reversa",
    corHex: "#d97706",
    armazenamento: [
      "Guarde as pilhas usadas em um recipiente rígido de plástico seco (ex: pote de sorvete).",
      "Mantenha em local arejado e protegido de umidade e luz solar direta.",
      "Se houver vazamento de líquido branco/azulado, manuseie com luvas e isolar em saco vedado.",
      "Cubra os polos de baterias de lítio com fita isolante para evitar curto-circuito acidental."
    ],
    descarte: [
      "Entregue nos pontos de Logística Reversa em supermercados, farmácias e agências bancárias.",
      "Leve aos postos de assistência técnica de eletrônicos ou ecopontos da prefeitura."
    ],
    impactoAmbiental: "Pilhas contêm metais pesados perigosos como Cádmio, Chumbo e Mercúrio, capazes de contaminar o solo e os lençóis freáticos permanentemente.",
    curiosidade: "No Brasil, a Resolução CONAMA obriga os fabricantes e importadores a recolherem e darem o destino ambiental correto às pilhas."
  },
  {
    id: 4,
    slug: "lampadas-fluorescentes",
    nome: "Lâmpadas Fluorescentes",
    categoria: "Perigoso",
    tagMapa: "Lâmpadas",
    icone: "fa-lightbulb",
    resumo: "Mantenha intactas. Devolva em lojas de material ou ecopontos.",
    lixeira: "Logística Reversa",
    corHex: "#475569",
    armazenamento: [
      "Guarde a lâmpada na própria caixa de papelão original para evitar quebras.",
      "Caso não tenha a caixa, envolva em papel jornal ou plástico bolha com cuidado.",
      "NUNCA tente quebrar ou amassar lâmpadas fluorescentes.",
      "Se uma lâmpada quebrar em casa: ventile o cômodo por 15min, não use aspirador de pó e recolha os cacos com papel úmido."
    ],
    descarte: [
      "Devolva nas lojas de materiais de construção e home centers da sua cidade.",
      "Entregue em ecopontos preparados com equipamentos de descontaminação por mercúrio."
    ],
    impactoAmbiental: "Cada lâmpada contém vapor de mercúrio tóxico. Quando quebrada no lixo comum, libera gases nocivos ao sistema nervoso humano.",
    curiosidade: "O processo de descarte especializado separa o vidro, o alumínio e o pó de fósforo para reutilização industrial."
  },
  {
    id: 5,
    slug: "restos-de-alimentos",
    nome: "Restos de Alimentos e Cascas",
    categoria: "Orgânico",
    tagMapa: "Orgânico",
    icone: "fa-apple-whole",
    resumo: "Ideais para compostagem caseira. Descarte no lixo orgânico.",
    lixeira: "Orgânico (Marrom)",
    corHex: "#78350f",
    armazenamento: [
      "Separe cascas de frutas, legumes, borra de café e cascas de ovo em um recipiente tampado.",
      "Se for compostar em casa, evite colocar carnes, óleos em excesso e laticínios.",
      "Esvazie a lixeira de orgânicos frequentemente para evitar proliferação de vetores."
    ],
    descarte: [
      "Utilize em composteiras domésticas ou minilocais de compostagem comunitária.",
      "Caso descarte no lixo comum, coloque no recipiente Marrom (Orgânico) para coleta urbana."
    ],
    impactoAmbiental: "Resíduos orgânicos em aterros sanitários sem oxigênio geram Gás Metano (CH4), um gás de efeito estufa 25 vezes mais potente que o CO2.",
    curiosidade: "A compostagem transforma o lixo orgânico em adubo rico em nutrientes para hortas e jardins em cerca de 60 dias."
  },
  {
    id: 6,
    slug: "caixa-de-papelao",
    nome: "Caixas de Papelão e Jornais",
    categoria: "Reciclável",
    tagMapa: "Papel/Papelão",
    icone: "fa-box-archive",
    resumo: "Mantenha limpo e seco. Desmonte as caixas para economizar espaço.",
    lixeira: "Papel (Azul)",
    corHex: "#2563eb",
    armazenamento: [
      "Desmonte as caixas e achate-as completamente para facilitar o armazenamento e transporte.",
      "Retire fitas adesivas plásticas largas e grampos metálicos sempre que possível.",
      "Mantenha o papelão estritamente seco. Papel molhado ou engordurado com pizza não é reciclável."
    ],
    descarte: [
      "Descarte na lixeira Azul da coleta seletiva (Papel e Papelão).",
      "Entregue em pontos de entrega voluntária (PEV) ou para catadores locais."
    ],
    impactoAmbiental: "Reciclar 1 tonelada de papelão poupa a derrubada de aproximadamente 22 árvores adultas e economiza 70% de energia elétrica.",
    curiosidade: "O papelão pode ser reciclado até 7 vezes antes que suas fibras de celulose se tornem curtas demais."
  },
  {
    id: 7,
    slug: "medicamentos-vencidos",
    nome: "Medicamentos Vencidos",
    categoria: "Perigoso",
    tagMapa: "Medicamentos",
    icone: "fa-prescription-bottle-medical",
    resumo: "Nunca jogue no vaso ou pia. Entregue em farmácias credenciadas.",
    lixeira: "Postos em Farmácias",
    corHex: "#7e22ce",
    armazenamento: [
      "Mantenha os medicamentos nas suas caixas e cartelas originais (blisters).",
      "Não misture comprimidos com líquidos ou xaropes vazados.",
      "Guarde em um saco plástico fechado até a data da entrega."
    ],
    descarte: [
      "Leve aos coletores específicos disponíveis em farmácias, drogarias e postos de saúde.",
      "Nunca jogue no vaso sanitário, pia ou lixo comum residencial."
    ],
    impactoAmbiental: "Substâncias químicas de remédios descartados na pia passam direto pelas estações de tratamento de água, contaminando peixes e a água consumida.",
    curiosidade: "A Logística Reversa de medicamentos é regulamentada no Brasil pelo Decreto 10.388/2020."
  },
  {
    id: 8,
    slug: "garrafa-de-vidro",
    nome: "Garrafas e Potes de Vidro",
    categoria: "Reciclável",
    tagMapa: "Vidro",
    icone: "fa-wine-bottle",
    resumo: "Enxágue. Embalar com jornal/caixa caso esteja quebrado.",
    lixeira: "Vidro (Verde)",
    corHex: "#16a34a",
    armazenamento: [
      "Enxágue com água para remover restos de líquidos ou alimentos.",
      "Se o vidro estiver quebrado: embale os cacos em uma caixa de papelão reforçada ou garrafa PET cortada.",
      "Escreva em caixa alta no pacote: 'CUIDADO: VIDRO QUEBRADO' para proteger os garis."
    ],
    descarte: [
      "Deposite no recipiente Verde da coleta seletiva (Vidro).",
      "Entregue em pontos de coleta comunitários ou em cooperativas."
    ],
    impactoAmbiental: "O vidro leva mais de 4.000 anos para se decompor na natureza, mas é 100% reciclável infinitas vezes sem perder a qualidade.",
    curiosidade: "Para cada tonelada de vidro reciclado, economiza-se cerca de 1,2 tonelada de matérias-primas virgens como areia e barrilha."
  },
  {
    id: 9,
    slug: "lixo-eletronico",
    nome: "Smartphones & Componentes",
    categoria: "Eletrônico",
    tagMapa: "Eletrônicos",
    icone: "fa-mobile-screen-button",
    resumo: "Contém metais preciosos e poluentes. Entregue no ecoponto.",
    lixeira: "Lixo Eletrônico",
    corHex: "#0284c7",
    armazenamento: [
      "Realize a restauração de fábrica do aparelho para apagar seus dados pessoais com segurança.",
      "Remova cartões SIM de operadora e cartões de memória MicroSD.",
      "Guarde os cabos e carregadores antigos junto com o aparelho."
    ],
    descarte: [
      "Entregue em feiras de recolhimento de e-lixo ou postos de assistência autorizada.",
      "Leve aos ecopontos municipais com receptores de lixo eletrônico."
    ],
    impactoAmbiental: "O lixo eletrônico representa apenas 2% do lixo nos aterros, mas responde por até 70% da contaminação tóxica por metais pesados.",
    curiosidade: "Em 1 tonelada de smartphones velhos há até 100 vezes mais ouro do que em 1 tonelada de minério de ouro extraído da mina."
  }
];

/* ==========================================================================
   BASE DE DADOS DOS PONTOS DE COLETA (INICIAL + ATUALIZAÇÃO POR GPS)
   ========================================================================== */
const PONTOS_COLETA_DB = [
  {
    id: 101,
    nome: "Ecoponto Central - Parque da Cidade",
    tipo: "Ecoponto Municipal",
    endereco: "Av. Central, 1200 - Centro",
    horario: "Seg a Sáb: 08:00 - 17:00",
    telefone: "(11) 3456-7890",
    status: "Aberto",
    materiais: ["Plástico", "Vidro", "Papel/Papelão", "Eletrônicos", "Óleo de Cozinha", "Lâmpadas"],
    lat: -23.5505,
    lng: -46.6333
  },
  {
    id: 102,
    nome: "Ponto Verde - Cooperativa Recicla",
    tipo: "Cooperativa",
    endereco: "Rua das Flores, 450 - Bairro Jardim",
    horario: "Seg a Sex: 07:30 - 16:30",
    telefone: "(11) 98765-4321",
    status: "Aberto",
    materiais: ["Plástico", "Papel/Papelão", "Vidro", "Orgânico"],
    lat: -23.5348,
    lng: -46.6353
  },
  {
    id: 103,
    nome: "Coletor Farmácia Vida - Saúde & Medicamentos",
    tipo: "Posto de Coleta",
    endereco: "Rua do Comércio, 89 - Centro",
    horario: "Seg a Dom: 07:00 - 22:00",
    telefone: "(11) 2233-4455",
    status: "Aberto",
    materiais: ["Medicamentos", "Pilhas e Baterias"],
    lat: -23.5615,
    lng: -46.6559
  },
  {
    id: 104,
    nome: "Ecoponto Zona Sul - Eletrônicos & Perigosos",
    tipo: "Ecoponto Municipal",
    endereco: "Av. Brasil, 3100 - Zona Sul",
    horario: "Seg a Sáb: 08:00 - 18:00",
    telefone: "(11) 3344-5566",
    status: "Aberto",
    materiais: ["Eletrônicos", "Pilhas e Baterias", "Óleo de Cozinha", "Lâmpadas"],
    lat: -23.5874,
    lng: -46.6576
  }
];

/* ==========================================================================
   ESTADO GLOBAL DA APLICAÇÃO
   ========================================================================== */
let activeTab = 'guia';
let guiaCategoryFilter = 'todos';
let mapaMaterialFilter = 'todos';
let pontoSelecionado = PONTOS_COLETA_DB[0];
let userPos = { lat: -23.5505, lng: -46.6333 };

/* ==========================================================================
   CÁLCULO DE DISTÂNCIA, GEOLOCALIZAÇÃO E BUSCA REAL DE ECOPONTOS PRÓXIMOS
   ========================================================================== */
function calcularDistanciaKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return (R * c).toFixed(1);
}

function recalcularDistancias() {
  PONTOS_COLETA_DB.forEach(ponto => {
    ponto.distanciaKm = calcularDistanciaKm(userPos.lat, userPos.lng, ponto.lat, ponto.lng);
  });

  PONTOS_COLETA_DB.sort((a, b) => parseFloat(a.distanciaKm) - parseFloat(b.distanciaKm));
  filterMapaPontos();
}

async function buscarEcopontosProximos(lat, lng, raioMetros = 15000) {
  const query = `[out:json][timeout:15];(node["amenity"="recycling"](around:${raioMetros},${lat},${lng});way["amenity"="recycling"](around:${raioMetros},${lat},${lng}););out center;`;

  try {
    const response = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      body: "data=" + encodeURIComponent(query)
    });

    if (!response.ok) throw new Error("Falha ao consultar pontos próximos");

    const data = await response.json();

    if (data.elements && data.elements.length > 0) {
      const pontosEncontrados = data.elements.map((el, index) => {
        const pLat = el.lat || (el.center ? el.center.lat : lat);
        const pLng = el.lon || (el.center ? el.center.lon : lng);
        const tags = el.tags || {};

        const materiais = [];
        if (tags["recycling:plastic"] === "yes" || tags["recycling:plastic_bottles"] === "yes") materiais.push("Plástico");
        if (tags["recycling:glass"] === "yes" || tags["recycling:glass_bottles"] === "yes") materiais.push("Vidro");
        if (tags["recycling:paper"] === "yes" || tags["recycling:cardboard"] === "yes") materiais.push("Papel/Papelão");
        if (tags["recycling:electrical_appliances"] === "yes" || tags["recycling:electronics"] === "yes") materiais.push("Eletrônicos");
        if (tags["recycling:batteries"] === "yes") materiais.push("Pilhas e Baterias");
        if (tags["recycling:cooking_oil"] === "yes") materiais.push("Óleo de Cozinha");
        if (tags["recycling:fluorescent_tubes"] === "yes" || tags["recycling:light_bulbs"] === "yes") materiais.push("Lâmpadas");
        if (tags["recycling:drugs"] === "yes" || tags["recycling:medicine"] === "yes") materiais.push("Medicamentos");
        if (tags["recycling:green_waste"] === "yes" || tags["recycling:organic"] === "yes") materiais.push("Orgânico");

        if (materiais.length === 0) {
          materiais.push("Plástico", "Vidro", "Papel/Papelão", "Eletrônicos");
        }

        const rua = tags["addr:street"] || "";
        const numero = tags["addr:housenumber"] || "";
        const bairro = tags["addr:suburb"] || tags["addr:city"] || "";
        const enderecoFormatado = rua
          ? `${rua}${numero ? ", " + numero : ""}${bairro ? " - " + bairro : ""}`
          : `Lat: ${pLat.toFixed(4)}, Lng:${pLng.toFixed(4)}`;

        return {
          id: 200 + index,
          nome: tags.name || tags.operator || `Ponto de Coleta / Ecoponto #${index + 1}`, tipo: tags.recycling_type === "centre" ? "Ecoponto Municipal" : "Ponto de Coleta", endereco: enderecoFormatado, horario: tags.opening_hours \vert{}\vert{} "Consulte horário local", telefone: tags.phone \vert{}\vert{} tags["contact:phone"] \vert{}\vert{} "Não informado", status: "Ativo", materiais: materiais, lat: pLat, lng: pLng }; });  PONTOS_COLETA_DB.length = 0; PONTOS_COLETA_DB.push(...pontosEncontrados);  recalcularDistancias(); pontoSelecionado = PONTOS_COLETA_DB[0]; renderDetalheCard(pontoSelecionado); updateGoogleMapEmbed(pontoSelecionado.lat, pontoSelecionado.lng); showBanner(`${PONTOS_COLETA_DB.length} pontos de coleta encontrados próximos à sua localização!`);
    } else {
      recalcularDistancias();
      updateGoogleMapSearch("ecoponto reciclagem", lat, lng);
      showBanner("Nenhum ecoponto mapeado na base local em 15 km. Exibindo busca no Google Maps na sua região.");
    }
  } catch (err) {
    recalcularDistancias();
    updateGoogleMapSearch("ecoponto reciclagem", lat, lng);
    showBanner("Localização obtida! Exibindo pontos de reciclagem próximos no mapa.");
  }
}

function obterMinhaLocalizacao() {
  if (!window.isSecureContext) {
    showBanner("O GPS exige conexão segura (HTTPS). Acesse o link do GitHub Pages usando https://");
    recalcularDistancias();
    return;
  }

  if (!navigator.geolocation) {
    showBanner("Geolocalização não é suportada pelo seu navegador.");
    recalcularDistancias();
    return;
  }

  showBanner("Obtendo sua posição via GPS e buscando ecopontos próximos...");

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      userPos = {
        lat: position.coords.latitude,
        lng: position.coords.longitude
      };

      await buscarEcopontosProximos(userPos.lat, userPos.lng);
    },
    (error) => {
      switch (error.code) {
        case error.PERMISSION_DENIED:
          showBanner("Permissão de GPS bloqueada. Feche balões flutuantes e permita a localização no navegador.");
          break;
        case error.POSITION_UNAVAILABLE:
          showBanner("Sinal de localização indisponível no momento.");
          break;
        case error.TIMEOUT:
          showBanner("Tempo esgotado ao buscar o GPS. Tente novamente.");
          break;
        default:
          showBanner("Não foi possível obter o GPS. Mantendo a referência padrão.");
      }
      recalcularDistancias();
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0
    }
  );
}

/* ==========================================================================
   ATUALIZAÇÃO DO GOOGLE MAPS EMBED
   ========================================================================== */
function updateGoogleMapEmbed(lat, lng) {
  const iframe = document.getElementById('googleMapsIframe');
  const coordsLabel = document.getElementById('mapCoordsLabel');
  
  if (iframe) {
    iframe.src = `https://maps.google.com/maps?q=${lat},${lng}&z=16&output=embed`; } if (coordsLabel) { coordsLabel.textContent = `Lat: ${lat.toFixed(4)} | Lng: ${lng.toFixed(4)}`; } }  function updateGoogleMapSearch(termo, lat, lng) { const iframe = document.getElementById('googleMapsIframe'); const coordsLabel = document.getElementById('mapCoordsLabel');  if (iframe) { iframe.src = `https://maps.google.com/maps?q=${encodeURIComponent(termo)}&ll=${lat},${lng}&z=14&output=embed`;
  }
  if (coordsLabel) {
    coordsLabel.textContent = `Lat: ${lat.toFixed(4)} \vert{} Lng:${lng.toFixed(4)}`;
  }
}

/* ==========================================================================
   NAVEGAÇÃO POR ABAS (SPA)
   ========================================================================== */
function switchTab(tab) {
  activeTab = tab;
  const guiaSec = document.getElementById('tabGuia');
  const detalheSec = document.getElementById('tabDetalheMaterial');
  const mapaSec = document.getElementById('tabMapa');
  const guiaBtn = document.getElementById('tabGuiaBtn');
  const mapaBtn = document.getElementById('mapaBtn');

  guiaSec.classList.add('hidden');
  detalheSec.classList.add('hidden');
  mapaSec.classList.add('hidden');

  guiaBtn.className = "flex-1 md:flex-none px-5 py-2 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 text-eco-100 hover:text-white";
  mapaBtn.className = "flex-1 md:flex-none px-5 py-2 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 text-eco-100 hover:text-white";

  if (tab === 'guia') {
    guiaSec.classList.remove('hidden');
    guiaBtn.className = "flex-1 md:flex-none px-5 py-2 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 bg-white text-eco-900 shadow";
  } else if (tab === 'detalhe') {
    detalheSec.classList.remove('hidden');
  } else if (tab === 'mapa') {
    mapaSec.classList.remove('hidden');
    mapaBtn.className = "flex-1 md:flex-none px-5 py-2 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 bg-white text-eco-900 shadow";

    if (pontoSelecionado) {
      updateGoogleMapEmbed(pontoSelecionado.lat, pontoSelecionado.lng);
    }
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ==========================================================================
   LÓGICA DO GUIA DE RESÍDUOS & CARDS CLICÁVEIS
   ========================================================================== */
function renderGuiaCards(list) {
  const container = document.getElementById('guiaCardsGrid');
  container.innerHTML = '';

  if (list.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-12 bg-white rounded-2xl border border-slate-200">
        <i class="fa-solid fa-folder-open text-4xl text-slate-300 mb-3"></i>
        <p class="text-sm font-semibold text-slate-600">Nenhum resíduo foi encontrado.</p>
        <p class="text-xs text-slate-400 mt-1">Tente buscar por outro termo ou mude o filtro.</p>
      </div>
    `;
    return;
  }

  list.forEach(item => {
    const card = document.createElement('div');
    card.className = "bg-white rounded-2xl p-5 shadow-sm border border-slate-200 flex flex-col justify-between hover:shadow-md transition-all cursor-pointer group";
    
    card.onclick = () => abrirDetalhesMaterial(item.id);

    card.innerHTML = `
      <div class="space-y-3">
        <div class="flex items-start justify-between gap-2">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm" style="background-color: ${item.corHex}">
              <i class="fa-solid ${item.icone}"></i>
            </div>
            <h3 class="font-bold text-slate-800 text-sm group-hover
