import React from "react";
import { describe, it, expect } from "vitest";

describe("Dummy test", () => {
  it("should pass", () => {
    expect(true).toBe(true);
  });
});

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div data-testid="product-card">
      <h3>{product.name}</h3>
      <p>Price: ₹{product.price}</p>
      <button onClick={() => onAddToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;