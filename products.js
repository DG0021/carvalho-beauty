/*
  ============================================================
  CATÁLOGO CARVALHO BEAUTY  —  é só este arquivo que você edita
  ============================================================
  Cada produto é um bloco { ... }:

    id          → número único. Nunca repita.
    name        → nome da peça
    category    → "Brincos", "Colares", "Anéis", "Pulseiras", "Relógios",
                  "Conjuntos", "Maquiagem", "Bolsas" ou "Infantil"
    description → descrição curta (opcional; pode deixar "")
    price       → preço com ponto (ex.: 79.90). null = "Consulte o valor"
    image       → caminho da foto SEM a extensão (.jpg/.png/.webp são
                  encontradas sozinhas). Se a foto não existir ainda,
                  o site mostra o logo no lugar.
    images      → (opcional) lista de fotos extras, além de image.
                  Exemplo: images: ["assets/produtos/gloss-2", "assets/produtos/gloss-3"]
                  O carrossel aparece apenas quando há dois ou mais caminhos distintos.
    badge       → (opcional) selo: "Novo", "Mais vendido"...
                  Exemplo: { id: 5, ..., image: "...", badge: "Novo" }

  FOTOS: veja o arquivo lista-de-fotos.txt — ele diz o nome exato que
  cada foto precisa ter dentro da pasta assets/produtos/.
*/

// Como as categorias se agrupam nos botões do site (não precisa mexer).
const CATEGORY_GROUPS = {
  "Semijoias": ["Brincos", "Colares", "Anéis", "Pulseiras", "Relógios", "Conjuntos"],
  "Maquiagem": ["Maquiagem"],
  "Bolsas":    ["Bolsas"],
  "Infantil":  ["Infantil"]
};

const PRODUCTS = [
  { id: 1, name: "Trio de brinco prata", category: "Brincos", description: "", price: 54.90, image: "assets/produtos/trio-de-brinco-prata" },
  { id: 2, name: "Brinco semijoia cravejado dourado", category: "Brincos", description: "", price: 59.90, image: "assets/produtos/brinco-semijoia-cravejado-dourado" },
  { id: 3, name: "Brinco prata", category: "Brincos", description: "", price: 39.90, image: "assets/produtos/brinco-banho-de-prata" },
  { id: 4, name: "Nossa Senhora Aparecida", category: "Anéis", description: "", price: 39.90, image: "assets/produtos/nossa-senhora-aparecida" },
  { id: 5, name: "Corrente gratidão", category: "Colares", description: "", price: 49.90, image: "assets/produtos/corrente-gratidao" },
  { id: 6, name: "Corrente masculina", category: "Colares", description: "", price: 89.90, image: "assets/produtos/corrente-masculina" },
  { id: 7, name: "Corrente L", category: "Colares", description: "", price: 49.90, image: "assets/produtos/corrente-l" },
  { id: 8, name: "Anel aliança dourado", category: "Anéis", description: "", price: 49.90, image: "assets/produtos/anel-alianca-dourado" },
  { id: 9, name: "Anel aliança prata", category: "Anéis", description: "", price: 39.90, image: "assets/produtos/anel-alianca-prata" },
  { id: 10, name: "Anel traçado banho de prata", category: "Anéis", description: "", price: 39.90, image: "assets/produtos/anel-tracado-banho-de-prata" },
  { id: 11, name: "Anel onda dourado", category: "Anéis", description: "", price: 39.90, image: "assets/produtos/anel-onda-dourado" },
  { id: 12, name: "Anel ponto de luz cravejado dourado", category: "Anéis", description: "", price: 39.90, image: "assets/produtos/anel-ponto-de-luz-cravejado-dourado" },
  { id: 13, name: "Anel MG", category: "Anéis", description: "", price: 49.90, image: "assets/produtos/anel-mg" },
  { id: 14, name: "Pulseira agda", category: "Pulseiras", description: "", price: 89.90, image: "assets/produtos/pulseira-agda" },
  { id: 15, name: "Bracelete prata prego cravejado", category: "Pulseiras", description: "", price: 79.90, image: "assets/produtos/bracelete-prata-prego-cravejado" },
  { id: 16, name: "Bracelete prata de prego", category: "Pulseiras", description: "", price: 49.90, image: "assets/produtos/bracelete-prata-de-prego" },
  { id: 17, name: "Bracelete banhada a ouro fino", category: "Pulseiras", description: "", price: 169.90, image: "assets/produtos/bracelete-banhada-a-ouro-fino" },
  { id: 18, name: "Relógio", category: "Relógios", description: "", price: 89.90, image: "assets/produtos/relogio" },
  { id: 19, name: "Conjunto de borboleta", category: "Conjuntos", description: "", price: 59.90, image: "assets/produtos/conjunto-de-borboleta" },
  { id: 20, name: "Contorno líquido", category: "Maquiagem", description: "", price: 10.00, image: "assets/produtos/contorno-liquido" },
  { id: 21, name: "Base Febella", category: "Maquiagem", description: "", price: 15.00, image: "assets/produtos/base-fabella-cor-6" },
  { id: 22, name: "Máscara de cílios", category: "Maquiagem", description: "", price: 10.00, image: "assets/produtos/mascara-de-cilios" },
  { id: 23, name: "Água micelar", category: "Maquiagem", description: "", price: 10.00, image: "assets/produtos/agua-micelar" },
  { id: 24, name: "Sérum", category: "Maquiagem", description: "", price: 14.50, image: "assets/produtos/serum-3-em-1", images:["assets/produtos/serum-colageno", "assets/produtos/serum-5", "assets/produtos/serum-4", "assets/produtos/serum-3", "assets/produtos/serum-10-em1"] },
  { id: 25, name: "Kit de pincéis", category: "Maquiagem", description: "", price: 10.00, image: "assets/produtos/kit-de-pinceis" },
  { id: 26, name: "Esponja", category: "Maquiagem", description: "", price: 5.00, image: "assets/produtos/esponja" },
  { id: 27, name: "Blush bastão", category: "Maquiagem", description: "", price: 10.00, image: "assets/produtos/blush" },
  { id: 28, name: "Gloss", category: "Maquiagem", description: "", price: 10.00, image: "assets/produtos/gloss", images:["assets/produtos/gloss-lip-volume"] },
  { id: 29, name: "Iluminador compacto", category: "Maquiagem", description: "", price: 10.00, image: "assets/produtos/iluminador-compacto" },
  { id: 30, name: "Esfoliante", category: "Maquiagem", description: "", price: 15.00, image: "assets/produtos/esfoliante", images:["assets/produtos/esfoliante-puro-leite"] },
  { id: 31, name: "Mousse", category: "Maquiagem", description: "", price: 15.00, image: "assets/produtos/mousse" },
  { id: 32, name: "Pó banana", category: "Maquiagem", description: "", price: 10.00, image: "assets/produtos/po-banana" },
  { id: 33, name: "Gel de sobrancelha", category: "Maquiagem", description: "", price: 10.00, image: "assets/produtos/gel-de-sobrancelha" },
  { id: 34, name: "Bolsa infantil de laço", category: "Bolsas", description: "", price: 49.90, image: "assets/produtos/bolsa-infantil-de-laco" },
  { id: 35, name: "Bolsa infantil de coelho", category: "Bolsas", description: "", price: 39.90, image: "assets/produtos/bolsa-infantil-de-coelho" },
  { id: 36, name: "Conjunto infantil", category: "Infantil", description: "", price: 49.90, image: "assets/produtos/conjunto-infantil" },
  { id: 37, name: "Pulseira de criança", category: "Infantil", description: "", price: 5.00, image: "assets/produtos/pulseira-de-crianca" },
  { id: 38, name: "Lenço umedecido", category: "Infantil", description: "", price: 10.00, image: "assets/produtos/lenco-umedecido", images: ["assets/produtos/lenco-umedecido-2", "assets/produtos/lenco-umedecido-3"]},
  { id: 39, name: "Anéis infantil", category: "Infantil", description: "", price: 5.00, image: "assets/produtos/aneis-infantil" },
  { id: 40, name: "Presilha", category: "Infantil", description: "", price: 5.00, image: "assets/produtos/presilha-flor" },
  { id: 41, name: "Conjunto Flor", category: "Conjuntos", description: "", price: 59.90, image: "assets/produtos/conjunto-flor" },
  { id: 42, name: "Anel gota", category: "Anéis", description: "", price: 39.90, image: "assets/produtos/anel-gota" },
  { id: 43, name: "Iluminador liquido", category: "Maquiagem", description: "", price: 10.00, image: "assets/produtos/iluminador-liquido" },
];
