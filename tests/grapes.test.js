import test from 'node:test';
import assert from 'node:assert/strict';
import { grapeProducts } from '../src/data/orderProducts.js';
import { getOrderTotal, buildWhatsAppMessage, validateConfiguredItem } from '../src/lib/order.js';

const tray = (quantity, base = 'chamoy') => ({ productId: 'grapes-chamoy', base, flavor: 'Miguelito', quantity });

test('grape trays have fixed price and included Skwinkles', () => {
  for (const count of [1, 2, 3, 5]) assert.equal(getOrderTotal([tray(count)]), count * 70);
  const product = validateConfiguredItem(tray(3));
  assert.equal(product.includedItems[0].quantityPerUnit * 3, 3);
  assert.equal(product.includedItems[0].additionalPrice, 0);
  assert.equal(product.wholesaleEligible, false);
});

test('only chamoy is configured, invalid coatings and quantities are rejected', () => {
  assert.deepEqual(grapeProducts.flatMap((product) => product.coatings), ['chamoy']);
  assert.throws(() => validateConfiguredItem(tray(1, 'chocolate')));
  assert.throws(() => validateConfiguredItem({ ...tray(1), flavor: 'No disponible' }));
  for (const quantity of [0, -1, 1.5, 101, '2']) assert.throws(() => validateConfiguredItem(tray(quantity)));
});

test('mixed order and WhatsApp message include accurate tray details', () => {
  const items = [{ productId: 'apple', base: 'chocolate', flavor: 'Blanco', toppings: [], quantity: 1 }, tray(2)];
  assert.equal(getOrderTotal(items), 185);
  const message = buildWhatsAppMessage(items, 'Ana');
  for (const text of ['2 charolitas de uvas (Miguelito)', 'Nombre: Ana', 'confirmar el precio']) assert.ok(message.includes(text));
  assert.ok(!message.includes('$'));
});
