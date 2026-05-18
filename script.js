const categories = [
  { name: 'Moda', description: 'Roupas, acessórios e estilo para o dia a dia.' },
  { name: 'Beleza', description: 'Cosméticos, cuidados pessoais e tendências.' },
  { name: 'Tecnologia', description: 'Gadgets, smart devices e acessórios tech.' },
  { name: 'Casa', description: 'Decoração, organização e itens para conforto.' },
  { name: 'Esportes', description: 'Equipamentos para treinos e vida ativa.' }
];

const categoryProducts = {
  Moda: [
    'Tênis Urban Flow', 'Jaqueta Neon Street', 'Mochila Cargo City', 'Vestido Breeze', 'Camiseta Essential',
    'Calça Slim Fit', 'Óculos Vintage', 'Relógio Sport', 'Boné Wave', 'Sandália Cloud'
  ],
  Beleza: [
    'Sérum Glow', 'Batom Matte', 'Kit Skincare', 'Perfume Fresh', 'Paleta Shine',
    'Escova Rotativa', 'Máscara Detox', 'Creme Night', 'Iluminador Soft', 'Removedor Suave'
  ],
  Tecnologia: [
    'Fone Beat Pro', 'Smartwatch Pulse', 'Caixa Bluetooth', 'Power Bank Max', 'Mouse Gamer',
    'Teclado RGB', 'Luminária LED', 'Câmera Compacta', 'Tablet Studio', 'Suporte Desk'
  ],
  Casa: [
    'Luminária Orb', 'Kit Outono', 'Porta-retrato Duo', 'Organizador Flex', 'Tapete Cozy',
    'Conjunto de Copos', 'Cafeteira Rapid', 'Almofada Plush', 'Vela Aromática', 'Suporte Plantas'
  ],
  Esportes: [
    'Mala de Yoga', 'Bola de Treino', 'Garrafa Active', 'Fita Elástica', 'Tênis Trail',
    'Yoga Block', 'Short Runner', 'Camiseta Fit', 'Jaqueta Wind', 'Luvas Crossfit'
  ]
};

const productList = [];
let seed = 42;

Object.entries(categoryProducts).forEach(([category, names]) => {
  names.forEach((name, index) => {
    const price = (Math.random() * 450 + 69).toFixed(2);
    const rating = (Math.random() * 1.2 + 4).toFixed(1);
    productList.push({
      id: `${category}-${index}`,
      name,
      category,
      price,
      rating,
      tag: index % 3 === 0 ? 'Frete grátis' : 'Entrega rápida',
      image: `https://picsum.photos/seed/${category}-${index + seed}/500/380`
    });
  });
});

const sectionIds = categories.map((category) => category.name);

function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.innerHTML = `
    <div class="product-image">
      <img src="${product.image}" alt="${product.name}" loading="lazy" />
    </div>
    <div class="product-info">
      <span class="tag">${product.tag}</span>
      <h3 class="product-name">${product.name}</h3>
      <div class="product-meta">
        <span>${product.category}</span>
        <span class="product-rating">⭐ ${product.rating}</span>
      </div>
      <span class="product-price">R$ ${product.price}</span>
      <div class="product-footer">
        <span class="text-muted">Em estoque</span>
        <button class="btn-small">Comprar</button>
      </div>
    </div>
  `;
  return card;
}

function renderHomeFeatured() {
  const container = document.querySelector('#featured-products');
  if (!container) return;
  const featured = productList.slice(0, 8);
  featured.forEach((product) => container.appendChild(createProductCard(product)));
}

function renderProductsPage() {
  const container = document.querySelector('#products-list');
  if (!container) return;
  categories.forEach((category) => {
    const section = document.createElement('section');
    section.id = category.name;
    section.className = 'product-section';
    section.innerHTML = `
      <div class="section-head">
        <p class="eyebrow">${category.name}</p>
        <h2>${category.description}</h2>
      </div>
      <div class="product-grid"></div>
    `;

    const grid = section.querySelector('.product-grid');
    productList
      .filter((product) => product.category === category.name)
      .forEach((product) => grid.appendChild(createProductCard(product)));

    container.appendChild(section);
  });
}

renderHomeFeatured();
renderProductsPage();
