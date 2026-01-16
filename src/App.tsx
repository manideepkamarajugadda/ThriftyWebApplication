import { useEffect, useMemo, useState } from "react";
import { fetchProductDetail, fetchProducts } from "./api";
import type { PagedResponse, ProductDetail, ProductSummary } from "./types";

const PAGE_SIZE = 10;

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

export default function App() {
  const [entered, setEntered] = useState(false);
  const [page, setPage] = useState(0);
  const [products, setProducts] = useState<PagedResponse<ProductSummary> | null>(null);
  const [selected, setSelected] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!entered) {
      return;
    }

    setLoading(true);
    setError(null);

    fetchProducts(page, PAGE_SIZE)
      .then((data) => {
        setProducts(data);
        setSelected(null);
      })
      .catch(() => {
        setError("Could not load products. Make sure the API is running.");
      })
      .finally(() => setLoading(false));
  }, [entered, page]);

  const handleSelect = async (productId: number) => {
    setDetailLoading(true);
    setError(null);

    try {
      const detail = await fetchProductDetail(productId);
      setSelected(detail);
    } catch {
      setError("Could not load product details.");
    } finally {
      setDetailLoading(false);
    }
  };

  const totalPages = products?.totalPages ?? 0;
  const currentPage = products?.page ?? page;

  const headerMessage = useMemo(() => {
    if (!products) {
      return "Curated pieces for mindful living.";
    }

    return `${products.totalElements} products crafted with purpose.`;
  }, [products]);

  if (!entered) {
    return (
      <div className="app">
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">THRIFTY STORE</p>
            <h1>Design that feels grounded.</h1>
            <p className="hero-subtitle">
              Launching in India with handcrafted essentials for everyday rituals.
            </p>
            <button className="primary" onClick={() => setEntered(true)}>
              Enter Thrifty
            </button>
            <div className="hero-badges">
              <span>Handmade</span>
              <span>Earth-first</span>
              <span>Local stories</span>
            </div>
          </div>
          <div className="hero-card">
            <div>
              <p className="hero-label">Featured today</p>
              <h3>Calm corners, bold craft.</h3>
              <p>Every item is built to last, and priced for daily joy.</p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <div>
          <p className="eyebrow">THRIFTY</p>
          <h2>Storefront Preview</h2>
          <p className="header-subtitle">{headerMessage}</p>
        </div>
        <div className="page-indicator">
          Page {currentPage + 1} / {Math.max(totalPages, 1)}
        </div>
      </header>

      {error && <div className="error">{error}</div>}

      {loading ? (
        <div className="loading">Loading products...</div>
      ) : (
        <section className="grid">
          {products?.content.map((product) => (
            <button
              key={product.id}
              className="product-card"
              onClick={() => handleSelect(product.id)}
            >
              <div className="product-image">
                <img src={product.thumbnailUrl} alt={product.name} loading="lazy" />
              </div>
              <div className="product-meta">
                <h3>{product.name}</h3>
                <p>{product.shortDescription}</p>
                <span>{priceFormatter.format(product.price)}</span>
              </div>
            </button>
          ))}
        </section>
      )}

      <div className="pagination">
        <button
          className="ghost"
          onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
          disabled={currentPage <= 0}
        >
          Previous
        </button>
        <button
          className="ghost"
          onClick={() => setPage((prev) => Math.min(prev + 1, Math.max(totalPages - 1, 0)))}
          disabled={totalPages === 0 || currentPage >= totalPages - 1}
        >
          Next
        </button>
      </div>

      <aside className={`detail-panel ${selected ? "open" : ""}`}>
        {detailLoading && <div className="loading">Loading details...</div>}
        {!detailLoading && selected && (
          <div className="detail-content">
            <button className="close" onClick={() => setSelected(null)}>
              Close
            </button>
            <div className="detail-image">
              <img src={selected.imageUrl} alt={selected.name} />
            </div>
            <div className="detail-info">
              <h3>{selected.name}</h3>
              <p className="detail-price">{priceFormatter.format(selected.price)}</p>
              <p>{selected.description}</p>
              <div className="detail-grid">
                <div>
                  <p className="detail-label">Brand</p>
                  <p>{selected.brand}</p>
                </div>
                <div>
                  <p className="detail-label">SKU</p>
                  <p>{selected.sku}</p>
                </div>
                <div>
                  <p className="detail-label">Material</p>
                  <p>{selected.material}</p>
                </div>
                <div>
                  <p className="detail-label">Color</p>
                  <p>{selected.color}</p>
                </div>
                <div>
                  <p className="detail-label">Dimensions</p>
                  <p>{selected.dimensions}</p>
                </div>
                <div>
                  <p className="detail-label">Stock</p>
                  <p>{selected.stock}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
