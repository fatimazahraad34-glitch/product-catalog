import ProductCard from "./ProductCard";

function ProductList() {
  const products = [
    { id: 1, name: "PC", price: 5000 },
    { id: 2, name: "Phone", price: 3000 },
    { id: 3, name: "Mouse", price: 100 }
  ];

  return (
    <div>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

export default ProductList;