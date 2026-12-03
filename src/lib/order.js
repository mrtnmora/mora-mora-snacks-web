import { getGrapeProduct } from '../data/orderProducts.js';

export const BASE_PRICES = {
  chamoy: 35,
  chocolate: 45,
};

export const TOPPING_OPTIONS = {
  chamoy: ['Gomitas', 'Skwinkles'],
  chocolate: ['Chispas de chocolate', 'Coco'],
};

export function normalizeToppings(base, toppings = []) {
  const valid = TOPPING_OPTIONS[base] ?? [];
  const unique = [...new Set((toppings ?? []).filter(Boolean))].filter((topping) => valid.includes(topping));

  if (base === 'chocolate') {
    return unique.slice(0, 1);
  }

  return unique;
}

export function getItemPrice(base, toppings = []) {
  const basePrice = BASE_PRICES[base] ?? 0;
  const normalized = normalizeToppings(base, toppings);

  if (base === 'chamoy') {
    return basePrice + normalized.length * 10;
  }

  return basePrice;
}

export function validateConfiguredItem(item) {
  const product = getGrapeProduct(item.productId);
  if (!product || !product.coatings.includes(item.base)) throw new Error('Producto o cobertura no disponible');
  if (!product.flavors.includes(item.flavor)) throw new Error('Sabor no disponible');
  if (!Number.isInteger(item.quantity) || item.quantity < product.minimumQuantity || item.quantity > 100 || (item.quantity - product.minimumQuantity) % product.quantityStep !== 0) throw new Error('Cantidad no válida');
  return product;
}

export function getOrderTotal(items = []) {
  return items.reduce((total, item) => {
    if (item.productId && item.productId !== 'apple') return total + validateConfiguredItem(item).price * item.quantity;
    const quantity = Number(item.quantity) || 0;
    return total + getItemPrice(item.base, item.toppings) * quantity;
  }, 0);
}

export function formatMoney(value) {
  return `$${Number(value).toLocaleString('es-MX')} MXN`;
}

export function buildWhatsAppMessage(items = [], customerName = '') {
  const orderLines = items.map((item) => {
    if (item.productId && item.productId !== 'apple') {
      const product = validateConfiguredItem(item);
      const unit = item.quantity === 1 ? product.presentation : `${product.presentation}s`;
      return `${item.quantity} ${unit} de uvas (${item.flavor})`;
    }
    const toppings = item.toppings.length ? `, toppings: ${item.toppings.join(', ')}` : '';
    return `${item.quantity} x manzana de ${item.base}, sabor: ${item.flavor}${toppings}`;
  }).join('\n');

  const nameLine = customerName ? `\nNombre: ${customerName}` : '';

  return `Hola Mora Mora!\n\nQuiero pedir:\n${orderLines}${nameLine}\n\n¿Me pueden confirmar el precio y la disponibilidad?`;
}
