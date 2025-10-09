import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/products";

function ProductList() {
  const [searchTerm, setSearchTerm] = useState("");

  // React Query handles fetching, caching, and states
  const {
    data: products = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  });

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) return <p className="status-text">Loading products...</p>;
  if (isError)
    return <p className="status-text error">Failed to load products.</p>;

  return (
    <div className="product-list">
      <h2 className="title">Products</h2>

      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      {filteredProducts.length === 0 ? (
        <p className="status-text">No products found.</p>
      ) : (
        <div className="grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <h3>{product.name}</h3>
              <p>${product.price}</p>
              <button className="add-btn">Add to Cart</button>
            </div>
          ))}
        </div>
      )}

      <style jsx>{`
        .title {
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }
        .search-input {
          width: 100%;
          padding: 0.6rem;
          border: 1px solid #ddd;
          border-radius: 8px;
          margin-bottom: 1rem;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
        }
        .product-card {
          border: 1px solid #eaeaea;
          border-radius: 12px;
          padding: 1rem;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
          transition: transform 0.2s ease;
        }
        .product-card:hover {
          transform: translateY(-4px);
        }
        .add-btn {
          background: #2563eb;
          color: white;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 6px;
          cursor: pointer;
        }
        .add-btn:hover {
          background: #1d4ed8;
        }
        .status-text {
          color: #666;
          text-align: center;
          padding: 1rem;
        }
        .error {
          color: red;
        }
        @media (max-width: 768px) {
          .grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default ProductList;
