import makeup from "./makeup";
import skincare from "./skincare";
import haircare from "./haircare";
import perfumes from "./perfumes";
import bodycare from "./bodycare";
import nailcare from "./nailcare";

// Combine all products
const allProducts = [
  ...makeup,
  ...skincare,
  ...haircare,
  ...perfumes,
  ...bodycare,
  ...nailcare,
];

// Add discount information to every product
const products = allProducts.map((product) => {
  // If a product already has discount information,
  // keep it unchanged.
  if (product.originalPrice && product.discount) {
    return product;
  }

  // Demo store discount: 20%
  const originalPrice = Math.round(product.price / 0.8);

  return {
    ...product,
    originalPrice,
    discount: 20,
  };
});

export default products;