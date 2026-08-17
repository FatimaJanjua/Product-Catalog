function ProductCard({ product, onDelete }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <span>{product.icon}</span>
      </div>

      <div className="product-info">
        <div className="category">{product.category}</div>

        <h3>{product.name}</h3>

        <p>{product.description}</p>

        <div className="product-bottom">
          <strong>${product.price}</strong>

          <button
            className="delete-btn"
            onClick={() => onDelete(product.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;