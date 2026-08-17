import { useState } from "react";
import Header from "./components/Header";
import ProductForm from "./components/ProductForm";
import ProductCard from "./components/ProductCard";

function App() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Wireless Headphones",
      category: "Electronics",
      price: "89.99",
      description: "Premium wireless headphones with clear sound.",
      icon: "🎧",
    },
    {
      id: 2,
      name: "Smart Watch",
      category: "Accessories",
      price: "129.99",
      description: "Modern smartwatch with fitness tracking.",
      icon: "⌚",
    },
    {
      id: 3,
      name: "Mechanical Keyboard",
      category: "Gaming",
      price: "74.99",
      description: "RGB mechanical keyboard for gaming and work.",
      icon: "⌨️",
    },
    {
      id: 4,
      name: "Desk Lamp",
      category: "Home",
      price: "39.99",
      description: "Minimal LED desk lamp with adjustable brightness.",
      icon: "💡",
    },
  ]);

  const addProduct = (newProduct) => {
    setProducts((previousProducts) => [
      ...previousProducts,
      newProduct,
    ]);
  };

  const deleteProduct = (id) => {
    setProducts((previousProducts) =>
      previousProducts.filter((product) => product.id !== id)
    );
  };

  return (
    <>
      <Header />

      <main className="container">
        <section className="hero">
          <div>
            <p className="hero-label">PRODUCT MANAGEMENT</p>
            <h2>Manage Your Products</h2>
            <p>
              Add, view and manage products easily using this
              React-powered catalog.
            </p>
          </div>

          <div className="product-count">
            <span>{products.length}</span>
            <small>Products</small>
          </div>
        </section>

        <ProductForm onAddProduct={addProduct} />

        <section className="catalog-section">
          <div className="section-header">
            <div>
              <h2>Product Catalog</h2>
              <p>All available products are displayed below.</p>
            </div>

            <span className="count-badge">
              {products.length} Items
            </span>
          </div>

          {products.length > 0 ? (
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onDelete={deleteProduct}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span>📦</span>
              <h3>No Products Available</h3>
              <p>Add a new product using the form above.</p>
            </div>
          )}
        </section>
      </main>

      <footer>
        <p>© 2026 ProductHub | React Mini Project</p>
      </footer>
    </>
  );
}

export default App;