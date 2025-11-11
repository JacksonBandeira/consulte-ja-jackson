// Simulando uma base de dados local (persistido em localStorage)
const STORAGE_KEY = 'mockDatabase_v1';

function loadDatabase() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
    } catch (e) { console.warn('Falha ao carregar banco local:', e); }

    // Fallback inicial
    return {
        '7891234567890': {
            nome: 'Smartphone Samsung Galaxy A55',
            descricao: 'Galaxy A55, 256GB, 8GB RAM, Tela Super AMOLED FHD+ de 6.6"',
            preco: 2099.99,
            imagem: 'https://m.media-amazon.com/images/I/51vo8kSh4+L._AC_SX679_.jpg'
        },
        '7891234567891': {
            nome: 'Notebook Dell Inspiron 15 (3530)',
            descricao: 'Processador Intel i5 13ª Geração, 8GB RAM, SSD 256GB',
            preco: 3499.99,
            imagem: 'https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/inspiron-notebooks/15-3530-intel/media-gallery/black/notebook-inspiron-15-3530-nt-plastic-black-gallery-2.psd?fmt=png-alpha&pscan=auto&scl=1&hei=402&wid=606&qlt=100,1&resMode=sharp2&size=606,402&chrss=full'
        },
        '7891234567892': {
            nome: 'Smart TV QLED 4k Samsung',
            descricao: 'Samsung Vision AI TV 55" QLED ULTRA 4K QEF1 2025',
            preco: 2609.99,
            imagem: 'https://m.media-amazon.com/images/I/61YUXMChGyL._AC_SL1000_.jpg'
        },
        '7891234563882': {
            nome: 'Monitor de Áudio 2.0 Edifier R1280T',
            descricao: 'Controle de volume, graves e agudos, 42W RMS (21 W+21 W) de potência',
            preco: 999.90,
            imagem: 'https://m.media-amazon.com/images/I/71o5w0ZfptL._AC_SY450_.jpg'
        },

        '7891234563462': {
            nome: 'Samsung Galaxy Watch7 Smartwatch 40mm',
            descricao: 'Smartwatch com monitor cardíaco, GPS e 7 dias de bateria',
            preco: 1299.00,
            imagem: 'https://m.media-amazon.com/images/I/510jhO2qNCL._AC_SX679_.jpg'
        },

        '7891234567893': {
            nome: 'Fone Bluetooth JBL Tune 510BT',
            descricao: 'Fone de ouvido on-ear sem fio, bateria 40h, microfone embutido',
            preco: 260.00,
            imagem: 'https://m.media-amazon.com/images/I/61kFL7ywsZS._AC_SX679_.jpg',
        },
        '7891234567894': {
            nome: 'Cafeteira Espresso Nespresso Essenza Mini',
            descricao: 'Cafeteira compacta para cápsulas Nespresso, aquecimento rápido',
            preco: 333.86,
            imagem: 'https://m.media-amazon.com/images/I/51QP72LhToL._AC_SX679_.jpg',
        },
        '7891234567895': {
            nome: 'Micro-ondas Electrolux 20L - MTO30',
            descricao: 'Com a função tira odor, seu micro-ondas minimiza os odores internos deixados por alimentos.',
            preco: 627.20,
            imagem: 'https://m.media-amazon.com/images/I/51fxtmj3Y1L._AC_SX466_.jpg', 
        },
        '7891234567896': {
            nome: 'Geladeira Brastemp Frost Free',
            descricao: 'Geladeira duplex frost free, eficiente e econômica 110v',
            preco: 2199.90,
            imagem: 'https://m.media-amazon.com/images/I/41rZsR1aWqL._AC_SY879_.jpg',
        },
        '7891234567897': {
            nome: 'Aspirador robô Roomba i5', 
            descricao: 'Robô Roomba i5 Combo Aspirador e Passa Pano da iRobot',
            preco: 1799.00,
            imagem: 'https://m.media-amazon.com/images/I/612a84DxILL._AC_SX679_.jpg',
        }
    };
}

let mockDatabase = loadDatabase();

function saveDatabase() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(mockDatabase));
    } catch (e) { console.warn('Falha ao salvar banco local:', e); }
}
 

export const searchProduct = async (barcode) => {
    // Simula um pequeno delay de rede
    await new Promise(resolve => setTimeout(resolve, 300));

    // 1) Procura no mock local
    if (mockDatabase[barcode]) {
        return mockDatabase[barcode];
    }

    // 2) Se não estiver no mock, consulta a API pública OpenFoodFacts
    try {
        const url = `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`;
        const resp = await fetch(url);
        if (!resp.ok) {
            throw new Error(`Erro na consulta externa: ${resp.status}`);
        }
        const data = await resp.json();

        if (data && data.status === 1 && data.product) {
            const p = data.product;

            // Extrair nome e descrição
            const nome = p.product_name || p.generic_name || p.brands || `Produto ${barcode}`;
            const descricao = p.ingredients_text || p.generic_name || p.categories || '';

            // Imagem (priorizar versões maiores)
            const imagem = p.image_url || p.image_front_url || p.image_small_url || 'https://via.placeholder.com/200?text=Sem+Imagem';

            // Tentar extrair preço (OpenFoodFacts normalmente não fornece preço,
            // mas algumas versões podem incluir campos customizados ou tags).
            // Procuramos por campos plausíveis dentro de `p` e em seus locais comuns.
            let preco = 0.00;

            // Caso algum campo textual contenha um preço, tentamos parsear
            const possibleFields = [
                p.price, // não padrão, mas tentamos
                p._keywords, p.packaging, p.stores, p.stores_tags, p.labels, p.generic_name
            ];

            const textToSearch = possibleFields.filter(Boolean).join(' ');
            const parsed = parsePriceFromString(textToSearch);
            if (parsed) {
                preco = convertToBRL(parsed.amount, parsed.currency);
            }

            return {
                nome,
                descricao,
                preco,
                imagem
            };
        }
    } catch (err) {
        // Falha ao consultar API externa — continua e retorna produto genérico
        console.error('Erro ao consultar OpenFoodFacts:', err);
    }

    // 3) Se não encontrar no mock nem na API externa, retorna genérico
    return {
        nome: `Produto ${barcode}`,
        descricao: 'Produto não encontrado na base de dados',
        preco: 0.00,
        imagem: 'https://via.placeholder.com/200?text=Produto+Não+Encontrado'
    };
};

// Adiciona um novo produto ao mock (persiste no localStorage)
export const addProduct = async (product) => {
    const { barcode } = product;
    if (!barcode) throw new Error('Código de barras (barcode) é obrigatório');
    mockDatabase[barcode] = {
        nome: product.nome || product.name || `Produto ${barcode}`,
        descricao: product.descricao || product.description || '',
        preco: typeof product.preco === 'number' ? product.preco : (product.preco ? Number(product.preco) : 0),
        imagem: product.imagem || product.image || ''
    };
    saveDatabase();
    return mockDatabase[barcode];
};

// Atualiza um produto existente (fields parciais)
export const updateProduct = async (barcode, updates) => {
    if (!mockDatabase[barcode]) throw new Error('Produto não encontrado');
    mockDatabase[barcode] = {
        ...mockDatabase[barcode],
        ...(updates.nome ? { nome: updates.nome } : {}),
        ...(updates.descricao ? { descricao: updates.descricao } : {}),
        ...(typeof updates.preco === 'number' ? { preco: updates.preco } : {}),
        ...(updates.imagem ? { imagem: updates.imagem } : {})
    };
    saveDatabase();
    return mockDatabase[barcode];
};

// Helper: tenta identificar um valor e moeda a partir de uma string
function parsePriceFromString(text) {
    if (!text || typeof text !== 'string') return null;

    // padrões comuns: "R$ 12,34", "$12.34", "€ 9.99", "9.99 USD", "GBP 5.00"
    const patterns = [
        /R\$\s*([0-9]+[\.,][0-9]{2})/i,
        /\$\s*([0-9]+[\.,][0-9]{2})/,
        /€\s*([0-9]+[\.,][0-9]{2})/,
        /([0-9]+[\.,][0-9]{2})\s*(USD|EUR|GBP|BRL|R\$)/i,
        /(USD|EUR|GBP|BRL|R\$)\s*([0-9]+[\.,][0-9]{2})/i
    ];

    for (const p of patterns) {
        const m = text.match(p);
        if (m) {
            // normalize
            let amountStr = m[1] || m[2];
            let currency = 'BRL';
            if (/\$/g.test(m[0])) currency = 'USD';
            if (/€/g.test(m[0])) currency = 'EUR';
            if (/GBP|£/i.test(m[0])) currency = 'GBP';
            if (/R\$/i.test(m[0])) currency = 'BRL';
            // remove possíveis pontos e trocar vírgula por ponto
            amountStr = amountStr.replace(/\./g, '').replace(',', '.');
            const amount = parseFloat(amountStr);
            if (!isNaN(amount)) return { amount, currency };
        }
    }
    return null;
}

// Helper: converte valor de uma moeda suportada para BRL usando taxas estáticas
function convertToBRL(amount, currency) {
    if (!amount || !currency) return 0.00;
    const rates = {
        'BRL': 1,
        'USD': 5.0, // taxa aproximada: 1 USD = 5 BRL
        'EUR': 5.5, // 1 EUR = 5.5 BRL
        'GBP': 6.0  // 1 GBP = 6 BRL
    };
    const upper = currency.toUpperCase().replace(/R\$/g, 'BRL');
    const rate = rates[upper] || 1;
    return Math.round((amount * rate + Number.EPSILON) * 100) / 100;
}