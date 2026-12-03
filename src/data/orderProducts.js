export const grapeProducts = [{
  id: 'grapes-chamoy', name: 'Uvas con chamoy', category: 'grapes',
  description: 'Charolita de 200 g de uvas con chamoy. Incluye un paquete de Skwinkles.',
  presentation: 'charolita', netWeightGrams: 200, price: 70, currency: 'MXN',
  minimumQuantity: 1, quantityStep: 1, coatings: ['chamoy'],
  flavors: ['Miguelito', 'Tajin', 'Sandia', 'Mango', 'Fresa', 'Uva', 'Mora Azul', 'Pepino'],
  includedItems: [{ name: 'Skwinkles', quantityPerUnit: 1, additionalPrice: 0 }],
  wholesaleEligible: false, available: true,
}];
export const getGrapeProduct = (id) => grapeProducts.find((product) => product.id === id && product.available);
