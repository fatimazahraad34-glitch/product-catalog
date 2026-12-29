function ProductCard({ product }) {
  return (
    <div>
      <h3>{product.name}</h3>
      <p>{product.price} DH</p>
    </div>
  );
}

export default ProductCard;