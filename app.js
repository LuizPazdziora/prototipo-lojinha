const products = [
  {
    id: "vestido-vermelho",
    name: "Vestido vermelho",
    category: "feminino",
    price: 100,
    image: "assets/female-vestido.png",
    accent: "feminino",
    description: "Vestido justo em malha com toque macio, ideal para eventos casuais e saidas a noite.",
    sizes: ["P", "M", "G"],
    featured: true,
  },
  {
    id: "saia-rosa",
    name: "Saia rosa",
    category: "feminino",
    price: 80,
    image: "assets/female-saia.png",
    accent: "feminino",
    description: "Saia plissada com cintura confortavel e caimento leve para compor looks versateis.",
    sizes: ["P", "M", "G"],
    featured: false,
  },
  {
    id: "camiseta-manga-curta",
    name: "Camiseta manga curta",
    category: "feminino",
    price: 230,
    image: "assets/female-camiseta.png",
    accent: "feminino",
    description: "Camiseta cropped com modelagem moderna, tecido encorpado e acabamento premium.",
    sizes: ["P", "M", "G"],
    featured: true,
  },
  {
    id: "camiseta-preta-estampa",
    name: "Camiseta preta com estampa colorida",
    category: "masculino",
    price: 100,
    image: "assets/male-estampa.png",
    accent: "masculino",
    description: "Camiseta preta de algodao com estampa frontal, feita para um visual urbano.",
    sizes: ["P", "M", "G", "GG"],
    featured: true,
  },
  {
    id: "camiseta-preta-basica",
    name: "Camiseta preta basica",
    category: "masculino",
    price: 80,
    image: "assets/male-basica.png",
    accent: "masculino",
    description: "Basica essencial em malha respiravel, com corte reto para usar todos os dias.",
    sizes: ["P", "M", "G", "GG"],
    featured: false,
  },
  {
    id: "camiseta-social-preta",
    name: "Camiseta social preta",
    category: "masculino",
    price: 230,
    image: "assets/male-social.png",
    accent: "masculino",
    description: "Peca inspirada no visual do Figma: gola alta, tecido leve e acabamento elegante.",
    sizes: ["P", "M", "G"],
    featured: true,
  },
];

const state = {
  view: "home",
  category: "all",
  search: "",
  sort: "featured",
  productId: products[5].id,
  selectedSize: "M",
  quantity: 1,
  cart: [],
};

const money = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const viewMap = {
  home: document.querySelector("#view-home"),
  catalog: document.querySelector("#view-catalog"),
  product: document.querySelector("#view-product"),
  cart: document.querySelector("#view-cart"),
  checkout: document.querySelector("#view-checkout"),
  account: document.querySelector("#view-account"),
  success: document.querySelector("#view-success"),
};

const featuredEl = document.querySelector("[data-featured-products]");
const catalogEl = document.querySelector("[data-catalog-products]");
const productDetailEl = document.querySelector("[data-product-detail]");
const cartItemsEl = document.querySelector("[data-cart-items]");
const cartSummaryEl = document.querySelector("[data-cart-summary]");
const checkoutSummaryEl = document.querySelector("[data-checkout-summary]");
const cartCountEl = document.querySelector("[data-cart-count]");
const backButton = document.querySelector("[data-action='back']");
const searchInput = document.querySelector("#site-search");
const sortSelect = document.querySelector("[data-sort]");
const catalogTitle = document.querySelector("[data-catalog-title]");
const catalogEyebrow = document.querySelector("[data-catalog-eyebrow]");

function formatPrice(value) {
  return money.format(value);
}

function productById(id) {
  return products.find((product) => product.id === id) || products[0];
}

function routeTo(view, options = {}) {
  state.view = view;
  if (options.category) state.category = options.category;
  if (options.productId) {
    state.productId = options.productId;
    const product = productById(options.productId);
    state.selectedSize = product.sizes[0];
    state.quantity = 1;
  }
  render();
  window.scrollTo({ top: 0 });
}

function filteredProducts() {
  let items = [...products];
  if (state.category !== "all") {
    items = items.filter((product) => product.category === state.category);
  }
  if (state.search.trim()) {
    const query = state.search.trim().toLowerCase();
    items = items.filter((product) => product.name.toLowerCase().includes(query));
  }
  if (state.sort === "price-asc") {
    items.sort((a, b) => a.price - b.price);
  }
  if (state.sort === "price-desc") {
    items.sort((a, b) => b.price - a.price);
  }
  if (state.sort === "featured") {
    items.sort((a, b) => Number(b.featured) - Number(a.featured));
  }
  return items;
}

function createProductCard(product, mode = "catalog") {
  const article = document.createElement("article");
  article.className = mode === "catalog" ? `product-card is-${product.accent}` : "featured-card";
  article.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <h3>${product.name}</h3>
    ${mode === "catalog" ? "" : `<p>${formatPrice(product.price)}</p>`}
    <div class="product-footer">
      <span class="price">${mode === "catalog" ? formatPrice(product.price) : ""}</span>
      <button class="${mode === "catalog" ? "small-button" : "small-button"}" type="button" data-product-link="${product.id}">
        ${mode === "catalog" ? "Comprar" : "Ver produto"}
      </button>
    </div>
  `;
  if (mode !== "catalog") {
    article.querySelector(".product-footer .price").remove();
  }
  return article;
}

function renderHome() {
  featuredEl.innerHTML = "";
  products
    .filter((product) => product.featured)
    .slice(0, 4)
    .forEach((product) => featuredEl.appendChild(createProductCard(product, "featured")));
}

function renderCatalog() {
  catalogEl.innerHTML = "";
  const items = filteredProducts();
  const titleByCategory = {
    all: "Todos os produtos",
    feminino: "Area Feminina",
    masculino: "Area masculina",
  };
  catalogTitle.textContent = titleByCategory[state.category];
  catalogEyebrow.textContent = state.category === "all" ? "Catalogo" : "Categoria";
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.filter === state.category);
  });
  sortSelect.value = state.sort;

  if (!items.length) {
    catalogEl.innerHTML = `
      <div class="empty-state span-2">
        <h2>Nenhum produto encontrado</h2>
        <p>Tente uma busca diferente ou veja todos os produtos.</p>
      </div>
    `;
    return;
  }

  items.forEach((product) => catalogEl.appendChild(createProductCard(product, "catalog")));
}

function renderProduct() {
  const product = productById(state.productId);
  const sizes = product.sizes
    .map(
      (size) => `
        <button class="size-chip ${size === state.selectedSize ? "is-selected" : ""}" type="button" data-size="${size}">
          ${size}
        </button>
      `,
    )
    .join("");

  productDetailEl.innerHTML = `
    <div class="product-media">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="product-info">
      <p class="eyebrow">${product.category === "feminino" ? "Roupas femininas" : "Roupas masculinas"}</p>
      <h1 id="product-title">${product.name}</h1>
      <p class="product-price">${formatPrice(product.price)}</p>
      <p class="product-description">${product.description}</p>
      <div class="size-picker">
        <p>Selecione o tamanho</p>
        <div class="size-list">${sizes}</div>
      </div>
      <div class="quantity-row">
        <span>Quantidade</span>
        <div class="quantity-control">
          <button type="button" data-quantity="-1" aria-label="Diminuir quantidade">-</button>
          <output>${state.quantity}</output>
          <button type="button" data-quantity="1" aria-label="Aumentar quantidade">+</button>
        </div>
      </div>
      <div class="product-actions">
        <button class="primary-button" type="button" data-action="add-to-cart">Adicionar e ir para o carrinho</button>
        <button class="ghost-button" type="button" data-category-link="${product.category}">Ver similares</button>
      </div>
    </div>
  `;
}

function cartTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 0 && subtotal < 250 ? 24.9 : 0;
  const discount = subtotal >= 300 ? subtotal * 0.1 : 0;
  return {
    subtotal,
    shipping,
    discount,
    total: Math.max(0, subtotal + shipping - discount),
  };
}

function addToCart() {
  const product = productById(state.productId);
  const existing = state.cart.find((item) => item.id === product.id && item.size === state.selectedSize);
  if (existing) {
    existing.quantity += state.quantity;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: state.selectedSize,
      quantity: state.quantity,
    });
  }
  routeTo("cart");
}

function renderCart() {
  cartItemsEl.innerHTML = "";

  if (!state.cart.length) {
    cartItemsEl.appendChild(document.querySelector("#empty-cart-template").content.cloneNode(true));
  } else {
    state.cart.forEach((item, index) => {
      const row = document.createElement("article");
      row.className = "cart-item";
      row.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div>
          <h3>${item.name}</h3>
          <p>Tamanho ${item.size} · ${formatPrice(item.price)}</p>
          <div class="quantity-control">
            <button type="button" data-cart-quantity="${index}" data-delta="-1" aria-label="Diminuir quantidade">-</button>
            <output>${item.quantity}</output>
            <button type="button" data-cart-quantity="${index}" data-delta="1" aria-label="Aumentar quantidade">+</button>
          </div>
        </div>
        <button class="remove-button" type="button" data-remove-item="${index}">Remover</button>
      `;
      cartItemsEl.appendChild(row);
    });
  }

  cartSummaryEl.innerHTML = summaryMarkup("Resumo do pedido", true);
}

function summaryMarkup(title, includeActions = false) {
  const totals = cartTotals();
  return `
    <h2>${title}</h2>
    <div class="summary-row"><span>Subtotal</span><strong>${formatPrice(totals.subtotal)}</strong></div>
    <div class="summary-row"><span>Frete</span><strong>${totals.shipping ? formatPrice(totals.shipping) : "Gratis"}</strong></div>
    <div class="summary-row"><span>Desconto</span><strong>${totals.discount ? `-${formatPrice(totals.discount)}` : formatPrice(0)}</strong></div>
    <div class="summary-row total"><span>Total</span><strong>${formatPrice(totals.total)}</strong></div>
    ${
      includeActions
        ? `<div class="summary-actions">
            <button class="primary-button wide" type="button" data-view-link="checkout" ${state.cart.length ? "" : "disabled"}>Continuar</button>
            <button class="ghost-button wide" type="button" data-view-link="catalog">Adicionar mais pecas</button>
          </div>`
        : `<button class="primary-button wide" type="submit" ${state.cart.length ? "" : "disabled"}>Comprar</button>`
    }
  `;
}

function renderCheckout() {
  checkoutSummaryEl.innerHTML = summaryMarkup("Pedido", false);
}

function renderCartCount() {
  cartCountEl.textContent = state.cart.reduce((sum, item) => sum + item.quantity, 0);
}

function render() {
  Object.entries(viewMap).forEach(([name, element]) => {
    element.classList.toggle("is-active", name === state.view);
  });
  backButton.classList.toggle("is-visible", state.view !== "home");
  renderHome();
  if (state.view === "catalog") renderCatalog();
  if (state.view === "product") renderProduct();
  if (state.view === "cart") renderCart();
  if (state.view === "checkout") renderCheckout();
  renderCartCount();
}

document.addEventListener("click", (event) => {
  const viewLink = event.target.closest("[data-view-link]");
  if (viewLink) {
    routeTo(viewLink.dataset.viewLink);
    return;
  }

  const categoryLink = event.target.closest("[data-category-link]");
  if (categoryLink) {
    routeTo("catalog", { category: categoryLink.dataset.categoryLink });
    return;
  }

  const productLink = event.target.closest("[data-product-link]");
  if (productLink) {
    routeTo("product", { productId: productLink.dataset.productLink });
    return;
  }

  const filter = event.target.closest("[data-filter]");
  if (filter) {
    state.category = filter.dataset.filter;
    renderCatalog();
    return;
  }

  const size = event.target.closest("[data-size]");
  if (size) {
    state.selectedSize = size.dataset.size;
    renderProduct();
    return;
  }

  const quantity = event.target.closest("[data-quantity]");
  if (quantity) {
    state.quantity = Math.max(1, state.quantity + Number(quantity.dataset.quantity));
    renderProduct();
    return;
  }

  const cartQuantity = event.target.closest("[data-cart-quantity]");
  if (cartQuantity) {
    const index = Number(cartQuantity.dataset.cartQuantity);
    state.cart[index].quantity += Number(cartQuantity.dataset.delta);
    if (state.cart[index].quantity <= 0) state.cart.splice(index, 1);
    renderCart();
    renderCartCount();
    return;
  }

  const remove = event.target.closest("[data-remove-item]");
  if (remove) {
    state.cart.splice(Number(remove.dataset.removeItem), 1);
    renderCart();
    renderCartCount();
    return;
  }

  const action = event.target.closest("[data-action]");
  if (!action) return;

  if (action.dataset.action === "add-to-cart") {
    addToCart();
  }
  if (action.dataset.action === "back") {
    const fallback = state.view === "product" ? "catalog" : "home";
    routeTo(fallback);
  }
  if (action.dataset.action === "new-order") {
    state.cart = [];
    state.category = "all";
    routeTo("home");
  }
});

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  if (state.view !== "catalog") routeTo("catalog");
  renderCatalog();
});

sortSelect.addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderCatalog();
});

document.querySelector("[data-checkout-form]").addEventListener("submit", (event) => {
  event.preventDefault();
  routeTo("success");
});

render();
