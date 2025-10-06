// export const mockProducts = [
//   { id: 1, name: "Knauf Aquapanel", slug: "product-a", sku: "SKU001", price: 100, qty_in_stock: 10, is_active: true, photoUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQVbDwRo-xA-K9zv_mqSY95KRXFSdWQoolVg&s' },
//   { id: 2, name: "Treated Timber", slug: "product-b", sku: "SKU002", price: 200, qty_in_stock: 5, is_active: true, photoUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRwh4RL0tWKafetEg5rr790CEFDTGV6e7VmA&s' },
// ];
// export const api = {
//   getProducts: () =>
//     new Promise((resolve) => {
//       setTimeout(() => resolve(mockProducts), 500);
//     }),

//   getProductBySlug: (slug) =>
//     new Promise((resolve, reject) => {
//       setTimeout(() => {
//         const product = mockProducts.find((p) => p.slug === slug);
//         product ? resolve(product) : reject("Product not found");
//       }, 500);
//     }),

// };
