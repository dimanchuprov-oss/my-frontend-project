const BASE_URL = import.meta.env.BASE_URL;
const PRODUCTS_URL = `${BASE_URL}products.json`;

function resolveAssetPath(path) {
  if (!path) return path;
  return `${BASE_URL}${path.replace(/^\/+/, '')}`;
}

function normalizeProduct(product) {
  return {
    ...product,
    image: resolveAssetPath(product.image),
    imageSmall: resolveAssetPath(product.imageSmall),
  };
}

export async function requestJson(url, options = {}) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Не удалось загрузить данные (${response.status}).`);
  }
  return response.json();
}

export async function getProducts(options = {}) {
  const products = await requestJson(PRODUCTS_URL, options);
  if (!Array.isArray(products)) {
    throw new Error('Источник товаров вернул данные в неверном формате.');
  }
  return products.map(normalizeProduct);
}

export async function getProductById(productId, options = {}) {
  const products = await getProducts(options);
  return products.find((product) => String(product.id) === String(productId)) ?? null;
}
