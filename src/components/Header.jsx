function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <div className="logo-icon">P</div>
          <div>
            <h1>ProductHub</h1>
            <span>Product Catalog</span>
          </div>
        </div>

        <div className="header-badge">
          <span>●</span> Admin Dashboard
        </div>
      </div>
    </header>
  );
}

export default Header;